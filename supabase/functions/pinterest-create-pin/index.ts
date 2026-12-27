import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface PinData {
  title: string;
  description: string;
  image_url: string;
  link: string;
}

// Get the API base URL - for Trial apps, ALL operations use sandbox
async function getApiBase(serviceSupabase: ReturnType<typeof createClient>): Promise<string> {
  const { data: configData } = await serviceSupabase
    .from("app_config")
    .select("key, value")
    .eq("key", "pinterest_api_sandbox")
    .single();

  const useSandbox = configData?.value === "true" || configData?.value === true;
  return useSandbox ? "https://api-sandbox.pinterest.com" : "https://api.pinterest.com";
}

// Refresh Pinterest access token
async function refreshAccessToken(
  serviceSupabase: ReturnType<typeof createClient>,
  account: { id: string; refresh_token: string | null },
  apiBase: string
): Promise<string | null> {
  if (!account.refresh_token) {
    console.error("No refresh token available for account:", account.id);
    return null;
  }

  const clientId = Deno.env.get("PINTEREST_CLIENT_ID") || "";
  const clientSecret = Deno.env.get("PINTEREST_CLIENT_SECRET") || "";

  if (!clientId || !clientSecret) {
    console.error("Pinterest client credentials not configured");
    return null;
  }

  try {
    // Use the same API base for token refresh (sandbox for Trial apps)
    const tokenResponse = await fetch(`${apiBase}/v5/oauth/token`, {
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

    if (!tokenResponse.ok) {
      const errorText = await tokenResponse.text();
      console.error("Token refresh failed:", errorText);
      return null;
    }

    const tokenData = await tokenResponse.json();
    const tokenExpiresAt = new Date(
      Date.now() + (tokenData.expires_in || 3600) * 1000
    ).toISOString();

    await serviceSupabase
      .from("pinterest_accounts")
      .update({
        access_token: tokenData.access_token,
        refresh_token: tokenData.refresh_token || account.refresh_token,
        token_expires_at: tokenExpiresAt,
        updated_at: new Date().toISOString(),
      })
      .eq("id", account.id);

    console.log("Token refreshed successfully, new expiry:", tokenExpiresAt);
    return tokenData.access_token;
  } catch (err) {
    console.error("Token refresh error:", err);
    return null;
  }
}

function isTokenExpiredOrExpiring(tokenExpiresAt: string | null): boolean {
  if (!tokenExpiresAt) return true;
  const expiresAt = new Date(tokenExpiresAt).getTime();
  return expiresAt - Date.now() < 5 * 60 * 1000;
}

async function incrementBoardPinCount(
  supabase: ReturnType<typeof createClient>,
  boardId: string,
  accountId: string
) {
  try {
    const { data } = await supabase
      .from("pinterest_boards")
      .select("pin_count")
      .eq("board_id", boardId)
      .eq("pinterest_account_id", accountId)
      .single();

    await supabase
      .from("pinterest_boards")
      .update({ pin_count: (data?.pin_count || 0) + 1 })
      .eq("board_id", boardId)
      .eq("pinterest_account_id", accountId);
  } catch (e) {
    console.warn("Failed to increment board pin count:", e);
  }
}

// Safety limit constants
const SAFETY_LIMITS = {
  MAX_PINS_PER_DAY: 10,
  MAX_PINS_PER_HOUR: 2,
  MIN_GAP_MINUTES: 30,
  MAX_PINS_PER_URL_PER_DAY: 2,
  MAX_PINS_PER_BOARD_PER_DAY: 3,
};

// Check rate limit: max 2 posts per hour, max 10 per day
async function checkRateLimit(
  serviceSupabase: ReturnType<typeof createClient>,
  userId: string
): Promise<{ allowed: boolean; message: string; count: number; limit: number }> {
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

  // Hourly check
  const { data: hourData } = await serviceSupabase
    .from("scheduler_logs")
    .select("id")
    .eq("user_id", userId)
    .eq("event_type", "posted")
    .gte("created_at", oneHourAgo);

  const hourCount = hourData?.length || 0;
  if (hourCount >= SAFETY_LIMITS.MAX_PINS_PER_HOUR) {
    return { allowed: false, message: `Hourly limit reached (${hourCount}/${SAFETY_LIMITS.MAX_PINS_PER_HOUR}). Please wait before posting again.`, count: hourCount, limit: SAFETY_LIMITS.MAX_PINS_PER_HOUR };
  }

  // Daily check
  const { data: dayData } = await serviceSupabase
    .from("scheduler_logs")
    .select("id")
    .eq("user_id", userId)
    .eq("event_type", "posted")
    .gte("created_at", oneDayAgo);

  const dayCount = dayData?.length || 0;
  if (dayCount >= SAFETY_LIMITS.MAX_PINS_PER_DAY) {
    return { allowed: false, message: `Daily limit reached (${dayCount}/${SAFETY_LIMITS.MAX_PINS_PER_DAY}). Try again tomorrow.`, count: dayCount, limit: SAFETY_LIMITS.MAX_PINS_PER_DAY };
  }

  return { allowed: true, message: "OK", count: dayCount, limit: SAFETY_LIMITS.MAX_PINS_PER_DAY };
}

// Check per-board daily limit
async function checkBoardLimit(
  serviceSupabase: ReturnType<typeof createClient>,
  userId: string,
  boardId: string
): Promise<{ allowed: boolean; message: string }> {
  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

  const { data } = await serviceSupabase
    .from("scheduler_logs")
    .select("id, metadata")
    .eq("user_id", userId)
    .eq("event_type", "posted")
    .gte("created_at", oneDayAgo);

  const boardCount = (data || []).filter((log) => {
    const meta = log.metadata as Record<string, unknown> | null;
    return String(meta?.board_id || "") === boardId;
  }).length;

  if (boardCount >= SAFETY_LIMITS.MAX_PINS_PER_BOARD_PER_DAY) {
    return { allowed: false, message: `Board limit reached (${boardCount}/${SAFETY_LIMITS.MAX_PINS_PER_BOARD_PER_DAY} pins/day for this board).` };
  }
  return { allowed: true, message: "OK" };
}

// Check per-URL daily limit
async function checkUrlLimit(
  serviceSupabase: ReturnType<typeof createClient>,
  userId: string,
  url: string
): Promise<{ allowed: boolean; message: string }> {
  if (!url) return { allowed: true, message: "OK" };

  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

  const { data } = await serviceSupabase
    .from("scheduler_logs")
    .select("id, metadata")
    .eq("user_id", userId)
    .eq("event_type", "posted")
    .gte("created_at", oneDayAgo);

  const urlCount = (data || []).filter((log) => {
    const meta = log.metadata as Record<string, unknown> | null;
    const pinData = meta?.pin_data as Record<string, unknown> | undefined;
    return pinData?.link === url || pinData?.image_url === url;
  }).length;

  if (urlCount >= SAFETY_LIMITS.MAX_PINS_PER_URL_PER_DAY) {
    return { allowed: false, message: `URL limit reached (${urlCount}/${SAFETY_LIMITS.MAX_PINS_PER_URL_PER_DAY} pins/day for this URL).` };
  }
  return { allowed: true, message: "OK" };
}

// Check for duplicate posts (same image + board in last 24h)
async function checkDuplicatePost(
  serviceSupabase: ReturnType<typeof createClient>,
  userId: string,
  boardId: string,
  imageUrl: string
): Promise<{ isDuplicate: boolean; lastPostedAt?: string }> {
  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

  const { data } = await serviceSupabase
    .from("scheduler_logs")
    .select("created_at, metadata")
    .eq("user_id", userId)
    .eq("event_type", "posted")
    .gte("created_at", oneDayAgo)
    .order("created_at", { ascending: false });

  if (!data) return { isDuplicate: false };

  for (const log of data) {
    const meta = log.metadata as Record<string, unknown> | null;
    if (!meta) continue;
    const logBoardId = String(meta.board_id || "");
    const logPinData = meta.pin_data as Record<string, unknown> | undefined;
    const logImageUrl = logPinData?.image_url || meta.image_url || "";
    if (logBoardId === boardId && logImageUrl === imageUrl) {
      return { isDuplicate: true, lastPostedAt: log.created_at };
    }
  }

  return { isDuplicate: false };
}

// Attempt to create a pin on Pinterest
async function createPinterestPin(
  apiBase: string,
  accessToken: string,
  boardId: string,
  pinData: PinData
): Promise<{ success: boolean; data?: Record<string, unknown>; error?: string; status?: number }> {
  console.log(`Creating pin: apiBase=${apiBase}, boardId=${boardId}, tokenLen=${accessToken.length}, imageUrl=${pinData.image_url?.substring(0, 80)}`);

  const response = await fetch(`${apiBase}/v5/pins`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      board_id: String(boardId),
      title: pinData.title,
      description: pinData.description,
      link: pinData.link,
      media_source: {
        source_type: "image_url",
        url: pinData.image_url,
      },
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ message: "Unknown error" }));
    console.error("Pinterest API error:", JSON.stringify(errorData), "status:", response.status);
    return {
      success: false,
      error: errorData.message || errorData.detail || `Pinterest API error (${response.status})`,
      status: response.status,
    };
  }

  const result = await response.json();
  return { success: true, data: result };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: "No authorization header" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // User client for auth only
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_ANON_KEY") ?? "",
      { global: { headers: { Authorization: authHeader } } }
    );

    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      return new Response(
        JSON.stringify({ error: "Unauthorized" }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { board_id, pin_data, scheduled_pin_id } = await req.json() as {
      board_id: string;
      pin_data: PinData;
      scheduled_pin_id?: string;
    };

    if (!board_id || !pin_data) {
      return new Response(
        JSON.stringify({ error: "Missing required fields: board_id and pin_data" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // SERVICE ROLE client for guaranteed access to tokens and safety checks
    const serviceSupabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    // Get user's Pinterest account using SERVICE ROLE
    const { data: account, error: accountError } = await serviceSupabase
      .from("pinterest_accounts")
      .select("*")
      .eq("user_id", user.id)
      .eq("is_active", true)
      .single();

    if (accountError || !account) {
      console.error("Account lookup failed:", accountError?.message);
      return new Response(
        JSON.stringify({ error: "No connected Pinterest account. Please connect your Pinterest account in your Profile page." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    console.log(`Account found: id=${account.id}, is_mock=${account.is_mock}, has_token=${!!account.access_token}, token_len=${account.access_token?.length || 0}`);

    // Check sandbox mode
    const { data: sandboxConfig } = await serviceSupabase
      .from("app_config")
      .select("key, value")
      .eq("key", "pinterest_sandbox_mode")
      .single();

    const forceSandboxMode = sandboxConfig?.value === "true" || sandboxConfig?.value === true;
    const useSandboxMode = account.is_mock || forceSandboxMode;

    // Fetch scheduler limits config to check if rate limiting is enabled
    const { data: limitsConfig } = await serviceSupabase
      .from("app_config")
      .select("value")
      .eq("key", "scheduler_limits")
      .maybeSingle();

    const limitsValue = limitsConfig?.value as Record<string, unknown> | null;
    const rateLimitsEnabled = limitsValue?.rate_limits_enabled === true;

    if (rateLimitsEnabled) {
      // Rate limit check
      const rateCheck = await checkRateLimit(serviceSupabase, user.id);
      if (!rateCheck.allowed) {
        return new Response(
          JSON.stringify({
            error: rateCheck.message,
            rate_limited: true,
          }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      // Per-board limit check
      const boardCheck = await checkBoardLimit(serviceSupabase, user.id, String(board_id));
      if (!boardCheck.allowed) {
        return new Response(
          JSON.stringify({ error: boardCheck.message, rate_limited: true }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      // Per-URL limit check
      const urlCheck = await checkUrlLimit(serviceSupabase, user.id, pin_data.link);
      if (!urlCheck.allowed) {
        return new Response(
          JSON.stringify({ error: urlCheck.message, rate_limited: true }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
    } else {
      console.log("Rate limiting is disabled — skipping all limit checks");
    }

    // Duplicate post check (warning, not blocking)
    const dupCheck = await checkDuplicatePost(serviceSupabase, user.id, String(board_id), pin_data.image_url);

    let pinterest_pin_id: string;

    if (useSandboxMode) {
      pinterest_pin_id = `mock_pin_${Date.now()}`;

      await incrementBoardPinCount(serviceSupabase, String(board_id), account.id);

      await serviceSupabase.from("scheduler_logs").insert({
        user_id: user.id,
        scheduled_pin_id: scheduled_pin_id || null,
        event_type: "posted",
        message: `[SANDBOX] Pin "${pin_data.title}" posted to board "${board_id}"`,
        metadata: {
          is_mock: true,
          pinterest_pin_id,
          board_id: String(board_id),
          pin_data,
          image_url: pin_data.image_url,
        },
      });

      return new Response(
        JSON.stringify({
          success: true,
          pinterest_pin_id,
          is_mock: true,
          is_duplicate: dupCheck.isDuplicate,
          message: "Pin created in Sandbox Mode",
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // --- REAL MODE ---
    if (!account.access_token) {
      return new Response(
        JSON.stringify({ error: "Pinterest access token missing. Please reconnect your Pinterest account.", needs_reconnect: true }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Get API base URL - for Trial apps, everything uses sandbox
    const apiBase = await getApiBase(serviceSupabase);
    console.log("Using API base:", apiBase);

    // Check token expiry and refresh if needed
    let accessToken = account.access_token;
    if (isTokenExpiredOrExpiring(account.token_expires_at)) {
      console.log("Token expired or expiring, refreshing...");
      const newToken = await refreshAccessToken(serviceSupabase, account, apiBase);
      if (newToken) {
        accessToken = newToken;
      } else {
        return new Response(
          JSON.stringify({ error: "Your Pinterest session has expired. Please reconnect your Pinterest account.", needs_reconnect: true }),
          { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
    }

    // Attempt pin creation
    let result = await createPinterestPin(apiBase, accessToken, String(board_id), pin_data);

    // If auth failed, try refreshing token once and retry
    if (!result.success && (result.status === 401 || (result.error && result.error.toLowerCase().includes("authentication")))) {
      console.log("Auth failed, attempting token refresh and retry...");
      const newToken = await refreshAccessToken(serviceSupabase, account, apiBase);
      if (newToken) {
        result = await createPinterestPin(apiBase, newToken, String(board_id), pin_data);
      }
    }

    if (!result.success) {
      await serviceSupabase.from("scheduler_logs").insert({
        user_id: user.id,
        scheduled_pin_id: scheduled_pin_id || null,
        event_type: "failed",
        message: `Failed to post pin: ${result.error}`,
        metadata: {
          error: result.error,
          status: result.status,
          board_id: String(board_id),
          pin_data,
          image_url: pin_data.image_url,
        },
      });

      const needsReconnect = result.status === 401 || (result.error && result.error.toLowerCase().includes("authentication"));
      return new Response(
        JSON.stringify({
          error: needsReconnect
            ? "Pinterest authentication failed. Please disconnect and reconnect your Pinterest account."
            : result.error,
          needs_reconnect: !!needsReconnect,
        }),
        { status: result.status || 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Success
    pinterest_pin_id = result.data?.id as string;

    await incrementBoardPinCount(serviceSupabase, String(board_id), account.id);

    await serviceSupabase.from("scheduler_logs").insert({
      user_id: user.id,
      scheduled_pin_id: scheduled_pin_id || null,
      event_type: "posted",
      message: `Pin "${pin_data.title}" posted to Pinterest`,
      metadata: {
        is_mock: false,
        pinterest_pin_id,
        board_id: String(board_id),
        image_url: pin_data.image_url,
      },
    });

    return new Response(
      JSON.stringify({
        success: true,
        pinterest_pin_id,
        is_mock: false,
        is_duplicate: dupCheck.isDuplicate,
        message: "Pin posted to Pinterest",
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Create pin error:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
