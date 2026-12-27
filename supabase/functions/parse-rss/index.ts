import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

interface FeedItem {
  title: string;
  description: string;
  link: string;
  image?: string;
  pubDate?: string;
}

interface ParseResponse {
  success: boolean;
  feedTitle: string;
  items: FeedItem[];
  itemCount: number;
  source: "rss" | "sitemap" | "article" | "html";
  sourceUrl?: string;
  error?: string;
  enrichedCount?: number;
}

// Known RSS feeds for popular sites
const KNOWN_RSS_FEEDS: Record<string, string[]> = {
  "indiatoday.in": ["/rss/home", "/rss/topstory"],
  "timesofindia.indiatimes.com": ["/rssfeeds/-2128936835.cms"],
  "hindustantimes.com": ["/feeds/rss/india-news/rssfeed.xml"],
  "ndtv.com": ["/rss/latest"],
  "thehindu.com": ["/feeder/default.rss"],
  "techcrunch.com": ["/feed"],
  "theverge.com": ["/rss/index.xml"],
  "wired.com": ["/feed/rss"],
  "arstechnica.com": ["/feed"],
  "engadget.com": ["/rss.xml"],
  "bbc.com": ["/news/rss.xml"],
  "cnn.com": ["/rss/edition.rss"],
  "nytimes.com": ["/services/xml/rss/nyt/HomePage.xml"],
  "theguardian.com": ["/uk/rss"],
  "reuters.com": ["/rssFeed/worldNews"],
  "medium.com": ["/feed"],
  "dev.to": ["/feed"],
  "hashnode.com": ["/rss.xml"],
  "smashingmagazine.com": ["/feed"],
};

const ARTICLE_PATTERNS = [
  /\/story\//i, /\/article\//i, /\/post\//i, /\/blog\/.+\/.+/i,
  /\/news\/\d{4}/i, /\/\d{4}\/\d{2}\/\d{2}\//i, /\/-\d+$/i,
  /\/p\//i, /\/archives\//i,
];

// User agents — XML-first for RSS, then browser, then curl
const xmlRequestConfigs = [
  {
    name: "XML RSS Reader",
    userAgent: "Mozilla/5.0 (compatible; RSSReader/1.0)",
    extraHeaders: {
      "Accept": "application/rss+xml, application/atom+xml, application/xml, text/xml, */*",
      "Accept-Encoding": "identity",
    }
  },
  {
    name: "Feedfetcher-Google",
    userAgent: "Feedfetcher-Google; (+http://www.google.com/feedfetcher.html)",
    extraHeaders: {
      "Accept": "application/rss+xml, application/atom+xml, application/xml, text/xml, */*",
      "Accept-Encoding": "identity",
    }
  },
  {
    name: "curl",
    userAgent: "curl/8.4.0",
    extraHeaders: {
      "Accept": "*/*",
      "Accept-Encoding": "identity",
    }
  },
];

const browserRequestConfigs = [
  {
    name: "Chrome Browser",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36",
    extraHeaders: {
      "Accept-Encoding": "gzip, deflate, br",
      "Connection": "keep-alive",
      "Sec-Fetch-Dest": "document",
      "Sec-Fetch-Mode": "navigate",
      "Sec-Fetch-Site": "none",
    }
  },
  {
    name: "Feedly Bot",
    userAgent: "Feedly/1.0 (+http://www.feedly.com/fetcher.html; like FeedFetcher-Google)",
    extraHeaders: {}
  },
  {
    name: "NewsBlur RSS Reader",
    userAgent: "NewsBlur Feed Fetcher - 5 subscribers - https://newsblur.com",
    extraHeaders: {}
  },
  {
    name: "Inoreader Fetcher",
    userAgent: "Inoreader/1.0 (+https://www.inoreader.com)",
    extraHeaders: {}
  },
];

// Combined configs: XML-first, then browser, for best RSS/feed compatibility
const requestConfigs = [...xmlRequestConfigs, ...browserRequestConfigs];

function detectUrlType(url: string): "rss" | "sitemap" | "article" | "homepage" {
  const urlObj = new URL(url);
  const path = urlObj.pathname.toLowerCase();
  const full = url.toLowerCase();

  if (path.includes("sitemap") || full.includes("sitemap")) return "sitemap";
  if ((path.includes("/feed") || path.endsWith(".xml") || path.endsWith("/rss")) &&
      !path.includes("/story/") && !path.includes("/article/")) return "rss";
  for (const pattern of ARTICLE_PATTERNS) {
    if (pattern.test(path)) return "article";
  }
  if (path === "/" || path === "" || path.split("/").filter(Boolean).length <= 1) return "homepage";
  return "article";
}

async function fetchWithRetry(url: string): Promise<{ content: string; contentType: string }> {
  let lastError = "";
  const urlObj = new URL(url);
  const referer = `${urlObj.protocol}//${urlObj.hostname}/`;
  const isRssApp = urlObj.hostname.includes('rss.app');

  const configsToTry = isRssApp ? [
    {
      name: "RSS App Mobile",
      userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1",
      extraHeaders: {
        "Accept": "application/rss+xml, application/xml, text/xml, */*",
        "X-Requested-With": "XMLHttpRequest",
      }
    },
    {
      name: "RSS App Curl",
      userAgent: "curl/8.4.0",
      extraHeaders: { "Accept": "*/*", "Accept-Encoding": "identity" }
    },
    ...requestConfigs
  ] : requestConfigs;

  for (const config of configsToTry) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);

      const response = await fetch(url, {
        headers: {
          "User-Agent": config.userAgent,
          "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,application/rss+xml,application/atom+xml,*/*;q=0.8",
          "Accept-Language": "en-US,en;q=0.9",
          "Accept-Encoding": "identity",
          "Cache-Control": "no-cache",
          "Referer": referer,
          ...config.extraHeaders,
        },
        redirect: "follow",
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        const contentType = response.headers.get("content-type") || "";
        const content = await response.text();
        console.log(`Successfully fetched with ${config.name}`);
        return { content, contentType };
      }

      await response.text();
      lastError = `${response.status}`;
    } catch (e) {
      lastError = e instanceof Error ? e.message : "Network error";
    }
  }

  throw new Error(`Failed to fetch URL: ${lastError}`);
}

function cleanText(text: string): string {
  return text
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ")
    .replace(/<[^>]*>/g, "").trim();
}

function makeAbsoluteUrl(url: string, baseUrl: string): string {
  if (url.startsWith("http")) return url;
  const base = new URL(baseUrl);
  if (url.startsWith("/")) return `${base.protocol}//${base.hostname}${url}`;
  return new URL(url, baseUrl).href;
}

function extractMeta(html: string, property: string): string | undefined {
  const patterns = [
    new RegExp(`<meta[^>]+property=["']${property}["'][^>]+content=["']([^"']+)["']`, "i"),
    new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+property=["']${property}["']`, "i"),
    new RegExp(`<meta[^>]+name=["']${property}["'][^>]+content=["']([^"']+)["']`, "i"),
    new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+name=["']${property}["']`, "i"),
  ];
  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (match?.[1]) return cleanText(match[1]);
  }
  return undefined;
}

function isValidImageUrl(url: string): boolean {
  if (!url) return false;
  const lowerUrl = url.toLowerCase();
  const excludePatterns = [
    'icon', 'logo', 'avatar', 'placeholder', 'spacer', 'pixel',
    'blank', 'loading', 'spinner', 'button', 'arrow', 'bg-',
    'background', 'sprite', 'emoji', 'badge', '.svg', '.ico',
    'data:image/gif', 'data:image/png;base64,ivborw0kggoaa',
    '1x1', '1px', 'transparent', 'tracking'
  ];
  for (const pattern of excludePatterns) {
    if (lowerUrl.includes(pattern)) return false;
  }
  const validPatterns = [
    '.jpg', '.jpeg', '.png', '.webp', '.gif',
    'image/', 'images/', 'media/', 'uploads/', 'wp-content/uploads',
    'cloudinary', 'imgix', 'unsplash', 'cloudfront', 'amazonaws',
    'cdn', 'res.cloudinary'
  ];
  for (const pattern of validPatterns) {
    if (lowerUrl.includes(pattern)) return true;
  }
  if (url.startsWith('http') && (url.includes('?') || url.match(/\d{3,}/))) return true;
  return false;
}

function extractFirstImage(html: string, baseUrl?: string): string | undefined {
  const jsonLdMatch = html.match(/"image"\s*:\s*"([^"]+)"/i) ||
                      html.match(/"image"\s*:\s*\[?\s*"([^"]+)"/i);
  if (jsonLdMatch?.[1] && isValidImageUrl(jsonLdMatch[1])) {
    return baseUrl ? makeAbsoluteUrl(jsonLdMatch[1], baseUrl) : jsonLdMatch[1];
  }
  const imgPattern = /<img[^>]+src=["']([^"']+)["'][^>]*>/gi;
  let match;
  while ((match = imgPattern.exec(html)) !== null) {
    if (isValidImageUrl(match[1])) {
      return baseUrl ? makeAbsoluteUrl(match[1], baseUrl) : match[1];
    }
  }
  return undefined;
}

function extractImageFromHTML(html: string, baseUrl?: string): string | undefined {
  const imgPattern = /<img[^>]+src=["']([^"']+)["'][^>]*>/gi;
  let match;
  while ((match = imgPattern.exec(html)) !== null) {
    if (isValidImageUrl(match[1])) {
      return baseUrl ? makeAbsoluteUrl(match[1], baseUrl) : match[1];
    }
  }
  const srcsetMatch = html.match(/<img[^>]+srcset=["']([^"']+)["']/i);
  if (srcsetMatch?.[1]) {
    const lastSrc = srcsetMatch[1].split(',').pop()?.trim().split(' ')[0];
    if (lastSrc && isValidImageUrl(lastSrc)) {
      return baseUrl ? makeAbsoluteUrl(lastSrc, baseUrl) : lastSrc;
    }
  }
  return undefined;
}

// ===== Batch OG enrichment =====
interface OGResult {
  url: string;
  title: string;
  description: string;
  image?: string;
  pubDate?: string;
}

async function fetchOGForUrl(articleUrl: string, timeoutMs = 6000): Promise<OGResult | null> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const response = await fetch(articleUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; PinCreator/1.0)",
        "Accept": "text/html",
        "Accept-Encoding": "identity",
      },
      signal: controller.signal,
      redirect: "follow",
    });
    clearTimeout(timer);
    if (!response.ok) { await response.text(); return null; }
    const html = await response.text();

    const title = extractMeta(html, "og:title") ||
                  extractMeta(html, "twitter:title") ||
                  html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1]?.trim() || "";
    const image = extractMeta(html, "og:image") || extractMeta(html, "twitter:image");
    const description = extractMeta(html, "og:description") || extractMeta(html, "description") || "";
    const pubDate = extractMeta(html, "article:published_time") ||
                    html.match(/"datePublished"\s*:\s*"([^"]+)"/i)?.[1];

    return {
      url: articleUrl,
      title: cleanText(title),
      description: cleanText(description).substring(0, 300),
      image: image ? makeAbsoluteUrl(image, articleUrl) : undefined,
      pubDate,
    };
  } catch {
    return null;
  }
}

async function enrichUrlsWithOG(urls: string[], concurrency = 5, timeoutMs = 6000): Promise<Map<string, OGResult>> {
  const results = new Map<string, OGResult>();
  for (let i = 0; i < urls.length; i += concurrency) {
    const batch = urls.slice(i, i + concurrency);
    const batchResults = await Promise.allSettled(
      batch.map(url => fetchOGForUrl(url, timeoutMs))
    );
    for (let j = 0; j < batch.length; j++) {
      const r = batchResults[j];
      if (r.status === "fulfilled" && r.value && r.value.title) {
        results.set(batch[j], r.value);
      }
    }
    console.log(`OG enrichment batch ${Math.floor(i / concurrency) + 1}: ${results.size} enriched so far`);
  }
  return results;
}

// ===== Single article extraction =====
async function extractSingleArticle(url: string): Promise<ParseResponse> {
  console.log("Extracting single article:", url);
  const { content } = await fetchWithRetry(url);

  const title = extractMeta(content, "og:title") ||
                extractMeta(content, "twitter:title") ||
                content.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1]?.trim() || "";

  let image = extractMeta(content, "og:image") ||
              extractMeta(content, "twitter:image") ||
              extractMeta(content, "twitter:image:src");
  if (!image) {
    const jsonLdMatch = content.match(/"image"\s*:\s*"([^"]+)"/i) ||
                        content.match(/"image"\s*:\s*\[\s*\{\s*"@type"\s*:\s*"ImageObject"\s*,\s*"url"\s*:\s*"([^"]+)"/i) ||
                        content.match(/"thumbnailUrl"\s*:\s*"([^"]+)"/i);
    if (jsonLdMatch?.[1]) image = jsonLdMatch[1];
  }
  if (!image) {
    image = extractMeta(content, "article:image") || extractMeta(content, "image") || extractFirstImage(content, url);
  }
  if (image) {
    image = makeAbsoluteUrl(image, url);
    if (!isValidImageUrl(image)) image = undefined;
  }

  const description = extractMeta(content, "og:description") || extractMeta(content, "description") ||
                      extractMeta(content, "twitter:description") || "";
  const siteName = extractMeta(content, "og:site_name") || new URL(url).hostname.replace("www.", "");
  const pubDate = extractMeta(content, "article:published_time") ||
                  content.match(/"datePublished"\s*:\s*"([^"]+)"/i)?.[1];

  if (!title) {
    return { success: false, feedTitle: siteName, items: [], itemCount: 0, source: "article", error: "Could not extract article title" };
  }

  return {
    success: true, feedTitle: siteName,
    items: [{ title: cleanText(title), description: cleanText(description).substring(0, 300), link: url, image, pubDate }],
    itemCount: 1, source: "article", sourceUrl: url,
  };
}

// ===== RSS/Atom parsing =====
function parseRSSorAtom(xml: string, feedUrl?: string): FeedItem[] {
  const items: FeedItem[] = [];
  const itemMatches = xml.match(/<item[^>]*>[\s\S]*?<\/item>|<entry[^>]*>[\s\S]*?<\/entry>/gi) || [];

  let channelImage: string | undefined;
  const channelImgMatch = xml.match(/<channel[\s\S]*?<image[^>]*>[\s\S]*?<url[^>]*>([^<]+)<\/url>/i) ||
                          xml.match(/<logo[^>]*>([^<]+)<\/logo>/i);
  if (channelImgMatch?.[1]) channelImage = channelImgMatch[1].trim();

  for (const itemXml of itemMatches) {
    const titleMatch = itemXml.match(/<title[^>]*>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/i);
    const title = cleanText(titleMatch ? titleMatch[1].trim().replace(/<!\[CDATA\[|\]\]>/g, "") : "");

    const descMatch = itemXml.match(/<description[^>]*>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/description>/i) ||
                      itemXml.match(/<summary[^>]*>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/summary>/i);
    const rawDescription = descMatch ? (descMatch[1] || "").trim().replace(/<!\[CDATA\[|\]\]>/g, "") : "";

    const contentEncodedMatch = itemXml.match(/<content:encoded[^>]*>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/content:encoded>/i);
    const contentEncoded = contentEncodedMatch ? contentEncodedMatch[1].trim().replace(/<!\[CDATA\[|\]\]>/g, "") : "";

    const atomContentMatch = itemXml.match(/<content[^>]*type=["'](?:html|xhtml)["'][^>]*>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/content>/i);
    const atomContent = atomContentMatch ? atomContentMatch[1].trim().replace(/<!\[CDATA\[|\]\]>/g, "") : "";

    const description = cleanText(rawDescription || atomContent || contentEncoded).substring(0, 300);

    let link = "";
    const linkHrefMatch = itemXml.match(/<link[^>]+href=["']([^"']+)["']/i);
    const linkMatch = itemXml.match(/<link[^>]*>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/link>/i);
    const guidMatch = itemXml.match(/<guid[^>]*>(?:<!\[CDATA\[)?(https?:\/\/[^\s<]+)(?:\]\]>)?<\/guid>/i);
    const rdfAbout = itemXml.match(/<item[^>]+rdf:about=["']([^"']+)["']/i);
    link = linkHrefMatch?.[1] || linkMatch?.[1]?.trim() || guidMatch?.[1] || rdfAbout?.[1] || "";

    const dateMatch = itemXml.match(/<pubDate[^>]*>([\s\S]*?)<\/pubDate>|<published[^>]*>([\s\S]*?)<\/published>|<updated[^>]*>([\s\S]*?)<\/updated>|<dc:date[^>]*>([\s\S]*?)<\/dc:date>/i);
    const pubDate = dateMatch ? (dateMatch[1] || dateMatch[2] || dateMatch[3] || dateMatch[4] || "").trim() : undefined;

    let image: string | undefined;
    const mediaMatch = itemXml.match(/<media:content[^>]+url=["']([^"']+)["']/i) ||
                       itemXml.match(/<media:thumbnail[^>]+url=["']([^"']+)["']/i);
    if (mediaMatch) image = mediaMatch[1];
    if (!image) {
      const enclosureMatch = itemXml.match(/<enclosure[^>]+url=["']([^"']+)["'][^>]*type=["']image/i) ||
                             itemXml.match(/<enclosure[^>]+type=["']image[^"']*["'][^>]+url=["']([^"']+)["']/i);
      if (enclosureMatch) image = enclosureMatch[1] || enclosureMatch[2];
    }
    if (!image) {
      const itunesMatch = itemXml.match(/<itunes:image[^>]+href=["']([^"']+)["']/i);
      if (itunesMatch) image = itunesMatch[1];
    }
    if (!image) {
      const itemImgMatch = itemXml.match(/<image[^>]*>[\s\S]*?<url[^>]*>([^<]+)<\/url>/i);
      if (itemImgMatch) image = itemImgMatch[1];
    }
    if (!image && contentEncoded) image = extractImageFromHTML(contentEncoded, feedUrl);
    if (!image && rawDescription) image = extractImageFromHTML(rawDescription, feedUrl);
    if (!image && atomContent) image = extractImageFromHTML(atomContent, feedUrl);
    if (!image) {
      const ogMatch = itemXml.match(/og:image[^>]+content=["']([^"']+)["']/i);
      if (ogMatch) image = ogMatch[1];
    }
    if (!image && channelImage) image = channelImage;
    if (image && feedUrl) image = makeAbsoluteUrl(image, feedUrl);

    if (title || description) {
      items.push({ title: title || "Untitled", description, link, image, pubDate });
    }
  }

  return items;
}

async function parseRSSFeed(url: string): Promise<ParseResponse> {
  console.log("Parsing RSS feed:", url);
  const { content, contentType } = await fetchWithRetry(url);

  const isXml = contentType.includes("xml") || content.trim().startsWith("<?xml") ||
                content.includes("<rss") || content.includes("<feed") || content.includes("<channel") ||
                content.includes("<rdf:RDF");
  if (!isXml) throw new Error("Not a valid RSS/Atom feed");

  const items = parseRSSorAtom(content, url);
  const feedTitleMatch = content.match(/<title[^>]*>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/i);
  const feedTitle = feedTitleMatch ? cleanText(feedTitleMatch[1].replace(/<!\[CDATA\[|\]\]>/g, "")) : "RSS Feed";

  return {
    success: items.length > 0, feedTitle,
    items: items.slice(0, 50),
    itemCount: items.length, source: "rss", sourceUrl: url,
  };
}

// ===== Sitemap parsing =====
async function fetchSitemapXml(url: string): Promise<string> {
  const configs = [
    { name: "Googlebot", ua: "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)", accept: "application/xml, text/xml, */*" },
    { name: "curl", ua: "curl/8.4.0", accept: "application/xml, text/xml, */*" },
    { name: "Feedfetcher", ua: "Feedfetcher-Google; (+http://www.google.com/feedfetcher.html)", accept: "application/xml, text/xml, */*" },
  ];
  let lastErr = "";
  for (const cfg of configs) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 10000);
      const resp = await fetch(url, {
        headers: { "User-Agent": cfg.ua, "Accept": cfg.accept, "Accept-Encoding": "identity" },
        signal: controller.signal,
        redirect: "follow",
      });
      clearTimeout(timer);
      if (resp.ok) {
        const text = await resp.text();
        if (text.includes("<urlset") || text.includes("<sitemapindex") || text.includes("<loc>")) {
          console.log(`Sitemap fetched with ${cfg.name}`);
          return text;
        }
        console.log(`${cfg.name} returned non-XML content, trying next...`);
      } else {
        await resp.text();
        lastErr = `${resp.status}`;
      }
    } catch (e) {
      lastErr = e instanceof Error ? e.message : "fetch error";
    }
  }
  console.log("Falling back to generic fetch for sitemap");
  const { content } = await fetchWithRetry(url);
  return content;
}

// Extract <url> entries from sitemap XML
function extractUrlEntries(content: string): { loc: string; lastmod?: string }[] {
  const entries: { loc: string; lastmod?: string }[] = [];
  const urlMatches = content.match(/<url[^>]*>[\s\S]*?<\/url>/gi) || [];
  for (const urlEntry of urlMatches) {
    const locMatch = urlEntry.match(/<loc[^>]*>([\s\S]*?)<\/loc>/i);
    const lastmodMatch = urlEntry.match(/<lastmod[^>]*>([\s\S]*?)<\/lastmod>/i);
    if (locMatch) {
      entries.push({
        loc: locMatch[1].trim(),
        lastmod: lastmodMatch ? lastmodMatch[1].trim() : undefined,
      });
    }
  }
  return entries;
}

async function parseSitemapUrl(url: string): Promise<ParseResponse> {
  console.log("Parsing sitemap:", url);
  const content = await fetchSitemapXml(url);

  const isSitemapIndex = content.includes("<sitemapindex");

  if (isSitemapIndex) {
    console.log("Detected sitemap index, reading ALL child sitemaps...");

    const sitemapMatches = content.match(/<sitemap[^>]*>[\s\S]*?<\/sitemap>/gi) || [];
    const childSitemapUrls: string[] = [];
    for (const sitemap of sitemapMatches) {
      const locMatch = sitemap.match(/<loc[^>]*>([\s\S]*?)<\/loc>/i);
      if (locMatch) childSitemapUrls.push(locMatch[1].trim());
    }

    // Prioritize post/page sitemaps
    const postSitemaps = childSitemapUrls.filter(u => {
      const lower = u.toLowerCase();
      return lower.includes("post-sitemap") || lower.includes("article-sitemap") ||
             lower.includes("blog-sitemap") || lower.includes("page-sitemap");
    });

    const sitemapsToTry = postSitemaps.length > 0 ? postSitemaps : childSitemapUrls.slice(0, 5);

    // Aggregate URLs from ALL matching child sitemaps (not just first success)
    const allEntries: { loc: string; lastmod?: string }[] = [];
    for (const childUrl of sitemapsToTry) {
      try {
        console.log("Fetching child sitemap:", childUrl);
        const childContent = await fetchSitemapXml(childUrl);
        const entries = extractUrlEntries(childContent);
        allEntries.push(...entries);
        console.log(`Got ${entries.length} URLs from ${childUrl}, total: ${allEntries.length}`);
        if (allEntries.length >= 100) break;
      } catch (e) {
        console.log("Child sitemap failed:", childUrl, e);
      }
    }

    if (allEntries.length === 0) {
      const hostname = new URL(url).hostname.replace("www.", "");
      return {
        success: false, feedTitle: `${hostname} Sitemap`, items: [], itemCount: 0,
        source: "sitemap", sourceUrl: url,
        error: "Could not find post URLs in sitemap index. Try using a specific post-sitemap URL.",
      };
    }

    // Process aggregated entries
    return enrichSitemapEntries(allEntries, url);
  }

  // Not an index — parse directly
  const entries = extractUrlEntries(content);
  return enrichSitemapEntries(entries, url);
}

async function enrichSitemapEntries(
  urlEntries: { loc: string; lastmod?: string }[],
  sitemapUrl: string
): Promise<ParseResponse> {
  // Sort by lastmod (newest first)
  urlEntries.sort((a, b) => {
    if (!a.lastmod && !b.lastmod) return 0;
    if (!a.lastmod) return 1;
    if (!b.lastmod) return -1;
    return new Date(b.lastmod).getTime() - new Date(a.lastmod).getTime();
  });

  // Filter for article-like URLs
  const articleUrls = urlEntries
    .map(e => e.loc)
    .filter(u => {
      if (u.includes("sitemap")) return false;
      try {
        const pathname = new URL(u).pathname.replace(/\/$/, "");
        return pathname.length > 0;
      } catch { return false; }
    })
    .slice(0, 100);

  // Enrich top 50 with OG data in batches of 5
  const urlsToEnrich = articleUrls.slice(0, 50);
  console.log(`Enriching ${urlsToEnrich.length} URLs with OG data (batches of 5)...`);

  const ogMap = await enrichUrlsWithOG(urlsToEnrich, 5, 6000);
  console.log(`OG enrichment complete: ${ogMap.size}/${urlsToEnrich.length} enriched`);

  // Build items — enriched items only (skip non-enriched for quality)
  const enrichedItems: FeedItem[] = [];
  for (const articleUrl of urlsToEnrich) {
    const og = ogMap.get(articleUrl);
    if (og && og.title) {
      enrichedItems.push({
        title: og.title,
        description: og.description,
        link: articleUrl,
        image: og.image,
        pubDate: og.pubDate,
      });
    } else {
      // Fallback: derive title from URL path
      const urlPath = new URL(articleUrl).pathname;
      const title = urlPath.split("/").filter(Boolean).pop()
        ?.replace(/-/g, " ").replace(/\.(html|htm|php|aspx)$/i, "")
        .replace(/^\w/, c => c.toUpperCase()) || "Untitled";
      enrichedItems.push({ title, description: "", link: articleUrl });
    }
  }

  const hostname = new URL(sitemapUrl).hostname.replace("www.", "");

  return {
    success: enrichedItems.length > 0,
    feedTitle: `${hostname} Sitemap`,
    items: enrichedItems,
    itemCount: enrichedItems.length,
    source: "sitemap",
    sourceUrl: sitemapUrl,
    enrichedCount: ogMap.size,
  };
}

// ===== Homepage discovery =====
function findRSSFeedUrlSafe(html: string, baseUrl: string): string | null {
  const patterns = [
    /<link[^>]+type=["']application\/rss\+xml["'][^>]+href=["']([^"']+)["']/i,
    /<link[^>]+href=["']([^"']+)["'][^>]+type=["']application\/rss\+xml["']/i,
    /<link[^>]+type=["']application\/atom\+xml["'][^>]+href=["']([^"']+)["']/i,
    /<link[^>]+href=["']([^"']+)["'][^>]+type=["']application\/atom\+xml["']/i,
  ];
  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (match?.[1]) {
      const feedUrl = match[1];
      if (feedUrl.includes("/story/") || feedUrl.includes("/article/") ||
          feedUrl.includes("/post/") || feedUrl.match(/\/news\/\d{4}/)) continue;
      return makeAbsoluteUrl(feedUrl, baseUrl);
    }
  }
  return null;
}

function extractArticlesFromHTML(html: string, baseUrl: string): FeedItem[] {
  const items: FeedItem[] = [];
  const urlObj = new URL(baseUrl);
  const foundUrls = new Set<string>();

  const articlePatterns = [
    /<a[^>]+href=["']([^"']*(?:\/blog\/|\/post\/|\/article\/|\/\d{4}\/\d{2}\/)[^"']*)["'][^>]*>([^<]*)</gi,
    /<h[23][^>]*class=["'][^"']*entry-title[^"']*["'][^>]*>[\s\S]*?<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi,
    /<a[^>]+class=["'][^"']*post-title[^"']*["'][^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi,
  ];

  for (const pattern of articlePatterns) {
    let match;
    while ((match = pattern.exec(html)) !== null) {
      let url = match[1];
      const title = match[2] ? match[2].replace(/<[^>]*>/g, "").trim() : "";
      if (url.includes('#') || url.endsWith('.css') || url.endsWith('.js') || url.includes('wp-content')) continue;
      if (url.startsWith('/')) url = `${urlObj.protocol}//${urlObj.hostname}${url}`;
      else if (!url.startsWith('http')) url = new URL(url, baseUrl).href;
      if (!url.includes(urlObj.hostname)) continue;
      if (!foundUrls.has(url) && title) {
        foundUrls.add(url);
        items.push({ title, description: "", link: url });
      }
    }
  }

  return items;
}

async function discoverAndParseFeed(url: string): Promise<ParseResponse> {
  console.log("Discovering feed from homepage:", url);
  const hostname = new URL(url).hostname.replace("www.", "");

  if (KNOWN_RSS_FEEDS[hostname]) {
    for (const feedPath of KNOWN_RSS_FEEDS[hostname]) {
      try {
        const feedUrl = `https://${hostname}${feedPath}`;
        const result = await parseRSSFeed(feedUrl);
        if (result.items.length > 0) return result;
      } catch { /* continue */ }
    }
  }

  const commonPaths = ["/feed", "/rss", "/rss.xml", "/feed.xml", "/atom.xml", "/index.xml", "/?feed=rss2"];
  for (const path of commonPaths) {
    try {
      const feedUrl = new URL(path, url).href;
      const result = await parseRSSFeed(feedUrl);
      if (result.items.length > 0) return result;
    } catch { /* continue */ }
  }

  const { content } = await fetchWithRetry(url);
  const feedUrl = findRSSFeedUrlSafe(content, url);
  if (feedUrl) {
    try {
      const result = await parseRSSFeed(feedUrl);
      if (result.items.length > 0) return result;
    } catch { /* continue */ }
  }

  console.log("Falling back to HTML extraction");
  const items = extractArticlesFromHTML(content, url);
  const pageTitleMatch = content.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const feedTitle = pageTitleMatch ? cleanText(pageTitleMatch[1]).substring(0, 100) : hostname;

  return {
    success: items.length > 0, feedTitle,
    items: items.slice(0, 50), itemCount: items.length, source: "html",
    error: items.length === 0 ? "No RSS feed found. Try entering a direct feed URL." : undefined,
  };
}

// ===== Main handler =====
serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { url } = await req.json();

    if (!url) {
      return new Response(
        JSON.stringify({ success: false, error: "URL is required", items: [], itemCount: 0 }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    let normalizedUrl = url.trim();
    if (!normalizedUrl.startsWith("http://") && !normalizedUrl.startsWith("https://")) {
      normalizedUrl = `https://${normalizedUrl}`;
    }

    try { new URL(normalizedUrl); } catch {
      return new Response(
        JSON.stringify({ success: false, error: "Invalid URL format", items: [], itemCount: 0 }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const urlType = detectUrlType(normalizedUrl);
    console.log(`Processing URL: ${normalizedUrl} (type: ${urlType})`);

    let result: ParseResponse;
    switch (urlType) {
      case "rss": result = await parseRSSFeed(normalizedUrl); break;
      case "sitemap": result = await parseSitemapUrl(normalizedUrl); break;
      case "article": result = await extractSingleArticle(normalizedUrl); break;
      case "homepage": default: result = await discoverAndParseFeed(normalizedUrl); break;
    }

    console.log(`Result: ${result.itemCount} items from ${result.source}`);

    return new Response(
      JSON.stringify(result),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error processing URL:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to process URL";

    let userFriendlyError = errorMessage;
    if (errorMessage.includes("403")) {
      userFriendlyError = "This feed service blocks server requests. Try using the original blog/website URL instead, or use a direct RSS feed from the source website.";
    }

    return new Response(
      JSON.stringify({
        success: false, error: userFriendlyError, items: [], itemCount: 0,
        feedTitle: "", source: "rss",
      }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
