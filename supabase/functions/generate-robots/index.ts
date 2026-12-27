import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "npm:@supabase/supabase-js@2.57.2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Content-Type": "text/plain",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_ANON_KEY") ?? ""
    );

    // Get base URL from request or site settings
    const url = new URL(req.url);
    let baseUrl = url.searchParams.get("baseUrl");

    // Fetch site settings for robots configuration and site URL
    const { data: settings } = await supabaseClient
      .from("site_settings")
      .select("key, value")
      .in("key", ["robots_config", "seo_global"]);

    const settingsMap: Record<string, unknown> = {};
    settings?.forEach((s) => {
      settingsMap[s.key] = s.value;
    });

    // Get site URL if not provided
    if (!baseUrl) {
      const seoGlobal = settingsMap.seo_global as { site_url?: string } | undefined;
      baseUrl = seoGlobal?.site_url || "https://pingen.pro";
    }

    // Default robots.txt content
    const defaultConfig = {
      allow_all: true,
      disallow_paths: ["/admin", "/profile", "/generate", "/payment-success", "/payment-canceled"],
      allow_paths: ["/"],
      crawl_delay: 1,
    };

    const config = (settingsMap.robots_config as typeof defaultConfig) || defaultConfig;

    // Build robots.txt content
    let robotsTxt = "# Robots.txt for PinGen\n";
    robotsTxt += "# Generated dynamically\n\n";
    robotsTxt += "User-agent: *\n";

    if (config.allow_all !== false) {
      // Allow paths
      for (const path of (config.allow_paths || ["/"])) {
        robotsTxt += `Allow: ${path}\n`;
      }
    }

    // Disallow paths
    for (const path of (config.disallow_paths || [])) {
      robotsTxt += `Disallow: ${path}\n`;
    }

    // Crawl delay
    if (config.crawl_delay) {
      robotsTxt += `Crawl-delay: ${config.crawl_delay}\n`;
    }

    robotsTxt += "\n";

    // Add sitemap reference
    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
    robotsTxt += `Sitemap: ${supabaseUrl}/functions/v1/generate-sitemap?baseUrl=${encodeURIComponent(baseUrl)}\n`;

    return new Response(robotsTxt, {
      headers: corsHeaders,
      status: 200,
    });
  } catch (error) {
    console.error("Error generating robots.txt:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      }
    );
  }
});
