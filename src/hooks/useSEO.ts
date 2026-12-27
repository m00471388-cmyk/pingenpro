import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";

export interface SEOSettings {
  id: string;
  page_path: string;
  meta_title: string | null;
  meta_description: string | null;
  canonical_url: string | null;
  og_image: string | null;
  no_index: boolean;
  no_follow: boolean;
  structured_data: Json;
  created_at: string;
  updated_at: string;
}

export interface SiteSettings {
  branding?: {
    site_name: string;
    tagline: string;
    logo_url: string | null;
    favicon_url: string | null;
  };
  colors?: {
    primary: string;
    secondary: string;
    accent: string;
  };
  features?: {
    blog_enabled: boolean;
    pricing_enabled: boolean;
    rss_enabled: boolean;
    maintenance_mode: boolean;
    allow_signups: boolean;
  };
  seo_defaults?: {
    meta_title: string;
    meta_description: string;
  };
  social_links?: {
    twitter: string;
    instagram: string;
    pinterest: string;
    youtube: string;
  };
  seo_global?: GlobalSEOSettings;
  robots_config?: RobotsConfig;
}

export interface GlobalSEOSettings {
  google_verification?: string;
  bing_verification?: string;
  site_url?: string;
  twitter_handle?: string;
}

export interface RobotsConfig {
  allow_all?: boolean;
  disallow_paths?: string[];
  allow_paths?: string[];
  crawl_delay?: number;
}

export const useSEO = (pagePath: string) => {
  return useQuery({
    queryKey: ["seo", pagePath],
    queryFn: async (): Promise<SEOSettings | null> => {
      const { data, error } = await supabase
        .from("seo_settings")
        .select("*")
        .eq("page_path", pagePath)
        .maybeSingle();

      if (error) throw error;
      return data as SEOSettings | null;
    },
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useSiteSettings = () => {
  return useQuery({
    queryKey: ["site-settings"],
    queryFn: async (): Promise<SiteSettings> => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("*");

      if (error) throw error;

      // Convert array to object by key
      const settings: SiteSettings = {};
      data?.forEach((item: { key: string; value: unknown }) => {
        (settings as Record<string, unknown>)[item.key] = item.value;
      });

      return settings;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useDefaultSEO = () => {
  const { data: siteSettings } = useSiteSettings();

  return {
    title: siteSettings?.seo_defaults?.meta_title || "Pinterest Pin Generator – Create & Schedule Pins Fast",
    description: siteSettings?.seo_defaults?.meta_description || 
      "Create high-converting Pinterest pins in minutes. Use our Pinterest pin generator to design, optimize, and schedule 30 days of content fast. No design skills needed.",
    siteName: siteSettings?.branding?.site_name || "PinGen",
    tagline: siteSettings?.branding?.tagline || "AI Pinterest Pin Generator",
  };
};

export const useGlobalSEO = () => {
  return useQuery({
    queryKey: ["global-seo"],
    queryFn: async (): Promise<GlobalSEOSettings | null> => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", "seo_global")
        .maybeSingle();

      if (error) throw error;
      return (data?.value as GlobalSEOSettings) || null;
    },
    staleTime: 5 * 60 * 1000,
  });
};
