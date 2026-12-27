import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "npm:@supabase/supabase-js@2.57.2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Content-Type": "application/xml",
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

    // Get base URL from request or from site settings
    const url = new URL(req.url);
    let baseUrl = url.searchParams.get("baseUrl");

    // If no baseUrl provided, try to get from site_settings
    if (!baseUrl) {
      const { data: seoGlobal } = await supabaseClient
        .from("site_settings")
        .select("value")
        .eq("key", "seo_global")
        .maybeSingle();
      
      baseUrl = (seoGlobal?.value as { site_url?: string })?.site_url || "https://pingen.pro";
    }

    // Static pages with SEO priorities
    const staticPages = [
      // Core Pages
      { path: "/", priority: "1.0", changefreq: "daily" },
      { path: "/pinterest-pin-generator", priority: "1.0", changefreq: "weekly" },
      { path: "/pinterest-pin-scheduler", priority: "0.9", changefreq: "weekly" },
      { path: "/bulk-pinterest-pins", priority: "0.8", changefreq: "weekly" },
      
      // Content Fetch Pages
      { path: "/rss-to-pinterest", priority: "0.9", changefreq: "weekly" },
      { path: "/url-to-pinterest", priority: "0.9", changefreq: "weekly" },
      { path: "/blog-to-pinterest", priority: "0.8", changefreq: "weekly" },
      
      // Free Tool Pages
      { path: "/pinterest-title-generator", priority: "0.8", changefreq: "monthly" },
      { path: "/pinterest-description-generator", priority: "0.8", changefreq: "monthly" },
      { path: "/pinterest-hashtag-generator", priority: "0.8", changefreq: "monthly" },
      { path: "/pinterest-image-size-checker", priority: "0.7", changefreq: "monthly" },
      { path: "/pinterest-character-counter", priority: "0.7", changefreq: "monthly" },
      
      // Template Category Pages
      { path: "/pinterest-blog-pin-templates", priority: "0.8", changefreq: "weekly" },
      { path: "/pinterest-affiliate-pin-templates", priority: "0.8", changefreq: "weekly" },
      { path: "/pinterest-quote-pin-templates", priority: "0.7", changefreq: "weekly" },
      { path: "/pinterest-recipe-pin-templates", priority: "0.7", changefreq: "weekly" },
      { path: "/pinterest-how-to-pin-templates", priority: "0.7", changefreq: "weekly" },
      { path: "/pinterest-listicle-pin-templates", priority: "0.7", changefreq: "weekly" },
      { path: "/pinterest-review-pin-templates", priority: "0.7", changefreq: "weekly" },
      { path: "/pinterest-tutorial-pin-templates", priority: "0.7", changefreq: "weekly" },
      { path: "/pinterest-freebie-pin-templates", priority: "0.7", changefreq: "weekly" },
      { path: "/pinterest-comparison-pin-templates", priority: "0.7", changefreq: "weekly" },
      
      // Existing Core Pages
      { path: "/features", priority: "0.8", changefreq: "weekly" },
      { path: "/pricing", priority: "0.8", changefreq: "weekly" },
      { path: "/templates", priority: "0.8", changefreq: "weekly" },
      { path: "/blog", priority: "0.9", changefreq: "daily" },
      { path: "/about", priority: "0.6", changefreq: "monthly" },
      { path: "/contact", priority: "0.6", changefreq: "monthly" },
      { path: "/privacy", priority: "0.3", changefreq: "yearly" },
      { path: "/terms", priority: "0.3", changefreq: "yearly" },
      { path: "/cookie-policy", priority: "0.3", changefreq: "yearly" },
      { path: "/refund-policy", priority: "0.3", changefreq: "yearly" },
      { path: "/api-docs", priority: "0.6", changefreq: "monthly" },
    ];

    // Fetch published blog posts
    const { data: blogPosts } = await supabaseClient
      .from("blog_posts")
      .select("slug, updated_at, published_at")
      .eq("is_published", true);

    // Fetch SEO settings to check for noindex pages
    const { data: seoSettings } = await supabaseClient
      .from("seo_settings")
      .select("page_path, no_index");

    const noIndexPaths = new Set(
      seoSettings?.filter((s) => s.no_index).map((s) => s.page_path) || []
    );

    // Build sitemap XML
    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
    xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

    // Add static pages (excluding noindex pages)
    for (const page of staticPages) {
      if (!noIndexPaths.has(page.path)) {
        xml += "  <url>\n";
        xml += `    <loc>${baseUrl}${page.path}</loc>\n`;
        xml += `    <priority>${page.priority}</priority>\n`;
        xml += `    <changefreq>${page.changefreq}</changefreq>\n`;
        xml += "  </url>\n";
      }
    }

    // Add blog posts
    if (blogPosts) {
      for (const post of blogPosts) {
        const blogPath = `/blog/${post.slug}`;
        if (!noIndexPaths.has(blogPath)) {
          xml += "  <url>\n";
          xml += `    <loc>${baseUrl}${blogPath}</loc>\n`;
          xml += `    <lastmod>${new Date(post.updated_at || post.published_at).toISOString().split("T")[0]}</lastmod>\n`;
          xml += "    <priority>0.7</priority>\n";
          xml += "    <changefreq>weekly</changefreq>\n";
          xml += "  </url>\n";
        }
      }
    }

    xml += "</urlset>";

    return new Response(xml, {
      headers: corsHeaders,
      status: 200,
    });
  } catch (error) {
    console.error("Error generating sitemap:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      }
    );
  }
});
