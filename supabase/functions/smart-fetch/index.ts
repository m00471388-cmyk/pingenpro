import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const USER_AGENT = "PinGenPro/1.0 (compatible; article-fetcher)";
const TIMEOUT_MS = 8000;
const MAX_CONTENT_LENGTH = 2 * 1024 * 1024; // 2MB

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

interface RssItem {
  title: string;
  link: string;
  pubDate: string;
  description: string;
  image: string;
}

interface FetchResult {
  type: "article" | "rss" | "sitemap";
  data: ArticleData | ArticleData[] | RssItem[] | string[];
}

// ─── Smart auto-detect ───
function detectType(input: string): "article" | "rss" | "sitemap" {
  const lower = input.toLowerCase();
  if (lower.endsWith(".xml") || lower.includes("sitemap")) return "sitemap";
  if (lower.includes("/rss") || lower.includes("/feed") || lower.includes("atom.xml")) return "rss";
  return "article";
}

// ─── Fetch with timeout ───
async function fetchWithTimeout(url: string): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const resp = await fetch(url, {
      headers: { "User-Agent": USER_AGENT },
      signal: controller.signal,
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const text = await resp.text();
    if (text.length > MAX_CONTENT_LENGTH) {
      return text.slice(0, MAX_CONTENT_LENGTH);
    }
    return text;
  } finally {
    clearTimeout(timer);
  }
}

// ─── URL validation ───
function validateUrl(input: string): string {
  let url = input.trim();
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    url = "https://" + url;
  }
  new URL(url); // throws if invalid
  return url;
}

// ─── Tiny XML helpers (no deps) ───
function getTagContent(html: string, tag: string): string {
  const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "i");
  const match = html.match(regex);
  return match ? match[1].trim() : "";
}

function getMetaContent(html: string, nameOrProperty: string): string {
  // Try property first, then name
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

function getAllTags(xml: string, tag: string): string[] {
  const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, "gi");
  const results: string[] = [];
  let m;
  while ((m = regex.exec(xml)) !== null) {
    results.push(m[1].trim());
  }
  return results;
}

// ─── JSON-LD extraction ───
function extractJsonLd(html: string): Partial<ArticleData> {
  const regex = /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = regex.exec(html)) !== null) {
    try {
      const data = JSON.parse(m[1]);
      const items = Array.isArray(data) ? data : [data];
      for (const item of items) {
        if (item["@type"] === "Article" || item["@type"] === "BlogPosting" || item["@type"] === "NewsArticle") {
          return {
            title: item.headline || item.name || "",
            description: item.description || "",
            image: typeof item.image === "string" ? item.image : item.image?.url || item.image?.[0]?.url || "",
            author: typeof item.author === "string" ? item.author : item.author?.name || "",
            publishDate: item.datePublished || "",
            siteName: item.publisher?.name || "",
          };
        }
      }
    } catch {
      // skip invalid JSON
    }
  }
  return {};
}

// ─── Article extraction ───
function extractArticle(html: string, url: string): ArticleData {
  const parsedUrl = new URL(url);
  const hostname = parsedUrl.hostname.replace("www.", "");

  // 1. JSON-LD
  const jsonLd = extractJsonLd(html);

  // 2. Open Graph
  const ogTitle = getMetaContent(html, "og:title");
  const ogDesc = getMetaContent(html, "og:description");
  const ogImage = getMetaContent(html, "og:image");
  const ogSiteName = getMetaContent(html, "og:site_name");

  // 3. Twitter meta
  const twTitle = getMetaContent(html, "twitter:title");
  const twDesc = getMetaContent(html, "twitter:description");
  const twImage = getMetaContent(html, "twitter:image");

  // 4. HTML fallback
  const htmlTitle = getTagContent(html, "title");
  const metaDesc = getMetaContent(html, "description");

  return {
    title: jsonLd.title || ogTitle || twTitle || htmlTitle || "Untitled",
    description: jsonLd.description || ogDesc || twDesc || metaDesc || "",
    image: jsonLd.image || ogImage || twImage || "",
    author: jsonLd.author || getMetaContent(html, "author") || "",
    publishDate: jsonLd.publishDate || getMetaContent(html, "article:published_time") || "",
    siteName: jsonLd.siteName || ogSiteName || hostname,
    siteUrl: hostname,
    url,
  };
}

// ─── RSS extraction ───
function extractRss(xml: string): RssItem[] {
  const items: RssItem[] = [];

  // Try RSS 2.0 items
  let rssItems = getAllTags(xml, "item");
  if (rssItems.length === 0) {
    // Try Atom entries
    rssItems = getAllTags(xml, "entry");
  }

  for (const item of rssItems.slice(0, 50)) {
    const title = getTagContent(item, "title").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1");
    const link = getTagContent(item, "link") || "";
    const pubDate = getTagContent(item, "pubDate") || getTagContent(item, "published") || "";
    const description = (getTagContent(item, "description") || getTagContent(item, "summary") || "")
      .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
      .replace(/<[^>]+>/g, "")
      .slice(0, 300);

    // Try enclosure for image
    const enclosureMatch = item.match(/<enclosure[^>]+url=["']([^"']+)["']/i);
    const mediaMatch = item.match(/<media:content[^>]+url=["']([^"']+)["']/i);
    const imgMatch = item.match(/<img[^>]+src=["']([^"']+)["']/i);
    const image = enclosureMatch?.[1] || mediaMatch?.[1] || imgMatch?.[1] || "";

    items.push({ title, link, pubDate, description, image });
  }

  return items;
}

// ─── Sitemap extraction (with recursion safety) ───
async function extractSitemap(xml: string, depth = 0, maxUrls = 50): Promise<string[]> {
  if (depth > 3) return []; // recursion safety

  const urls: string[] = [];

  // Check if sitemapindex
  if (xml.includes("<sitemapindex")) {
    const childSitemaps = getAllTags(xml, "loc").slice(0, 5);
    for (const sitemapUrl of childSitemaps) {
      if (urls.length >= maxUrls) break;
      // Prefer post-sitemap for WordPress
      const lower = sitemapUrl.toLowerCase();
      if (lower.includes("category") || lower.includes("tag") || lower.includes("page-sitemap")) continue;
      try {
        const childXml = await fetchWithTimeout(sitemapUrl);
        const childUrls = await extractSitemap(childXml, depth + 1, maxUrls - urls.length);
        urls.push(...childUrls);
      } catch {
        // skip failed child sitemaps
      }
    }
  } else {
    // Regular urlset
    const locs = getAllTags(xml, "loc");
    urls.push(...locs.slice(0, maxUrls));
  }

  return urls.slice(0, maxUrls);
}

// ─── Main handler ───
serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const { url: rawUrl, type: forceType } = body;

    if (!rawUrl) {
      return new Response(JSON.stringify({ error: "URL is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const url = validateUrl(rawUrl);
    const type = forceType || detectType(url);
    const html = await fetchWithTimeout(url);

    let result: FetchResult;

    if (type === "rss") {
      const items = extractRss(html);
      result = { type: "rss", data: items };
    } else if (type === "sitemap") {
      const urls = await extractSitemap(html);
      result = { type: "sitemap", data: urls };
    } else {
      const article = extractArticle(html, url);
      result = { type: "article", data: article };
    }

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("smart-fetch error:", error);
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : "Failed to fetch URL",
        details: "The URL could not be fetched. Please check the URL and try again.",
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
