import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

async function getApiBase(serviceSupabase: ReturnType<typeof createClient>): Promise<string> {
  const { data: configData } = await serviceSupabase
    .from("app_config")
    .select("key, value")
    .eq("key", "pinterest_api_sandbox")
    .single();
  const useSandbox = configData?.value === "true" || configData?.value === true;
  return useSandbox ? "https://api-sandbox.pinterest.com" : "https://api.pinterest.com";
}

// Pure HTTP 302 redirect to UNPROTECTED callback page — no HTML body ever
function redirect(frontendUrl: string, success: boolean, errorMsg?: string): Response {
  const params = success
    ? "pinterest_connected=true"
    : `pinterest_error=${encodeURIComponent(errorMsg || "unknown")}`;

  return new Response(null, {
    status: 302,
    headers: {
      "Location": `${frontendUrl}/pinterest-callback?${params}`,
      "Cache-Control": "no-store, no-cache, must-revalidate",
    },
  });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204 });
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
  const pinterestClientId = Deno.env.get("PINTEREST_CLIENT_ID") ?? "";
  const pinterestClientSecret = Deno.env.get("PINTEREST_CLIENT_SECRET") ?? "";
  const frontendUrl = Deno.env.get("FRONTEND_URL") || "https://pingen.pro";

  try {
    const url = new URL(req.url);
    const code = url.searchParams.get("code");
    const state = url.searchParams.get("state");
    const error = url.searchParams.get("error");

    if (error) {
      console.error("Pinterest OAuth error:", error);
      return redirect(frontendUrl, false, error);
    }

    if (!code || !state) {
      return redirect(frontendUrl, false, "missing_code_or_state");
    }

    if (!pinterestClientId || !pinterestClientSecret) {
      console.error("Pinterest client credentials not configured");
      return redirect(frontendUrl, false, "credentials_not_configured");
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey);
    const apiBase = await getApiBase(supabase);
    console.log("Using API base for OAuth callback:", apiBase);

    // Find pending account
    const { data: pendingAccount, error: findError } = await supabase
      .from("pinterest_accounts")
      .select("*")
      .eq("pinterest_user_id", state)
      .eq("is_active", false)
      .maybeSingle();

    if (!pendingAccount) {
      console.error("Could not find pending Pinterest account for state:", state, findError);
      return redirect(frontendUrl, false, "invalid_state");
    }

    // Exchange code for token
    const redirectUri = `${supabaseUrl}/functions/v1/pinterest-oauth-callback`;
    const tokenResponse = await fetch(`${apiBase}/v5/oauth/token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Basic ${btoa(`${pinterestClientId}:${pinterestClientSecret}`)}`,
      },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: redirectUri,
      }),
    });

    if (!tokenResponse.ok) {
      const tokenError = await tokenResponse.text();
      console.error("Token exchange failed:", tokenResponse.status, tokenError);
      return redirect(frontendUrl, false, "token_exchange_failed");
    }

    const tokenData = await tokenResponse.json();
    const accessToken = tokenData.access_token;
    const refreshToken = tokenData.refresh_token;
    const expiresIn = tokenData.expires_in;

    if (!accessToken) {
      console.error("No access token received from Pinterest");
      return redirect(frontendUrl, false, "no_access_token");
    }

    console.log("Token received successfully, length:", accessToken.length);

    // Fetch profile
    const profileResponse = await fetch(`${apiBase}/v5/user_account`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    let username = "Pinterest User";
    let pinterestUserId = "";
    let profileImage = "";

    if (profileResponse.ok) {
      const profileData = await profileResponse.json();
      username = profileData.username || profileData.business_name || "Pinterest User";
      pinterestUserId = profileData.id || "";
      profileImage = profileData.profile_image || "";
      console.log("Pinterest profile fetched:", username, pinterestUserId);
    } else {
      console.warn("Could not fetch Pinterest profile:", profileResponse.status);
    }

    const tokenExpiresAt = new Date(Date.now() + (expiresIn || 3600) * 1000).toISOString();

    // Deactivate existing accounts
    await supabase
      .from("pinterest_accounts")
      .update({ is_active: false })
      .eq("user_id", pendingAccount.user_id)
      .neq("id", pendingAccount.id);

    // Update pending account
    const { error: updateError } = await supabase
      .from("pinterest_accounts")
      .update({
        pinterest_user_id: pinterestUserId || `user_${Date.now()}`,
        username,
        profile_image: profileImage,
        access_token: accessToken,
        refresh_token: refreshToken || null,
        token_expires_at: tokenExpiresAt,
        is_active: true,
        is_mock: false,
        updated_at: new Date().toISOString(),
      })
      .eq("id", pendingAccount.id);

    if (updateError) {
      console.error("Failed to update Pinterest account:", updateError);
      return redirect(frontendUrl, false, "account_update_failed");
    }

    // Fetch and store boards
    const boardsResponse = await fetch(`${apiBase}/v5/boards`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (boardsResponse.ok) {
      const boardsData = await boardsResponse.json();
      const boards = boardsData.items || [];
      console.log(`Fetched ${boards.length} boards`);

      await supabase.from("pinterest_boards").delete().eq("pinterest_account_id", pendingAccount.id);

      if (boards.length > 0) {
        const boardsToInsert = boards.map((board: any) => ({
          pinterest_account_id: pendingAccount.id,
          board_id: String(board.id),
          name: board.name,
          privacy: board.privacy || "public",
          pin_count: board.pin_count || 0,
          thumbnail_url: board.media?.image_cover_url || "",
        }));
        await supabase.from("pinterest_boards").insert(boardsToInsert);
      }
    }

    // Log success
    await supabase.from("scheduler_logs").insert({
      user_id: pendingAccount.user_id,
      event_type: "connected",
      message: `Pinterest account "${username}" connected successfully`,
      metadata: {
        is_mock: false,
        account_id: pendingAccount.id,
        pinterest_user_id: pinterestUserId,
        api_base: apiBase,
      },
    });

    return redirect(frontendUrl, true);
  } catch (error) {
    console.error("Pinterest OAuth callback error:", error);
    return redirect(frontendUrl, false, "unexpected_error");
  }
});
