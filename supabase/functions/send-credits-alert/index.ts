import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import React from "npm:react@18.3.1";
import { renderAsync } from "npm:@react-email/components@0.0.22";
import { CreditsLowEmail } from "../_shared/email-templates/credits-low.tsx";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const SITE_URL = Deno.env.get("FRONTEND_URL") || "https://pingen.pro";
const FUNCTIONS_URL = Deno.env.get("SUPABASE_URL");

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
    if (!RESEND_API_KEY) {
      return new Response(JSON.stringify({ error: "RESEND_API_KEY not configured" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { user_id, credits_remaining, credits_used } = await req.json();
    if (!user_id) {
      return new Response(JSON.stringify({ error: "user_id is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabaseAdmin = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    // Check if user is unsubscribed
    const { data: profile } = await supabaseAdmin
      .from("profiles")
      .select("email, full_name, unsubscribed")
      .eq("user_id", user_id)
      .maybeSingle();

    if (!profile || !profile.email || profile.unsubscribed) {
      return new Response(JSON.stringify({ skipped: true, reason: "unsubscribed_or_not_found" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Check if already sent this period
    const { data: existing } = await supabaseAdmin
      .from("drip_email_log")
      .select("id")
      .eq("user_id", user_id)
      .eq("email_key", "credits_low")
      .gte("sent_at", new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString())
      .maybeSingle();

    if (existing) {
      return new Response(JSON.stringify({ skipped: true, reason: "already_sent_this_period" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const unsubscribeUrl = `${FUNCTIONS_URL}/functions/v1/handle-unsubscribe?user_id=${user_id}`;

    const html = await renderAsync(
      React.createElement(CreditsLowEmail, {
        siteUrl: SITE_URL,
        userName: profile.full_name || undefined,
        creditsRemaining: credits_remaining ?? 0,
        creditsUsed: credits_used ?? 0,
        unsubscribeUrl,
      })
    );

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "PinGen Pro <noreply@pingen.pro>",
        to: [profile.email],
        subject: `⚠️ Only ${credits_remaining} credits left — upgrade for more`,
        html,
      }),
    });

    if (!res.ok) {
      const errBody = await res.text();
      console.error("Resend error:", errBody);
      return new Response(JSON.stringify({ error: "Failed to send email" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    await supabaseAdmin.from("drip_email_log").insert({
      user_id,
      email_key: "credits_low",
    });

    console.log(`Credits low email sent to ${profile.email}`);

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("send-credits-alert error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
