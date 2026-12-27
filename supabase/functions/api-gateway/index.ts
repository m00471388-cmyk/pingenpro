import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "x-api-key, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

async function logRequest(
  supabase: ReturnType<typeof createClient>,
  log: {
    api_key_id?: string;
    user_id?: string;
    endpoint: string;
    method: string;
    status_code: number;
    error_message?: string;
    response_time_ms: number;
    credits_used: number;
  }
) {
  try {
    await supabase.from("api_request_logs").insert(log);
  } catch (e) {
    console.error("Failed to log API request:", e);
  }
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const startTime = Date.now();
  const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const supabase = createClient(supabaseUrl, serviceKey);

  // Extract route early for logging
  const url = new URL(req.url);
  const path = url.pathname.replace(/\/$/, "");
  let route = path;
  const fnPrefix = "/api-gateway";
  if (route.startsWith(fnPrefix)) {
    route = route.substring(fnPrefix.length);
  }

  try {
    // --- API Key Authentication ---
    const apiKey = req.headers.get("x-api-key") || req.headers.get("X-API-Key");
    if (!apiKey) {
      const res = jsonResponse({ error: "Missing X-API-Key header" }, 401);
      await logRequest(supabase, {
        endpoint: route, method: req.method, status_code: 401,
        error_message: "Missing X-API-Key header", response_time_ms: Date.now() - startTime, credits_used: 0,
      });
      return res;
    }

    const { data: keyRow, error: keyError } = await supabase
      .from("api_keys")
      .select("*")
      .eq("api_key", apiKey)
      .eq("is_active", true)
      .maybeSingle();

    if (keyError || !keyRow) {
      const res = jsonResponse({ error: "Invalid or inactive API key" }, 401);
      await logRequest(supabase, {
        endpoint: route, method: req.method, status_code: 401,
        error_message: "Invalid or inactive API key", response_time_ms: Date.now() - startTime, credits_used: 0,
      });
      return res;
    }

    // --- Check business plan ---
    const { data: isBusiness } = await supabase.rpc("is_business_user", { _user_id: keyRow.user_id });
    if (!isBusiness) {
      const res = jsonResponse({ error: "API access requires a Business plan" }, 403);
      await logRequest(supabase, {
        api_key_id: keyRow.id, user_id: keyRow.user_id,
        endpoint: route, method: req.method, status_code: 403,
        error_message: "API access requires a Business plan", response_time_ms: Date.now() - startTime, credits_used: 0,
      });
      return res;
    }

    // --- Daily usage reset ---
    const today = new Date().toISOString().split("T")[0];
    if (keyRow.last_reset_date !== today) {
      await supabase
        .from("api_keys")
        .update({ usage_count: 0, last_reset_date: today })
        .eq("id", keyRow.id);
      keyRow.usage_count = 0;
    }

    // --- Rate limit check ---
    if (keyRow.usage_count >= keyRow.daily_limit) {
      const res = jsonResponse({
        error: "Daily rate limit exceeded",
        daily_limit: keyRow.daily_limit,
        reset: "midnight UTC",
      }, 429);
      await logRequest(supabase, {
        api_key_id: keyRow.id, user_id: keyRow.user_id,
        endpoint: route, method: req.method, status_code: 429,
        error_message: "Daily rate limit exceeded", response_time_ms: Date.now() - startTime, credits_used: 0,
      });
      return res;
    }

    // ---- GET /v1/usage ----
    if (req.method === "GET" && route === "/v1/usage") {
      const { data: credits } = await supabase
        .from("user_credits")
        .select("credits_remaining")
        .eq("user_id", keyRow.user_id)
        .maybeSingle();

      const res = jsonResponse({
        daily_limit: keyRow.daily_limit,
        used_today: keyRow.usage_count,
        remaining_today: keyRow.daily_limit - keyRow.usage_count,
        credits_remaining: credits?.credits_remaining ?? 0,
      });
      await logRequest(supabase, {
        api_key_id: keyRow.id, user_id: keyRow.user_id,
        endpoint: route, method: req.method, status_code: 200,
        response_time_ms: Date.now() - startTime, credits_used: 0,
      });
      return res;
    }

    // ---- GET /v1/templates ----
    if (req.method === "GET" && route === "/v1/templates") {
      const templates = [
        { id: "blog", name: "Blog Post", category: "blog" },
        { id: "recipe", name: "Recipe Card", category: "food" },
        { id: "howto", name: "How-To / Tutorial", category: "howto" },
        { id: "listicle", name: "Listicle / Tips", category: "tips" },
        { id: "quote", name: "Quote", category: "quote" },
        { id: "product", name: "Product / Review", category: "product" },
        { id: "affiliate", name: "Affiliate", category: "affiliate" },
        { id: "comparison", name: "Comparison", category: "comparison" },
        { id: "infographic", name: "Infographic", category: "infographic" },
        { id: "seasonal", name: "Seasonal / Holiday", category: "seasonal" },
        { id: "checklist", name: "Checklist", category: "checklist" },
        { id: "freebie", name: "Freebie / Lead Magnet", category: "freebie" },
      ];

      const res = jsonResponse({ templates, total: 360 });
      await logRequest(supabase, {
        api_key_id: keyRow.id, user_id: keyRow.user_id,
        endpoint: route, method: req.method, status_code: 200,
        response_time_ms: Date.now() - startTime, credits_used: 0,
      });
      return res;
    }

    // ---- POST /v1/pins/generate ----
    if (req.method === "POST" && route === "/v1/pins/generate") {
      let body: Record<string, unknown>;
      try {
        body = await req.json();
      } catch {
        const res = jsonResponse({ error: "Invalid JSON body" }, 400);
        await logRequest(supabase, {
          api_key_id: keyRow.id, user_id: keyRow.user_id,
          endpoint: route, method: req.method, status_code: 400,
          error_message: "Invalid JSON body", response_time_ms: Date.now() - startTime, credits_used: 0,
        });
        return res;
      }

      const title = body.title as string;
      if (!title) {
        const res = jsonResponse({ error: "Missing required field: title" }, 400);
        await logRequest(supabase, {
          api_key_id: keyRow.id, user_id: keyRow.user_id,
          endpoint: route, method: req.method, status_code: 400,
          error_message: "Missing required field: title", response_time_ms: Date.now() - startTime, credits_used: 0,
        });
        return res;
      }

      // Deduct 1 credit
      const { data: deducted } = await supabase.rpc("deduct_credits", {
        p_user_id: keyRow.user_id,
        p_amount: 1,
      });

      if (!deducted) {
        const res = jsonResponse({ error: "Insufficient credits" }, 403);
        await logRequest(supabase, {
          api_key_id: keyRow.id, user_id: keyRow.user_id,
          endpoint: route, method: req.method, status_code: 403,
          error_message: "Insufficient credits", response_time_ms: Date.now() - startTime, credits_used: 0,
        });
        return res;
      }

      // Call the AI generation
      const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
      if (!LOVABLE_API_KEY) {
        const res = jsonResponse({ error: "AI service not configured" }, 500);
        await logRequest(supabase, {
          api_key_id: keyRow.id, user_id: keyRow.user_id,
          endpoint: route, method: req.method, status_code: 500,
          error_message: "AI service not configured", response_time_ms: Date.now() - startTime, credits_used: 0,
        });
        return res;
      }

      const templateId = (body.template_id as string) || "1";
      const subtitle = (body.subtitle as string) || "";
      const style = body.style as Record<string, string> | undefined;

      const aiPrompt = `Generate Pinterest pin content for:
Title: ${title}
${subtitle ? `Subtitle: ${subtitle}` : ""}
Template: ${templateId}
${style ? `Style: ${JSON.stringify(style)}` : ""}

Return a JSON object with:
{"title": "optimized title (max 100 chars)", "description": "engaging description with 3-5 hashtags (max 500 chars)", "template_id": "${templateId}"}`;

      const aiResponse = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-2.5-flash",
          messages: [
            { role: "system", content: "You are a Pinterest SEO expert. Return only valid JSON." },
            { role: "user", content: aiPrompt },
          ],
        }),
      });

      if (!aiResponse.ok) {
        const status = aiResponse.status;
        await aiResponse.text();
        const res = jsonResponse({ error: `AI generation failed (${status})` }, 500);
        await logRequest(supabase, {
          api_key_id: keyRow.id, user_id: keyRow.user_id,
          endpoint: route, method: req.method, status_code: 500,
          error_message: `AI generation failed (${status})`, response_time_ms: Date.now() - startTime, credits_used: 1,
        });
        return res;
      }

      const aiData = await aiResponse.json();
      const rawContent = aiData.choices?.[0]?.message?.content || "";

      // Parse AI response
      let pinData: Record<string, unknown>;
      try {
        const cleaned = rawContent.replace(/```json\s*/gi, "").replace(/```\s*/gi, "").trim();
        pinData = JSON.parse(cleaned);
      } catch {
        pinData = { title, description: rawContent, template_id: templateId };
      }

      // Increment usage
      await supabase
        .from("api_keys")
        .update({ usage_count: keyRow.usage_count + 1 })
        .eq("id", keyRow.id);

      await logRequest(supabase, {
        api_key_id: keyRow.id, user_id: keyRow.user_id,
        endpoint: route, method: req.method, status_code: 200,
        response_time_ms: Date.now() - startTime, credits_used: 1,
      });

      return jsonResponse({
        success: true,
        pin: pinData,
        credits_used: 1,
      });
    }

    // ---- Unknown route ----
    const res = jsonResponse({
      error: "Not found",
      available_endpoints: [
        "POST /v1/pins/generate",
        "GET /v1/templates",
        "GET /v1/usage",
      ],
    }, 404);
    await logRequest(supabase, {
      api_key_id: keyRow.id, user_id: keyRow.user_id,
      endpoint: route, method: req.method, status_code: 404,
      error_message: "Not found", response_time_ms: Date.now() - startTime, credits_used: 0,
    });
    return res;

  } catch (error) {
    console.error("API Gateway error:", error);
    await logRequest(supabase, {
      endpoint: route, method: req.method, status_code: 500,
      error_message: String(error), response_time_ms: Date.now() - startTime, credits_used: 0,
    });
    return jsonResponse({ error: "Internal server error" }, 500);
  }
});
