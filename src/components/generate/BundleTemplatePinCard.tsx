import { templates } from "./AllTemplates/index";
import type { PinTemplateProps } from "./AllTemplates/types";
import { useRef, useEffect, useState } from "react";

interface BundleTemplatePinCardProps {
  templateVariant: number;
  title: string;
  siteName: string;
  siteUrl: string;
  imageUrl: string;
  ctaText?: string;
  primaryColor?: string;
  secondaryColor?: string;
  textColor?: string;
  className?: string;
  onClick?: () => void;
  /** When true, render at full 1000x1500 without scaling (for export/capture) */
  fullSize?: boolean;
  /** Dynamic items for content-aware templates (checklists, tips, etc.) */
  items?: string[];
}

export const BundleTemplatePinCard = ({
  templateVariant,
  title,
  siteName,
  siteUrl,
  imageUrl,
  ctaText = "Read More",
  className = "",
  onClick,
  fullSize = false,
  items,
}: BundleTemplatePinCardProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const maxVariant = Object.keys(templates).length;
  const variant = Math.max(1, Math.min(maxVariant, templateVariant));
  const TemplateComponent = templates[variant];

  // Reference render size — templates are designed at this size
  const REF_W = 1000;
  const REF_H = 1500;

  // Measure container and compute scale
  useEffect(() => {
    if (fullSize) return;
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        if (w > 0) setScale(w / REF_W);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [fullSize]);

  // Extract hostname for display
  let displayUrl = "";
  if (siteUrl) {
    try {
      const u = new URL(siteUrl.startsWith("http") ? siteUrl : `https://${siteUrl}`);
      displayUrl = u.hostname.replace("www.", "");
    } catch {
      displayUrl = siteUrl.split("/")[0] || siteUrl;
    }
  }

  if (!TemplateComponent) {
    return (
      <div
        className={`w-full overflow-hidden flex flex-col items-center justify-center bg-muted/50 p-4 ${className}`}
        onClick={onClick}
      >
        <p className="text-sm font-semibold text-center text-foreground line-clamp-3">{title || "Untitled Pin"}</p>
        {siteName && <p className="text-xs text-muted-foreground mt-1">{siteName}</p>}
      </div>
    );
  }

  const props: PinTemplateProps = {
    title: title || "Untitled Pin",
    siteName: siteName || "",
    siteURL: displayUrl,
    image: imageUrl || "",
    cta: ctaText,
    items,
  };

  // Full-size mode: fill parent container completely (used by pinCapture at 1000x1500)
  if (fullSize) {
    return (
      <div className={`w-full h-full pin-canvas-inner ${className}`} onClick={onClick}>
        <TemplateComponent {...props} />
      </div>
    );
  }

  // Scaled mode: render template at REF_W×REF_H then CSS-scale to fit container
  return (
    <div
      ref={containerRef}
      className={`w-full ${className}`}
      onClick={onClick}
      style={{ aspectRatio: "2/3", overflow: "hidden", position: "relative" }}
    >
      <div
        className="pin-canvas-inner"
        style={{
          width: `${REF_W}px`,
          height: `${REF_H}px`,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          position: "absolute",
          top: 0,
          left: 0,
        }}
      >
        <TemplateComponent {...props} />
      </div>
    </div>
  );
};
