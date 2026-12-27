import { useSiteSettings } from "@/hooks/useSEO";

export const useSiteBranding = () => {
  const { data: siteSettings, isLoading } = useSiteSettings();

  return {
    siteName: siteSettings?.branding?.site_name || "PinGen Pro Studio",
    tagline: siteSettings?.branding?.tagline || "Create Beautiful Pinterest Pins",
    logoUrl: siteSettings?.branding?.logo_url || null,
    faviconUrl: siteSettings?.branding?.favicon_url || null,
    siteUrl: siteSettings?.seo_global?.site_url || (typeof window !== "undefined" ? window.location.origin : ""),
    isLoading,
  };
};
