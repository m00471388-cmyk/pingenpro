import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

// Refresh Pinterest access token if expired
async function refreshPinterestToken(
  supabase: ReturnType<typeof createClient>,
  account: {
    id: string;
    access_token: string | null;
    refresh_token: string | null;
    token_expires_at: string | null;
    is_mock: boolean;
  },
  useSandbox: boolean
): Promise<string | null> {
  if (account.is_mock) return account.access_token;
  if (!account.refresh_token) return account.access_token;

  // Check if token is expired or about to expire (5 min buffer)
  const expiresAt = account.token_expires_at
    ? new Date(account.token_expires_at).getTime()
    : 0;
  const now = Date.now();
  const bufferMs = 5 * 60 * 1000;

  if (expiresAt > now + bufferMs) {
    // Token still valid
    return account.access_token;
  }

  console.log(`Token expired for account ${account.id}, refreshing...`);

  const clientId = Deno.env.get("PINTEREST_CLIENT_ID") ?? "";
  const clientSecret = Deno.env.get("PINTEREST_CLIENT_SECRET") ?? "";
  const apiBase = useSandbox
    ? "https://api-sandbox.pinterest.com"
    : "https://api.pinterest.com";

  try {
    const response = await fetch(`${apiBase}/v5/oauth/token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Basic ${btoa(`${clientId}:${clientSecret}`)}`,
      },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token: account.refresh_token,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Token refresh failed:", errText);
      return null;
    }

    const tokenData = await response.json();
    const newExpiresAt = new Date(
      Date.now() + (tokenData.expires_in || 2592000) * 1000
    ).toISOString();

    // Update the account in DB
    await supabase
      .from("pinterest_accounts")
      .update({
        access_token: tokenData.access_token,
        refresh_token: tokenData.refresh_token || account.refresh_token,
        token_expires_at: newExpiresAt,
      })
      .eq("id", account.id);

    console.log(`Token refreshed for account ${account.id}`);
    return tokenData.access_token;
  } catch (e) {
    console.error("Token refresh error:", e);
    return null;
  }
}

// Safety limit defaults (overridden from app_config)
let SAFETY_LIMITS = {
  MAX_PINS_PER_DAY: 10,
  MAX_PINS_PER_HOUR: 2,
  MAX_PINS_PER_BOARD_PER_DAY: 3,
  MAX_PINS_PER_URL_PER_DAY: 2,
};

async function loadSafetyLimits(supabase: ReturnType<typeof createClient>) {
  try {
    const { data } = await supabase
      .from("app_config")
      .select("value")
      .eq("key", "scheduler_limits")
      .maybeSingle();
    if (data?.value && typeof data.value === "object") {
      const v = data.value as Record<string, number>;
      SAFETY_LIMITS = {
        MAX_PINS_PER_DAY: v.max_pins_per_day ?? 10,
        MAX_PINS_PER_HOUR: v.max_pins_per_hour ?? 2,
        MAX_PINS_PER_BOARD_PER_DAY: v.max_pins_per_board_per_day ?? 3,
        MAX_PINS_PER_URL_PER_DAY: v.max_pins_per_url_per_day ?? 2,
      };
    }
  } catch (e) {
    console.error("Failed to load safety limits from DB:", e);
  }
}

// Check if a user has exceeded daily posting limits
async function checkDailyLimit(
  supabase: ReturnType<typeof createClient>,
  userId: string
): Promise<boolean> {
  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const { data } = await supabase
    .from("scheduler_logs")
    .select("id")
    .eq("user_id", userId)
    .eq("event_type", "posted")
    .gte("created_at", oneDayAgo);
  return (data?.length || 0) < SAFETY_LIMITS.MAX_PINS_PER_DAY;
}

// Check hourly limit
async function checkHourlyLimit(
  supabase: ReturnType<typeof createClient>,
  userId: string
): Promise<boolean> {
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const { data } = await supabase
    .from("scheduler_logs")
    .select("id")
    .eq("user_id", userId)
    .eq("event_type", "posted")
    .gte("created_at", oneHourAgo);
  return (data?.length || 0) < SAFETY_LIMITS.MAX_PINS_PER_HOUR;
}

// Check per-board daily limit
async function checkBoardDailyLimit(
  supabase: ReturnType<typeof createClient>,
  userId: string,
  boardId: string
): Promise<boolean> {
  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const { data } = await supabase
    .from("scheduler_logs")
    .select("id, metadata")
    .eq("user_id", userId)
    .eq("event_type", "posted")
    .gte("created_at", oneDayAgo);

  const boardCount = (data || []).filter((log) => {
    const meta = log.metadata as Record<string, unknown> | null;
    return String(meta?.board_id || "") === boardId;
  }).length;

  return boardCount < SAFETY_LIMITS.MAX_PINS_PER_BOARD_PER_DAY;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    // Load admin-configured safety limits
    await loadSafetyLimits(supabase);

    // Check sandbox mode from database config
    const { data: configData } = await supabase
      .from("app_config")
      .select("key, value")
      .eq("key", "pinterest_sandbox_mode")
      .single();

    const forceSandboxMode =
      configData?.value === "true" || configData?.value === true;

    // Also check API sandbox setting
    const { data: apiSandboxConfig } = await supabase
      .from("app_config")
      .select("key, value")
      .eq("key", "pinterest_api_sandbox")
      .single();

    const useApiSandbox =
      apiSandboxConfig?.value === "true" || apiSandboxConfig?.value === true;

    const apiBase = useApiSandbox
      ? "https://api-sandbox.pinterest.com"
      : "https://api.pinterest.com";

    const now = new Date().toISOString();

    // Find all pending pins that are due
    const { data: duePins, error: fetchError } = await supabase
      .from("scheduled_pins")
      .select(
        `
        *,
        pinterest_accounts!inner(
          id,
          user_id,
          access_token,
          refresh_token,
          token_expires_at,
          is_mock,
          is_active
        )
      `
      )
      .eq("status", "pending")
      .lte("scheduled_for", now)
      .eq("pinterest_accounts.is_active", true)
      .limit(50);

    if (fetchError) {
      console.error("Error fetching due pins:", fetchError);
      throw fetchError;
    }

    if (!duePins || duePins.length === 0) {
      return new Response(
        JSON.stringify({ processed: 0, message: "No pins due for posting" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    console.log(`Processing ${duePins.length} scheduled pins`);

    const results: Array<{ id: string; status: string; error?: string }> = [];

    for (const pin of duePins) {
      const account = pin.pinterest_accounts;
      const pinData = pin.pin_data as {
        title: string;
        description: string;
        imageUrl: string;
        websiteUrl: string;
      };

      // Safety checks before posting
      const dailyOk = await checkDailyLimit(supabase, account.user_id);
      if (!dailyOk) {
        console.log(`Daily limit reached for user ${account.user_id}, rescheduling pin ${pin.id}`);
        // Reschedule to next day at same time
        const nextDay = new Date(pin.scheduled_for);
        nextDay.setDate(nextDay.getDate() + 1);
        await supabase
          .from("scheduled_pins")
          .update({ scheduled_for: nextDay.toISOString(), status: "pending" })
          .eq("id", pin.id);
        await supabase.from("scheduler_logs").insert({
          user_id: account.user_id,
          scheduled_pin_id: pin.id,
          event_type: "rescheduled",
          message: `Pin rescheduled to ${nextDay.toISOString()} due to daily posting limit`,
          metadata: { reason: "daily_limit", new_scheduled_for: nextDay.toISOString() },
        });
        results.push({ id: pin.id, status: "rescheduled" });
        continue;
      }

      const hourlyOk = await checkHourlyLimit(supabase, account.user_id);
      if (!hourlyOk) {
        console.log(`Hourly limit reached for user ${account.user_id}, skipping pin ${pin.id}`);
        // Reschedule 30 minutes later
        const later = new Date(Date.now() + 30 * 60 * 1000);
        await supabase
          .from("scheduled_pins")
          .update({ scheduled_for: later.toISOString(), status: "pending" })
          .eq("id", pin.id);
        results.push({ id: pin.id, status: "rescheduled" });
        continue;
      }

      const boardOk = await checkBoardDailyLimit(supabase, account.user_id, pin.board_id);
      if (!boardOk) {
        console.log(`Board daily limit reached for board ${pin.board_id}, rescheduling pin ${pin.id}`);
        const nextDay = new Date(pin.scheduled_for);
        nextDay.setDate(nextDay.getDate() + 1);
        await supabase
          .from("scheduled_pins")
          .update({ scheduled_for: nextDay.toISOString(), status: "pending" })
          .eq("id", pin.id);
        results.push({ id: pin.id, status: "rescheduled" });
        continue;
      }

      // Update status to processing
      await supabase
        .from("scheduled_pins")
        .update({ status: "processing" })
        .eq("id", pin.id);

      try {
        let pinterest_pin_id: string;

        const useSandboxMode = account.is_mock || forceSandboxMode;

        if (useSandboxMode) {
          pinterest_pin_id = `mock_pin_${Date.now()}_${Math.random()
            .toString(36)
            .substr(2, 9)}`;
          await new Promise((resolve) => setTimeout(resolve, 100));
        } else {
          // Refresh token if needed
          const accessToken = await refreshPinterestToken(
            supabase,
            account,
            useApiSandbox
          );

          if (!accessToken) {
            throw new Error(
              "Pinterest access token expired and refresh failed. Please reconnect your account."
            );
          }

          const response = await fetch(`${apiBase}/v5/pins`, {
            method: "POST",
            headers: {
              Authorization: `Bearer ${accessToken}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              board_id: pin.board_id,
              title: pinData.title,
              description: pinData.description,
              link: pinData.websiteUrl,
              media_source: {
                source_type: "image_url",
                url: pinData.imageUrl,
              },
            }),
          });

          if (!response.ok) {
            const errorData = await response.json();
            throw new Error(
              errorData.message || `Pinterest API error: ${response.status}`
            );
          }

          const result = await response.json();
          pinterest_pin_id = result.id;
        }

        // Update pin as posted
        await supabase
          .from("scheduled_pins")
          .update({
            status: "posted",
            posted_at: new Date().toISOString(),
            pinterest_pin_id,
          })
          .eq("id", pin.id);

        // Log success
        await supabase.from("scheduler_logs").insert({
          user_id: account.user_id,
          scheduled_pin_id: pin.id,
          event_type: "posted",
          message: useSandboxMode
            ? `[SANDBOX] Pin "${pinData.title}" posted to board "${pin.board_name}"`
            : `Pin "${pinData.title}" posted to Pinterest board "${pin.board_name}"`,
          metadata: {
            pinterest_pin_id,
            board_id: pin.board_id,
            board_name: pin.board_name,
            is_mock: useSandboxMode,
            scheduled_for: pin.scheduled_for,
            posted_at: new Date().toISOString(),
          },
        });

        results.push({ id: pin.id, status: "posted" });
      } catch (error) {
        console.error(`Error posting pin ${pin.id}:`, error);

        const newRetryCount = (pin.retry_count || 0) + 1;
        const maxRetries = 3;

        await supabase
          .from("scheduled_pins")
          .update({
            status: newRetryCount >= maxRetries ? "failed" : "pending",
            error_message: error.message,
            retry_count: newRetryCount,
          })
          .eq("id", pin.id);

        await supabase.from("scheduler_logs").insert({
          user_id: account.user_id,
          scheduled_pin_id: pin.id,
          event_type: newRetryCount >= maxRetries ? "failed" : "retried",
          message: `Failed to post pin "${pinData.title}": ${error.message}`,
          metadata: {
            error: error.message,
            retry_count: newRetryCount,
            max_retries: maxRetries,
            board_id: pin.board_id,
          },
        });

        results.push({ id: pin.id, status: "failed", error: error.message });
      }
    }

    const posted = results.filter((r) => r.status === "posted").length;
    const failed = results.filter((r) => r.status === "failed").length;

    return new Response(
      JSON.stringify({
        processed: duePins.length,
        posted,
        failed,
        results,
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Scheduler error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
