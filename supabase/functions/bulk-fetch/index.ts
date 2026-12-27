import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const USER_AGENT = "PinGenPro/1.0 (compatible; bulk-fetcher)";
const TIMEOUT_MS = 8000;
const MAX_BATCH = 50;
const MAX_CONTENT_LENGTH = 2 * 1024 * 1024;
const CONCURRENCY = 5;

interface ArticleData {
  title: string;
  description: string;
  image: string;
  author: string;
  publishDate: string;
  siteName: string;
  siteUrl: string;
  url: string;
}

interface BulkResult {
  url: string;
  success: boolean;
  data?: ArticleData;
  error?: string;
}

function getMetaContent(html: string, nameOrProperty: string): string {
  const patterns = [
    new RegExp(`<meta[^>]+property=["']${nameOrProperty}["'][^>]+content=["']([^"']+)["']`, "i"),
    new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+property=["']${nameOrProperty}["']`, "i"),
    new RegExp(`<meta[^>]+name=["']${nameOrProperty}["'][^>]+content=["']([^"']+)["']`, "i"),
    new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+name=["']${nameOrProperty}["']`, "i"),
  ];
  for (const p of patterns) {
    const m = html.match(p);
    if (m) return m[1].trim();
  }
  return "";
}

function getTagContent(html: string, tag: string): string {
  const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i");
  const match = html.match(regex);
  return match ? match[1].trim() : "";
}

function extractJsonLd(html: string): Partial<ArticleData> {
  const regex = /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = regex.exec(html)) !== null) {
    try {
      const data = JSON.parse(m[1]);
      const items = Array.isArray(data) ? data : [data];
      for (const item of items) {
        if (["Article", "BlogPosting", "NewsArticle"].includes(item["@type"])) {
          return {
            title: item.headline || item.name || "",
            description: item.description || "",
            image: typeof item.image === "string" ? item.image : item.image?.url || "",
            author: typeof item.author === "string" ? item.author : item.author?.name || "",
            publishDate: item.datePublished || "",
            siteName: item.publisher?.name || "",
          };
        }
      }
    } catch { /* skip */ }
  }
  return {};
}

async function fetchArticle(url: string): Promise<ArticleData> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const resp = await fetch(url, {
      headers: { "User-Agent": USER_AGENT },
      signal: controller.signal,
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    let html = await resp.text();
    if (html.length > MAX_CONTENT_LENGTH) html = html.slice(0, MAX_CONTENT_LENGTH);

    const parsedUrl = new URL(url);
    const hostname = parsedUrl.hostname.replace("www.", "");
    const jsonLd = extractJsonLd(html);

    return {
      title: jsonLd.title || getMetaContent(html, "og:title") || getMetaContent(html, "twitter:title") || getTagContent(html, "title") || "Untitled",
      description: jsonLd.description || getMetaContent(html, "og:description") || getMetaContent(html, "description") || "",
      image: jsonLd.image || getMetaContent(html, "og:image") || getMetaContent(html, "twitter:image") || "",
      author: jsonLd.author || getMetaContent(html, "author") || "",
      publishDate: jsonLd.publishDate || getMetaContent(html, "article:published_time") || "",
      siteName: jsonLd.siteName || getMetaContent(html, "og:site_name") || hostname,
      siteUrl: hostname,
      url,
    };
  } finally {
    clearTimeout(timer);
  }
}

// Process URLs with concurrency limit
async function processBatch(urls: string[]): Promise<BulkResult[]> {
  const results: BulkResult[] = [];
  const queue = [...urls];

  async function worker() {
    while (queue.length > 0) {
      const url = queue.shift()!;
      try {
        let validUrl = url.trim();
        if (!validUrl.startsWith("http")) validUrl = "https://" + validUrl;
        new URL(validUrl);
        const data = await fetchArticle(validUrl);
        results.push({ url: validUrl, success: true, data });
      } catch (err) {
        results.push({
          url,
          success: false,
          error: err instanceof Error ? err.message : "Failed to fetch",
        });
      }
    }
  }

  const workers = Array.from({ length: Math.min(CONCURRENCY, urls.length) }, () => worker());
  await Promise.all(workers);
  return results;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const { urls } = body;

    if (!Array.isArray(urls) || urls.length === 0) {
      return new Response(JSON.stringify({ error: "urls array is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (urls.length > MAX_BATCH) {
      return new Response(
        JSON.stringify({ error: `Maximum ${MAX_BATCH} URLs per request` }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const results = await processBatch(urls);
    const successful = results.filter((r) => r.success).length;

    return new Response(
      JSON.stringify({
        total: urls.length,
        successful,
        failed: urls.length - successful,
        results,
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("bulk-fetch error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Internal error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
