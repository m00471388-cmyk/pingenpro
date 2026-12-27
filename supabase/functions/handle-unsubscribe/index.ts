import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

serve(async (req) => {
  const url = new URL(req.url);
  const userId = url.searchParams.get("user_id");

  if (!userId) {
    return new Response("<html><body><h1>Invalid unsubscribe link</h1></body></html>", {
      status: 400,
      headers: { "Content-Type": "text/html" },
    });
  }

  try {
    const supabaseAdmin = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const { error } = await supabaseAdmin
      .from("profiles")
      .update({ unsubscribed: true })
      .eq("user_id", userId);

    if (error) {
      console.error("Unsubscribe error:", error);
      return new Response("<html><body><h1>Something went wrong</h1><p>Please try again later.</p></body></html>", {
        status: 500,
        headers: { "Content-Type": "text/html" },
      });
    }

    return new Response(`
      <html>
        <head><title>Unsubscribed — PinGen Pro</title></head>
        <body style="font-family: 'Inter', Arial, sans-serif; max-width: 500px; margin: 80px auto; text-align: center; color: #333;">
          <h1>You've been unsubscribed ✅</h1>
          <p style="color: #666; line-height: 1.6;">You will no longer receive marketing emails from PinGen Pro. You'll still receive important account-related emails.</p>
          <p style="margin-top: 24px;"><a href="${Deno.env.get("FRONTEND_URL") || "https://pingen.pro"}" style="color: hsl(356, 100%, 45%); text-decoration: underline;">Go back to PinGen Pro</a></p>
        </body>
      </html>
    `, {
      status: 200,
      headers: { "Content-Type": "text/html" },
    });
  } catch (error) {
    console.error("handle-unsubscribe error:", error);
    return new Response("<html><body><h1>Something went wrong</h1></body></html>", {
      status: 500,
      headers: { "Content-Type": "text/html" },
    });
  }
});
