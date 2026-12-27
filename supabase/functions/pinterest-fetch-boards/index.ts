import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

// Get API base URL - for Trial apps, ALL operations use sandbox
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
  if (!account.refresh_token) return null;

  const clientId = Deno.env.get("PINTEREST_CLIENT_ID") || "";
  const clientSecret = Deno.env.get("PINTEREST_CLIENT_SECRET") || "";
  if (!clientId || !clientSecret) return null;

  try {
    // Use the same API base for token refresh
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

    if (!tokenResponse.ok) return null;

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

    return tokenData.access_token;
  } catch {
    return null;
  }
}

function isTokenExpiredOrExpiring(tokenExpiresAt: string | null): boolean {
  if (!tokenExpiresAt) return true;
  const expiresAt = new Date(tokenExpiresAt).getTime();
  return expiresAt - Date.now() < 5 * 60 * 1000;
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

    const serviceSupabase = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    // Check for action in body
    let action = null;
    let boardName = null;
    let boardDescription = null;
    let boardPrivacy = "PUBLIC";

    try {
      const body = await req.json();
      action = body?.action;
      boardName = body?.board_name;
      boardDescription = body?.board_description;
      boardPrivacy = body?.board_privacy || "PUBLIC";
    } catch {
      // No body - fine for fetching boards
    }

    // Get user's active Pinterest account using SERVICE ROLE
    const { data: account, error: accountError } = await serviceSupabase
      .from("pinterest_accounts")
      .select("*")
      .eq("user_id", user.id)
      .eq("is_active", true)
      .single();

    if (accountError || !account) {
      return new Response(
        JSON.stringify({ error: "No connected Pinterest account", boards: [] }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Get API base URL - for Trial apps, ALL operations use sandbox
    const apiBase = await getApiBase(serviceSupabase);

    // Get a valid access token (refresh if needed)
    let accessToken = account.access_token;
    if (!account.is_mock && accessToken && isTokenExpiredOrExpiring(account.token_expires_at)) {
      const newToken = await refreshAccessToken(serviceSupabase, account, apiBase);
      if (newToken) accessToken = newToken;
    }

    // Handle create board action
    if (action === "create_board") {
      if (!boardName) {
        return new Response(
          JSON.stringify({ error: "Board name is required" }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      if (account.is_mock) {
        const mockBoardId = `mock_board_${Date.now()}`;
        const { data: newBoard, error: insertError } = await serviceSupabase
          .from("pinterest_boards")
          .insert({
            pinterest_account_id: account.id,
            board_id: mockBoardId,
            name: boardName,
            privacy: boardPrivacy.toLowerCase(),
            pin_count: 0,
            thumbnail_url: "",
          })
          .select()
          .single();

        if (insertError) throw insertError;

        return new Response(
          JSON.stringify({ success: true, board: newBoard, is_mock: true }),
          { headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      if (!accessToken) {
        return new Response(
          JSON.stringify({ error: "Pinterest access token missing" }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      // Create board uses the same API base
      const createResponse = await fetch(`${apiBase}/v5/boards`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: boardName,
          description: boardDescription || "",
          privacy: boardPrivacy,
        }),
      });

      if (!createResponse.ok) {
        const errorData = await createResponse.json();
        console.error("Pinterest create board error:", JSON.stringify(errorData));
        throw new Error(errorData.message || errorData.detail || `Failed to create board (${createResponse.status})`);
      }

      const createdBoard = await createResponse.json();

      const { data: newBoard } = await serviceSupabase
        .from("pinterest_boards")
        .insert({
          pinterest_account_id: account.id,
          board_id: String(createdBoard.id),
          name: createdBoard.name,
          privacy: createdBoard.privacy || "public",
          pin_count: 0,
          thumbnail_url: createdBoard.media?.image_cover_url || "",
        })
        .select()
        .single();

      return new Response(
        JSON.stringify({ success: true, board: newBoard, is_mock: false }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Default: Fetch boards from DB first
    const { data: boards, error: boardsError } = await serviceSupabase
      .from("pinterest_boards")
      .select("*")
      .eq("pinterest_account_id", account.id)
      .order("name");

    if (boardsError) throw boardsError;

    // If real mode with valid token, fetch fresh boards from Pinterest API
    if (!account.is_mock && accessToken) {
      try {
        console.log("Fetching boards from API:", apiBase);
        const response = await fetch(`${apiBase}/v5/boards`, {
          headers: { Authorization: `Bearer ${accessToken}` },
        });

        if (response.ok) {
          const pinterestBoards = await response.json();

          for (const board of pinterestBoards.items || []) {
            await serviceSupabase
              .from("pinterest_boards")
              .upsert({
                pinterest_account_id: account.id,
                board_id: String(board.id),
                name: board.name,
                privacy: board.privacy,
                pin_count: board.pin_count || 0,
                thumbnail_url: board.media?.image_cover_url || "",
                last_synced: new Date().toISOString(),
              }, { onConflict: "pinterest_account_id,board_id" });
          }

          const { data: updatedBoards } = await serviceSupabase
            .from("pinterest_boards")
            .select("*")
            .eq("pinterest_account_id", account.id)
            .order("name");

          return new Response(
            JSON.stringify({ boards: updatedBoards || [], is_mock: false, synced: true }),
            { headers: { ...corsHeaders, "Content-Type": "application/json" } }
          );
        } else if (response.status === 401) {
          // Try refresh and retry once
          const newToken = await refreshAccessToken(serviceSupabase, account, apiBase);
          if (newToken) {
            const retryResponse = await fetch(`${apiBase}/v5/boards`, {
              headers: { Authorization: `Bearer ${newToken}` },
            });
            if (retryResponse.ok) {
              const retryBoards = await retryResponse.json();
              for (const board of retryBoards.items || []) {
                await serviceSupabase
                  .from("pinterest_boards")
                  .upsert({
                    pinterest_account_id: account.id,
                    board_id: String(board.id),
                    name: board.name,
                    privacy: board.privacy,
                    pin_count: board.pin_count || 0,
                    thumbnail_url: board.media?.image_cover_url || "",
                    last_synced: new Date().toISOString(),
                  }, { onConflict: "pinterest_account_id,board_id" });
              }
              const { data: retryUpdated } = await serviceSupabase
                .from("pinterest_boards")
                .select("*")
                .eq("pinterest_account_id", account.id)
                .order("name");
              return new Response(
                JSON.stringify({ boards: retryUpdated || [], is_mock: false, synced: true }),
                { headers: { ...corsHeaders, "Content-Type": "application/json" } }
              );
            }
          }
          console.warn("Board fetch failed after refresh, returning cached boards");
        } else {
          console.warn("Board fetch failed:", response.status);
        }
      } catch (apiError) {
        console.error("Pinterest API error:", apiError);
      }
    }

    return new Response(
      JSON.stringify({ boards: boards || [], is_mock: account.is_mock, synced: false }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Fetch boards error:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
