import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@18.5.0";
import { createClient } from "npm:@supabase/supabase-js@2.57.2";

const logStep = (step: string, details?: Record<string, unknown>) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[STRIPE-WEBHOOK] ${step}${detailsStr}`);
};

const PRODUCT_TO_PLAN: Record<string, string> = {
  "prod_SQP6d8x8a75n4X": "pro",
  "prod_SQP6tFHqTjndhG": "business",
};

const PLAN_CREDITS: Record<string, number> = {
  free: 25,
  pro: 500,
  business: -1,
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204 });
  }

  const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
  const webhookSecret = Deno.env.get("STRIPE_WEBHOOK_SECRET");
  if (!stripeKey || !webhookSecret) {
    logStep("ERROR", { message: "Missing STRIPE_SECRET_KEY or STRIPE_WEBHOOK_SECRET" });
    return new Response(JSON.stringify({ error: "Server misconfigured" }), { status: 500 });
  }

  const stripe = new Stripe(stripeKey, { apiVersion: "2025-08-27.basil" });

  const body = await req.text();
  const sig = req.headers.get("stripe-signature");
  if (!sig) {
    logStep("ERROR", { message: "No stripe-signature header" });
    return new Response(JSON.stringify({ error: "No signature" }), { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(body, sig, webhookSecret);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    logStep("Signature verification failed", { message });
    return new Response(JSON.stringify({ error: "Invalid signature" }), { status: 400 });
  }

  logStep("Event received", { type: event.type, id: event.id });

  const supabaseClient = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
    { auth: { persistSession: false } }
  );

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        if (session.mode === "subscription" && session.customer_email) {
          logStep("Checkout completed", { email: session.customer_email, subscriptionId: session.subscription });
          // Subscription will be handled by customer.subscription.updated
        }
        break;
      }

      case "customer.subscription.updated":
      case "customer.subscription.created": {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId = typeof subscription.customer === "string" ? subscription.customer : subscription.customer.id;
        
        // Get customer email
        const customer = await stripe.customers.retrieve(customerId);
        if (!customer || customer.deleted || !("email" in customer) || !customer.email) {
          logStep("Customer not found or deleted", { customerId });
          break;
        }

        // Find user by email
        const { data: userData } = await supabaseClient.auth.admin.listUsers();
        const user = userData?.users?.find(u => u.email === customer.email);
        if (!user) {
          logStep("No user found for email", { email: customer.email });
          break;
        }

        const isActive = subscription.status === "active" || subscription.status === "trialing";
        const priceData = subscription.items.data[0]?.price;
        const productId = typeof priceData?.product === "string" ? priceData.product : priceData?.product?.id;
        const planId = productId ? (PRODUCT_TO_PLAN[productId] || "pro") : "pro";

        let subscriptionEnd: string | null = null;
        if (subscription.current_period_end) {
          subscriptionEnd = new Date(subscription.current_period_end * 1000).toISOString();
        }

        logStep("Upserting subscription", { userId: user.id, planId, status: subscription.status });

        await supabaseClient.from("subscriptions").upsert({
          user_id: user.id,
          plan_id: isActive ? planId : "free",
          status: isActive ? "active" : subscription.status,
          stripe_customer_id: customerId,
          stripe_subscription_id: subscription.id,
          current_period_end: subscriptionEnd,
          updated_at: new Date().toISOString(),
        }, { onConflict: "user_id" });

        // Update credits if plan changed
        if (isActive) {
          const monthlyAllowance = PLAN_CREDITS[planId] ?? 25;
          const { data: existingCredits } = await supabaseClient
            .from("user_credits")
            .select("monthly_allowance")
            .eq("user_id", user.id)
            .maybeSingle();

          if (existingCredits && existingCredits.monthly_allowance !== monthlyAllowance) {
            const newCredits = monthlyAllowance === -1 ? 0 : monthlyAllowance;
            await supabaseClient.from("user_credits").update({
              credits_remaining: newCredits,
              credits_used_this_period: 0,
              monthly_allowance: monthlyAllowance,
              period_start: new Date().toISOString(),
              period_end: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
              updated_at: new Date().toISOString(),
            }).eq("user_id", user.id);
            logStep("Credits updated", { planId, monthlyAllowance });
          }
        }
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId = typeof subscription.customer === "string" ? subscription.customer : subscription.customer.id;

        const customer = await stripe.customers.retrieve(customerId);
        if (!customer || customer.deleted || !("email" in customer) || !customer.email) break;

        const { data: userData } = await supabaseClient.auth.admin.listUsers();
        const user = userData?.users?.find(u => u.email === customer.email);
        if (!user) break;

        logStep("Subscription deleted, reverting to free", { userId: user.id });

        await supabaseClient.from("subscriptions").upsert({
          user_id: user.id,
          plan_id: "free",
          status: "active",
          stripe_customer_id: customerId,
          stripe_subscription_id: null,
          current_period_end: null,
          updated_at: new Date().toISOString(),
        }, { onConflict: "user_id" });

        // Reset credits to free tier
        await supabaseClient.from("user_credits").update({
          credits_remaining: 25,
          credits_used_this_period: 0,
          monthly_allowance: 25,
          period_start: new Date().toISOString(),
          period_end: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          updated_at: new Date().toISOString(),
        }).eq("user_id", user.id);
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        logStep("Payment failed", { invoiceId: invoice.id, customerEmail: invoice.customer_email });
        break;
      }

      default:
        logStep("Unhandled event type", { type: event.type });
    }

    return new Response(JSON.stringify({ received: true }), { status: 200 });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logStep("ERROR processing webhook", { message: errorMessage });
    return new Response(JSON.stringify({ error: errorMessage }), { status: 500 });
  }
});
