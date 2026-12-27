import { useEffect } from "react";
import { useSiteSettings } from "@/hooks/useSEO";

/**
 * Reads colors from site_settings and applies them as CSS custom properties.
 * If no DB colors exist, the defaults in index.css remain untouched.
 */
const DynamicThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const { data: siteSettings } = useSiteSettings();

  useEffect(() => {
    const colors = siteSettings?.colors;
    if (!colors) return;

    const root = document.documentElement;

    if (colors.primary) {
      root.style.setProperty("--primary", colors.primary);
      root.style.setProperty("--ring", colors.primary);
      root.style.setProperty("--pinterest-red", colors.primary);

      const parts = colors.primary.split(/\s+/);
      if (parts.length >= 3) {
        const hue = parts[0];
        // Derive secondary tints
        root.style.setProperty("--soft-rose", `${hue} 100% 97%`);

        // Update gradients so every page picks up the new color
        root.style.setProperty(
          "--gradient-primary",
          `linear-gradient(135deg, hsl(${colors.primary}) 0%, hsl(${hue} 80% 55%) 100%)`
        );
        root.style.setProperty(
          "--gradient-cta",
          `linear-gradient(135deg, hsl(${colors.primary}) 0%, hsl(${colors.accent || colors.primary}) 100%)`
        );
        root.style.setProperty(
          "--gradient-hero",
          `linear-gradient(180deg, hsl(${hue} 100% 97%) 0%, hsl(0 0% 100%) 100%)`
        );
        root.style.setProperty(
          "--shadow-pin",
          `0 8px 30px -5px hsl(${colors.primary} / 0.2)`
        );
      }

      if (!colors.secondary) {
        const hue = colors.primary.split(/\s+/)[0];
        root.style.setProperty("--secondary", `${hue} 100% 97%`);
        root.style.setProperty("--secondary-foreground", colors.primary);
      }
    }

    if (colors.accent) {
      root.style.setProperty("--accent", colors.accent);
      root.style.setProperty("--deep-burgundy", colors.accent);
      root.style.setProperty("--accent-foreground", "0 0% 100%");
    }

    if (colors.secondary) {
      root.style.setProperty("--secondary", colors.secondary);
    }
  }, [siteSettings?.colors]);

  return <>{children}</>;
};

export default DynamicThemeProvider;
