import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface MockBoard {
  id: string;
  name: string;
  pin_count: number;
  privacy: string;
  thumbnail_url: string;
}

const MOCK_BOARDS: MockBoard[] = [
  { id: "mock_1", name: "Travel", pin_count: 127, privacy: "public", thumbnail_url: "" },
  { id: "mock_2", name: "Recipes", pin_count: 84, privacy: "public", thumbnail_url: "" },
  { id: "mock_3", name: "DIY Projects", pin_count: 56, privacy: "public", thumbnail_url: "" },
  { id: "mock_4", name: "Style", pin_count: 203, privacy: "public", thumbnail_url: "" },
  { id: "mock_5", name: "Home Decor", pin_count: 91, privacy: "public", thumbnail_url: "" },
];

// Get the API base URL based on sandbox config
async function getApiBase(serviceSupabase: ReturnType<typeof createClient>): Promise<string> {
  const { data: configData } = await serviceSupabase
    .from("app_config")
    .select("key, value")
    .eq("key", "pinterest_api_sandbox")
    .single();

  const useSandbox = configData?.value === "true" || configData?.value === true;
  return useSandbox ? "https://api-sandbox.pinterest.com" : "https://api.pinterest.com";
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

    const { action } = await req.json();

    // Check sandbox mode and credentials from database + env
    const serviceSupabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const { data: configData } = await serviceSupabase
      .from("app_config")
      .select("key, value")
      .in("key", ["pinterest_sandbox_mode", "pinterest_client_id", "pinterest_api_sandbox"]);

    const sandboxModeConfig = configData?.find((c) => c.key === "pinterest_sandbox_mode")?.value;
    const clientIdConfig = configData?.find((c) => c.key === "pinterest_client_id")?.value;
    const apiSandboxConfig = configData?.find((c) => c.key === "pinterest_api_sandbox")?.value;

    // Determine if we should use sandbox API endpoints (for Trial access apps)
    const useSandboxApi = apiSandboxConfig === "true" || apiSandboxConfig === true;
    const apiBase = useSandboxApi ? "https://api-sandbox.pinterest.com" : "https://api.pinterest.com";

    // Get client ID from env (secret) first, then fall back to db config
    const pinterestClientId = Deno.env.get("PINTEREST_CLIENT_ID") || 
      (typeof clientIdConfig === "string" ? clientIdConfig.replace(/"/g, "") : "");
    const pinterestClientSecret = Deno.env.get("PINTEREST_CLIENT_SECRET") || "";

    // Sandbox mode is true if config says true OR no API credentials exist
    const isMockMode = sandboxModeConfig === "true" || sandboxModeConfig === true || 
      !pinterestClientId || !pinterestClientSecret;

    if (action === "connect") {
      if (isMockMode) {
        // Create mock account
        const { data: existingAccount } = await supabase
          .from("pinterest_accounts")
          .select("id")
          .eq("user_id", user.id)
          .eq("is_active", true)
          .single();

        if (existingAccount) {
          return new Response(
            JSON.stringify({ 
              success: true, 
              account_id: existingAccount.id,
              is_mock: true,
              message: "Already connected (Sandbox Mode)" 
            }),
            { headers: { ...corsHeaders, "Content-Type": "application/json" } }
          );
        }

        // Create new mock account
        const { data: newAccount, error: insertError } = await supabase
          .from("pinterest_accounts")
          .insert({
            user_id: user.id,
            pinterest_user_id: `mock_user_${Date.now()}`,
            username: "Demo Account (Sandbox)",
            is_mock: true,
            is_active: true,
            profile_image: null,
          })
          .select()
          .single();

        if (insertError) throw insertError;

        // Insert mock boards
        const boardsToInsert = MOCK_BOARDS.map(board => ({
          pinterest_account_id: newAccount.id,
          board_id: board.id,
          name: board.name,
          privacy: board.privacy,
          pin_count: board.pin_count,
          thumbnail_url: board.thumbnail_url,
        }));

        await supabase.from("pinterest_boards").insert(boardsToInsert);

        // Log the connection
        await supabase.from("scheduler_logs").insert({
          user_id: user.id,
          event_type: "scheduled",
          message: "Connected Pinterest account (Sandbox Mode)",
          metadata: { is_mock: true, account_id: newAccount.id },
        });

        return new Response(
          JSON.stringify({
            success: true,
            account_id: newAccount.id,
            is_mock: true,
            message: "Connected in Sandbox Mode - All scheduling features work without real Pinterest API",
          }),
          { headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      } else {
        // Real OAuth flow - return authorization URL
        const redirectUri = `${Deno.env.get("SUPABASE_URL")}/functions/v1/pinterest-oauth-callback`;
        const state = crypto.randomUUID();
        
        // Clean up any existing inactive accounts for this user (from previous failed attempts)
        await serviceSupabase
          .from("pinterest_accounts")
          .delete()
          .eq("user_id", user.id)
          .eq("is_active", false);

        // Store state in database for verification during callback
        const { data: pendingAccount, error: pendingError } = await serviceSupabase
          .from("pinterest_accounts")
          .insert({
            user_id: user.id,
            pinterest_user_id: state, // temporary state token
            username: "Connecting...",
            is_mock: false,
            is_active: false,
          })
          .select()
          .single();

        if (pendingError) {
          console.error("Failed to create pending account:", pendingError);
          throw new Error("Failed to initiate OAuth flow: " + pendingError.message);
        }

        console.log("Created pending account with state:", state, "id:", pendingAccount.id);

        const scopes = "boards:read,boards:read_secret,boards:write,boards:write_secret,pins:read,pins:read_secret,pins:write,pins:write_secret,user_accounts:read";
        
        // For Trial access apps, add environment=sandbox to get a sandbox token
        let authUrl = `https://www.pinterest.com/oauth/?client_id=${pinterestClientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=code&scope=${scopes}&state=${state}`;
        if (useSandboxApi) {
          authUrl += "&environment=sandbox";
          console.log("Using sandbox environment for OAuth (Trial access app)");
        }

        return new Response(
          JSON.stringify({
            success: true,
            auth_url: authUrl,
            is_mock: false,
          }),
          { headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
    }

    if (action === "disconnect") {
      // Deactivate all active accounts for this user
      const { error: disconnectError } = await supabase
        .from("pinterest_accounts")
        .update({ is_active: false })
        .eq("user_id", user.id)
        .eq("is_active", true);

      if (disconnectError) throw disconnectError;

      return new Response(
        JSON.stringify({ success: true, message: "Disconnected Pinterest account" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (action === "status") {
      const { data: account } = await supabase
        .from("pinterest_accounts")
        .select("*, pinterest_boards(*)")
        .eq("user_id", user.id)
        .eq("is_active", true)
        .single();

      return new Response(
        JSON.stringify({
          connected: !!account,
          account: account || null,
          is_mock: account?.is_mock ?? true,
          sandbox_mode: isMockMode,
          has_credentials: !!pinterestClientId && !!pinterestClientSecret,
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (action === "refresh_token") {
      // Refresh the Pinterest access token using refresh_token
      const { data: account } = await supabase
        .from("pinterest_accounts")
        .select("*")
        .eq("user_id", user.id)
        .eq("is_active", true)
        .eq("is_mock", false)
        .single();

      if (!account || !account.refresh_token) {
        return new Response(
          JSON.stringify({ error: "No refresh token available" }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      // Use the same API base for token refresh (sandbox for Trial apps)
      const tokenResponse = await fetch(`${apiBase}/v5/oauth/token`, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization: `Basic ${btoa(`${pinterestClientId}:${pinterestClientSecret}`)}`,
        },
        body: new URLSearchParams({
          grant_type: "refresh_token",
          refresh_token: account.refresh_token,
        }),
      });

      if (!tokenResponse.ok) {
        const errorText = await tokenResponse.text();
        console.error("Token refresh failed:", errorText);
        return new Response(
          JSON.stringify({ error: "Token refresh failed" }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      const tokenData = await tokenResponse.json();
      const tokenExpiresAt = new Date(
        Date.now() + (tokenData.expires_in || 3600) * 1000
      ).toISOString();

      await supabase
        .from("pinterest_accounts")
        .update({
          access_token: tokenData.access_token,
          refresh_token: tokenData.refresh_token || account.refresh_token,
          token_expires_at: tokenExpiresAt,
          updated_at: new Date().toISOString(),
        })
        .eq("id", account.id);

      return new Response(
        JSON.stringify({ success: true, message: "Token refreshed" }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ error: "Invalid action" }),
      { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Pinterest connect error:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
