import { useEffect } from "react";
import { useSEO, useDefaultSEO, useGlobalSEO } from "@/hooks/useSEO";

interface SEOHeadProps {
  pagePath?: string;
  title?: string;
  description?: string;
  ogImage?: string;
  noIndex?: boolean;
  noFollow?: boolean;
}

export const SEOHead = ({
  pagePath,
  title: propTitle,
  description: propDescription,
  ogImage: propOgImage,
  noIndex: propNoIndex,
  noFollow: propNoFollow,
}: SEOHeadProps) => {
  const { data: seoSettings } = useSEO(pagePath || "");
  const { data: globalSEO } = useGlobalSEO();
  const defaults = useDefaultSEO();

  useEffect(() => {
    // Determine final values
    const title = propTitle || seoSettings?.meta_title || defaults.title;
    const description = propDescription || seoSettings?.meta_description || defaults.description;
    const siteUrl = globalSEO?.site_url || window.location.origin;
    const ogImage = propOgImage || seoSettings?.og_image || `${siteUrl}/og-image.png`;
    const noIndex = propNoIndex ?? seoSettings?.no_index ?? false;
    const noFollow = propNoFollow ?? seoSettings?.no_follow ?? false;
    const canonical = seoSettings?.canonical_url || globalSEO?.site_url;

    // Update document title
    document.title = title;

    // Update or create meta tags
    updateMetaTag("description", description);
    updateMetaTag("robots", `${noIndex ? "noindex" : "index"},${noFollow ? "nofollow" : "follow"}`);

    // Google Search Console verification
    if (globalSEO?.google_verification) {
      updateMetaTag("google-site-verification", globalSEO.google_verification);
    }

    // Bing Webmaster verification
    if (globalSEO?.bing_verification) {
      updateMetaTag("msvalidate.01", globalSEO.bing_verification);
    }

    // Open Graph tags
    updateMetaTag("og:title", title, "property");
    updateMetaTag("og:description", description, "property");
    updateMetaTag("og:site_name", defaults.siteName, "property");
    updateMetaTag("og:type", "website", "property");
    updateMetaTag("og:image", ogImage, "property");
    if (globalSEO?.site_url) {
      updateMetaTag("og:url", globalSEO.site_url + (pagePath || ""), "property");
    }

    // Twitter Card tags
    updateMetaTag("twitter:card", "summary_large_image", "name");
    updateMetaTag("twitter:title", title, "name");
    updateMetaTag("twitter:description", description, "name");
    updateMetaTag("twitter:image", ogImage, "name");
    if (globalSEO?.twitter_handle) {
      updateMetaTag("twitter:site", globalSEO.twitter_handle, "name");
    }

    // Canonical URL
    if (canonical) {
      let linkElement = document.querySelector('link[rel="canonical"]');
      if (!linkElement) {
        linkElement = document.createElement("link");
        linkElement.setAttribute("rel", "canonical");
        document.head.appendChild(linkElement);
      }
      linkElement.setAttribute("href", canonical + (pagePath || ""));
    }

    // Cleanup function
    return () => {
      // Reset to defaults when component unmounts
      document.title = defaults.title;
    };
  }, [seoSettings, globalSEO, propTitle, propDescription, propOgImage, propNoIndex, propNoFollow, defaults, pagePath]);

  return null;
};

function updateMetaTag(name: string, content: string, attributeType: "name" | "property" = "name") {
  let element = document.querySelector(`meta[${attributeType}="${name}"]`);
  
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attributeType, name);
    document.head.appendChild(element);
  }
  
  element.setAttribute("content", content);
}

export default SEOHead;
