import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@18.5.0";
import { createClient } from "npm:@supabase/supabase-js@2.57.2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const logStep = (step: string, details?: Record<string, unknown>) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[CHECK-SUBSCRIPTION] ${step}${detailsStr}`);
};

// =====================================================
// ⚠️  SETUP REQUIRED — Stripe Product-to-Plan Mapping
// =====================================================
// After creating your Stripe products, replace these IDs
// with your actual Stripe Product IDs.
//
// To find your Product IDs:
// 1. Go to Stripe Dashboard → Products
// 2. Click on each product
// 3. Copy the ID (starts with "prod_")
//
// The plan names MUST match the slugs in the `plans` table:
//   "pro"      → the $19/mo plan
//   "business" → the $49/mo plan
// =====================================================
const PRODUCT_TO_PLAN: Record<string, string> = {
  "prod_SQP6d8x8a75n4X": "pro",
  "prod_SQP6tFHqTjndhG": "business",
};

// Credit allowances per plan (must match plan_features seed data)
// free = 25 credits/month, pro = 500, business = unlimited (-1)
const PLAN_CREDITS: Record<string, number> = {
  free: 25,
  pro: 500,
  business: -1, // unlimited
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const supabaseClient = createClient(
    Deno.env.get("SUPABASE_URL") ?? "",
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "",
    { auth: { persistSession: false } }
  );

  try {
    logStep("Function started");

    const stripeKey = Deno.env.get("STRIPE_SECRET_KEY");
    if (!stripeKey) throw new Error("STRIPE_SECRET_KEY is not set");

    const authHeader = req.headers.get("Authorization");
    if (!authHeader) throw new Error("No authorization header provided");

    const token = authHeader.replace("Bearer ", "");
    const { data: userData, error: userError } = await supabaseClient.auth.getUser(token);
    if (userError) throw new Error(`Authentication error: ${userError.message}`);
    const user = userData.user;
    if (!user?.email) throw new Error("User not authenticated or email not available");
    logStep("User authenticated", { userId: user.id, email: user.email });

    const stripe = new Stripe(stripeKey, { apiVersion: "2025-08-27.basil" });
    const customers = await stripe.customers.list({ email: user.email, limit: 1 });
    
    let planId = "free";
    let subscriptionEnd: string | null = null;
    let stripeSubscriptionId: string | null = null;
    let stripeCustomerId: string | null = null;
    let hasActiveSub = false;

    if (customers.data.length > 0) {
      stripeCustomerId = customers.data[0].id;
      logStep("Found Stripe customer", { customerId: stripeCustomerId });

      const subscriptions = await stripe.subscriptions.list({
        customer: stripeCustomerId,
        status: "active",
        limit: 1,
      });
      
      hasActiveSub = subscriptions.data.length > 0;

      if (hasActiveSub) {
        const subscription = subscriptions.data[0];
        stripeSubscriptionId = subscription.id;
        
        if (subscription.current_period_end) {
          const endDate = new Date(subscription.current_period_end * 1000);
          if (!isNaN(endDate.getTime())) {
            subscriptionEnd = endDate.toISOString();
          }
        }
        
        const priceData = subscription.items.data[0]?.price;
        const productId = typeof priceData?.product === 'string' 
          ? priceData.product 
          : priceData?.product?.id;
        
        planId = productId ? (PRODUCT_TO_PLAN[productId] || "pro") : "pro";
        logStep("Active subscription found", { planId, endDate: subscriptionEnd });
      }
    }

    // Upsert subscription record
    const { error: upsertError } = await supabaseClient
      .from("subscriptions")
      .upsert({
        user_id: user.id,
        plan_id: planId,
        status: "active",
        stripe_customer_id: stripeCustomerId,
        stripe_subscription_id: stripeSubscriptionId,
        current_period_end: subscriptionEnd,
        updated_at: new Date().toISOString(),
      }, { onConflict: "user_id" });

    if (upsertError) {
      logStep("Error upserting subscription", { error: upsertError.message });
    }

    // Handle user_credits: ensure row exists and reset if period expired
    const monthlyAllowance = PLAN_CREDITS[planId] ?? 25;
    
    const { data: existingCredits } = await supabaseClient
      .from("user_credits")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle();

    if (!existingCredits) {
      // Create credits row
      await supabaseClient
        .from("user_credits")
        .insert({
          user_id: user.id,
          credits_remaining: monthlyAllowance === -1 ? 0 : monthlyAllowance,
          credits_used_this_period: 0,
          monthly_allowance: monthlyAllowance,
          period_start: new Date().toISOString(),
          period_end: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        });
      logStep("Created user_credits row");
    } else {
      // Check if period expired or plan changed
      const periodExpired = existingCredits.period_end && new Date(existingCredits.period_end) < new Date();
      const planChanged = existingCredits.monthly_allowance !== monthlyAllowance;

      if (periodExpired || planChanged) {
        const newCredits = monthlyAllowance === -1 ? 0 : monthlyAllowance;
        await supabaseClient
          .from("user_credits")
          .update({
            credits_remaining: newCredits,
            credits_used_this_period: 0,
            monthly_allowance: monthlyAllowance,
            period_start: new Date().toISOString(),
            period_end: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
            updated_at: new Date().toISOString(),
          })
          .eq("user_id", user.id);
        logStep("Reset credits", { reason: periodExpired ? "period_expired" : "plan_changed", newAllowance: monthlyAllowance });
      }
    }

    return new Response(JSON.stringify({
      subscribed: hasActiveSub,
      plan_id: planId,
      subscription_end: subscriptionEnd,
      stripe_customer_id: stripeCustomerId,
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    logStep("ERROR", { message: errorMessage });
    return new Response(JSON.stringify({ error: errorMessage }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});
