import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import React from "npm:react@18.3.1";
import { renderAsync } from "npm:@react-email/components@0.0.22";
import { NurtureDay2Email } from "../_shared/email-templates/nurture-day2.tsx";
import { NurtureDay5Email } from "../_shared/email-templates/nurture-day5.tsx";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const SITE_URL = Deno.env.get("FRONTEND_URL") || "https://pingen.pro";
const FUNCTIONS_URL = Deno.env.get("SUPABASE_URL");

interface EmailConfig {
  emailKey: string;
  daysAgo: number;
  subject: string;
  template: (props: { siteUrl: string; userName?: string; unsubscribeUrl?: string }) => React.ReactElement;
}

const EMAIL_CONFIGS: EmailConfig[] = [
  {
    emailKey: "nurture_day2",
    daysAgo: 2,
    subject: "Unlock Your Pinterest Potential 🚀 — 180+ Templates Ready",
    template: (props) => React.createElement(NurtureDay2Email, props),
  },
  {
    emailKey: "nurture_day5",
    daysAgo: 5,
    subject: "Your Pinterest Growth Is Waiting 📈 — Upgrade to Pro",
    template: (props) => React.createElement(NurtureDay5Email, props),
  },
];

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

    const supabaseAdmin = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const results: { emailKey: string; sent: number; errors: number }[] = [];

    for (const config of EMAIL_CONFIGS) {
      let sent = 0;
      let errors = 0;

      // Find free-plan users who signed up X+ days ago, haven't received this email, and aren't unsubscribed
      const { data: eligibleUsers, error: queryError } = await supabaseAdmin
        .from("profiles")
        .select("user_id, email, full_name, unsubscribed")
        .not("email", "is", null)
        .eq("unsubscribed", false);

      if (queryError) {
        console.error(`Query error for ${config.emailKey}:`, queryError);
        results.push({ emailKey: config.emailKey, sent: 0, errors: 1 });
        continue;
      }

      if (!eligibleUsers || eligibleUsers.length === 0) {
        results.push({ emailKey: config.emailKey, sent: 0, errors: 0 });
        continue;
      }

      for (const user of eligibleUsers) {
        // Skip unsubscribed users (double-check)
        if (user.unsubscribed) continue;

        // Check subscription is free
        const { data: sub } = await supabaseAdmin
          .from("subscriptions")
          .select("plan_id")
          .eq("user_id", user.user_id)
          .eq("plan_id", "free")
          .maybeSingle();

        if (!sub) continue;

        // Check profile created_at is old enough
        const { data: profile } = await supabaseAdmin
          .from("profiles")
          .select("created_at")
          .eq("user_id", user.user_id)
          .maybeSingle();

        if (!profile) continue;

        const createdAt = new Date(profile.created_at);
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - config.daysAgo);

        if (createdAt > cutoff) continue;

        // Check if email already sent
        const { data: existing } = await supabaseAdmin
          .from("drip_email_log")
          .select("id")
          .eq("user_id", user.user_id)
          .eq("email_key", config.emailKey)
          .maybeSingle();

        if (existing) continue;

        // Render and send
        try {
          const unsubscribeUrl = `${FUNCTIONS_URL}/functions/v1/handle-unsubscribe?user_id=${user.user_id}`;

          const html = await renderAsync(
            config.template({
              siteUrl: SITE_URL,
              userName: user.full_name || undefined,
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
              to: [user.email],
              subject: config.subject,
              html,
            }),
          });

          if (!res.ok) {
            const errBody = await res.text();
            console.error(`Resend error for ${user.email}:`, errBody);
            errors++;
            continue;
          }

          // Log the send
          await supabaseAdmin.from("drip_email_log").insert({
            user_id: user.user_id,
            email_key: config.emailKey,
          });

          sent++;
          console.log(`Sent ${config.emailKey} to ${user.email}`);
        } catch (sendErr) {
          console.error(`Send error for ${user.email}:`, sendErr);
          errors++;
        }
      }

      results.push({ emailKey: config.emailKey, sent, errors });
    }

    return new Response(JSON.stringify({ success: true, results }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("send-nurture-emails error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
