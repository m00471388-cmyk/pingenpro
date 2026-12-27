import React, { useLayoutEffect, useMemo, useRef } from "react";
import type { PinTemplateProps } from "./types";
import { getAutoFitTitleSize, getAutoFitCtaSize, getAutoFitSiteNameSize, getBorderElementsForTemplate, getTitleDecorationStyle, applyTitleDecoration } from "./templateUtils";
import { getTemplateFontFamily } from "./templateFonts";
import type { StyleOverrides } from "@/components/generate/types";

type PinTemplateShellProps = PinTemplateProps & {
  templateNum: number;
  children?: React.ReactNode;
  styleOverrides?: StyleOverrides;
};

const TEXT_SHADOW_MAP: Record<string, string> = {
  none: 'none',
  subtle: '0 1px 3px rgba(0,0,0,0.2)',
  medium: '0 2px 6px rgba(0,0,0,0.35)',
  strong: '0 3px 10px rgba(0,0,0,0.5), 0 1px 3px rgba(0,0,0,0.3)',
};

export function PinTemplateShell({ templateNum, title, cta, siteName, children, styleOverrides }: PinTemplateShellProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  const scopeClass = useMemo(() => `pin-shell-${templateNum}`, [templateNum]);
  const fontFamily = useMemo(() => styleOverrides?.titleFontFamily || getTemplateFontFamily(templateNum), [templateNum, styleOverrides?.titleFontFamily]);
  const borderOverlay = useMemo(() => getBorderElementsForTemplate(templateNum), [templateNum]);

  // Decide whether to show custom border instead of template border overlay
  const hasCustomBorder = styleOverrides?.borderStyle && styleOverrides.borderStyle !== 'none';

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const titleEls = root.querySelectorAll("h1");
    const overriddenTitleSize = styleOverrides?.titleFontSize;
    const titleSize = overriddenTitleSize || getAutoFitTitleSize(title ?? "", 96);

    // Use overridden deco style or default
    const decoStyleOverride = styleOverrides?.titleDecoStyle;
    const DECO_MAP: Record<string, number> = { 'drop-cap': 0, 'accent-word': 1, 'underline': 2, 'italic-first': 3, 'two-tone': 4 };
    const decoConfig = decoStyleOverride && decoStyleOverride !== 'none'
      ? { type: (DECO_MAP[decoStyleOverride] ?? 0) as 0|1|2|3|4, accent: styleOverrides?.titleDecoColor || '#c0392b' }
      : decoStyleOverride === 'none'
        ? null
        : getTitleDecorationStyle(templateNum);

    titleEls.forEach((el) => {
      (el as HTMLElement).style.fontSize = `${titleSize}px`;
      (el as HTMLElement).style.lineHeight = (el as HTMLElement).style.lineHeight || "1.06";
      (el as HTMLElement).style.letterSpacing = styleOverrides?.titleLetterSpacing !== undefined
        ? `${styleOverrides.titleLetterSpacing}px`
        : ((el as HTMLElement).style.letterSpacing || "0.5px");
      (el as HTMLElement).style.fontWeight = (el as HTMLElement).style.fontWeight || "800";
      (el as HTMLElement).style.wordBreak = "break-word";
      (el as HTMLElement).style.overflowWrap = "break-word";
      if (styleOverrides?.titleColor) {
        (el as HTMLElement).style.color = styleOverrides.titleColor;
      }
      // Text shadow
      if (styleOverrides?.textShadow && styleOverrides.textShadow !== 'none') {
        (el as HTMLElement).style.textShadow = TEXT_SHADOW_MAP[styleOverrides.textShadow] || 'none';
      }
      // Apply decorative title styling
      if (decoConfig) {
        applyTitleDecoration(el as HTMLElement, title ?? "", decoConfig, titleSize);
      }
    });

    const norm = (s: string) => s.trim().toLowerCase();
    const rawCta = (cta ?? "").trim();
    const shortCta = rawCta.split(/\s+/).slice(0, 3).join(" ");
    const siteNorm = norm(siteName ?? "");

    const leafEls = Array.from(root.querySelectorAll("*")).filter(
      (el) => el.childElementCount === 0 && (el.textContent?.trim() ?? "").length > 0
    ) as HTMLElement[];

    leafEls.forEach((el) => {
      const txt = norm(el.textContent || "");

      // Match CTA
      if (shortCta && (txt === norm(shortCta) || txt === norm(rawCta))) {
        el.textContent = shortCta.toUpperCase();
        const words = shortCta.split(/\s+/).length;
        const ctaSize = words <= 2 ? 36 : 30;
        el.style.fontSize = `${ctaSize}px`;
        el.style.fontWeight = "800";
        el.style.textAlign = "center";
        el.style.whiteSpace = "nowrap";
        el.style.width = "auto";
        el.style.maxWidth = "90%";
        el.style.marginLeft = "auto";
        el.style.marginRight = "auto";
        el.style.display = "block";
        el.style.lineHeight = "1.4";
        if (styleOverrides?.ctaColor) {
          el.style.color = styleOverrides.ctaColor;
        }

        // CTA style overrides
        const ctaStyleMode = styleOverrides?.ctaStyle || 'underline';
        const ctaBgColor = styleOverrides?.ctaBgColor;
        const ctaBorderRadius = styleOverrides?.ctaBorderRadius;
        const ctaPadding = styleOverrides?.ctaPadding;

        // Find parent container (templates wrap CTA span in a styled div)
        const ctaParent = el.parentElement;
        const hasParentWrapper = ctaParent && ctaParent !== root && ctaParent.childElementCount <= 2;

        if (ctaStyleMode === 'underline') {
          el.style.textDecoration = "underline";
          el.style.textUnderlineOffset = "6px";
          el.style.textDecorationThickness = "3px";
          // Apply bg/radius/padding to parent wrapper if it exists, else to the element
          if (hasParentWrapper && ctaParent) {
            if (ctaBgColor) ctaParent.style.backgroundColor = ctaBgColor;
            if (ctaBorderRadius !== undefined) ctaParent.style.borderRadius = `${ctaBorderRadius}px`;
            if (ctaPadding) ctaParent.style.padding = `${ctaPadding}px ${ctaPadding * 2}px`;
          } else {
            el.style.backgroundColor = ctaBgColor || "";
            el.style.padding = ctaPadding ? `${ctaPadding}px ${ctaPadding * 2}px` : "";
            el.style.borderRadius = ctaBorderRadius ? `${ctaBorderRadius}px` : "";
          }
        } else if (ctaStyleMode === 'button') {
          el.style.textDecoration = "none";
          const bgColor = ctaBgColor || styleOverrides?.ctaColor || el.style.color || "#E11D48";
          el.style.color = "#FFFFFF";
          // Style the parent wrapper for button mode
          if (hasParentWrapper && ctaParent) {
            ctaParent.style.backgroundColor = bgColor;
            ctaParent.style.borderRadius = ctaBorderRadius !== undefined ? `${ctaBorderRadius}px` : "8px";
            ctaParent.style.padding = ctaPadding ? `${ctaPadding}px ${ctaPadding * 2}px` : "8px 24px";
          } else {
            el.style.backgroundColor = bgColor;
            el.style.padding = ctaPadding ? `${ctaPadding}px ${ctaPadding * 2}px` : "8px 24px";
            el.style.borderRadius = ctaBorderRadius !== undefined ? `${ctaBorderRadius}px` : "8px";
          }
        } else {
          el.style.textDecoration = "none";
          if (hasParentWrapper && ctaParent) {
            if (ctaBgColor) ctaParent.style.backgroundColor = ctaBgColor;
            if (ctaBorderRadius !== undefined) ctaParent.style.borderRadius = `${ctaBorderRadius}px`;
            if (ctaPadding) ctaParent.style.padding = `${ctaPadding}px ${ctaPadding * 2}px`;
          } else {
            el.style.backgroundColor = ctaBgColor || "";
            el.style.padding = ctaPadding ? `${ctaPadding}px ${ctaPadding * 2}px` : "";
            el.style.borderRadius = ctaBorderRadius ? `${ctaBorderRadius}px` : "";
          }
        }
      }

      if (siteNorm && txt === siteNorm) {
        const siteSize = styleOverrides?.siteNameFontSize || Math.max(Math.round(titleSize * 0.35), 24);
        el.style.fontSize = `${siteSize}px`;
        el.style.fontWeight = "800";
        el.style.letterSpacing = "3px";
        el.style.width = "auto";
        el.style.maxWidth = "90%";
        el.style.marginLeft = "auto";
        el.style.marginRight = "auto";
        el.style.whiteSpace = "nowrap";
        el.style.display = "block";
        el.style.textAlign = "center";
        el.style.lineHeight = "1.3";
        if (styleOverrides?.siteNameColor) {
          el.style.color = styleOverrides.siteNameColor;
        }
        if (styleOverrides?.siteNameFontFamily) {
          el.style.fontFamily = `${styleOverrides.siteNameFontFamily} !important`;
        }
      }
    });

    // Apply background color/gradient override to root and main wrapper only
    if (root && (styleOverrides?.bgColor || (styleOverrides?.bgStyle === 'gradient' && styleOverrides?.bgGradientColor2))) {
      const applyBg = (el: HTMLElement) => {
        if (styleOverrides?.bgStyle === 'gradient' && styleOverrides?.bgColor && styleOverrides?.bgGradientColor2) {
          const dir = styleOverrides.bgGradientDirection || 'to bottom';
          if (dir === 'radial') {
            el.style.background = `radial-gradient(circle, ${styleOverrides.bgColor}, ${styleOverrides.bgGradientColor2})`;
          } else {
            el.style.background = `linear-gradient(${dir}, ${styleOverrides.bgColor}, ${styleOverrides.bgGradientColor2})`;
          }
        } else if (styleOverrides?.bgColor) {
          el.style.backgroundColor = styleOverrides.bgColor;
          el.style.background = styleOverrides.bgColor;
        }
      };
      // Only apply to root element and its immediate first child wrapper
      applyBg(root);
      const firstChild = root.querySelector(':scope > div') as HTMLElement;
      if (firstChild) applyBg(firstChild);
    }

    // Apply items font size override — target all non-title, non-CTA, non-siteName text
    if (styleOverrides?.itemsFontSize && root) {
      // First try semantic selectors
      const listItems = root.querySelectorAll('li, [class*="item"], [class*="row"]');
      listItems.forEach((el) => {
        (el as HTMLElement).style.fontSize = `${styleOverrides.itemsFontSize}px`;
      });
      // Also target span elements with item-sized text (20-32px range) that aren't title/cta/siteName
      leafEls.forEach((el) => {
        const txt = norm(el.textContent || "");
        if (txt === norm(shortCta) || txt === norm(rawCta) || txt === siteNorm) return;
        // Check if it's inside a grid/flex container (list item pattern)
        const parent = el.parentElement;
        if (!parent) return;
        const parentStyle = parent.style;
        const isInList = parentStyle.display === 'flex' || parentStyle.display === 'grid' ||
          parent.parentElement?.style.display === 'grid' || parent.parentElement?.style.display === 'flex';
        const currentSize = parseFloat(el.style.fontSize || '0');
        if (isInList && currentSize >= 18 && currentSize <= 32) {
          el.style.fontSize = `${styleOverrides.itemsFontSize}px`;
        }
      });
    }

    // Apply image overrides (position, radius, border, opacity)
    if (root) {
      const images = root.querySelectorAll('img');
      images.forEach((img) => {
        if (styleOverrides?.imagePosition) {
          (img as HTMLElement).style.objectPosition = styleOverrides.imagePosition;
        }
        if (styleOverrides?.imageRadius !== undefined) {
          (img as HTMLElement).style.borderRadius = `${styleOverrides.imageRadius}px`;
        }
        if (styleOverrides?.imageBorderWidth && styleOverrides?.imageBorderColor) {
          (img as HTMLElement).style.border = `${styleOverrides.imageBorderWidth}px solid ${styleOverrides.imageBorderColor}`;
        }
        if (styleOverrides?.imageOpacity !== undefined) {
          (img as HTMLElement).style.opacity = `${styleOverrides.imageOpacity}`;
        }
      });
    }

    // Apply overlay
    if (styleOverrides?.overlayOpacity && styleOverrides.overlayOpacity > 0 && root) {
      const existingOverlay = root.querySelector('[data-style-overlay]');
      if (!existingOverlay) {
        const overlay = document.createElement('div');
        overlay.setAttribute('data-style-overlay', 'true');
        overlay.style.position = 'absolute';
        overlay.style.inset = '0';
        overlay.style.backgroundColor = styleOverrides.overlayColor || '#000000';
        overlay.style.opacity = `${styleOverrides.overlayOpacity}`;
        overlay.style.pointerEvents = 'none';
        overlay.style.zIndex = '5';
        root.appendChild(overlay);
      } else {
        (existingOverlay as HTMLElement).style.backgroundColor = styleOverrides.overlayColor || '#000000';
        (existingOverlay as HTMLElement).style.opacity = `${styleOverrides.overlayOpacity}`;
      }
    } else if (root) {
      const existingOverlay = root.querySelector('[data-style-overlay]');
      if (existingOverlay) existingOverlay.remove();
    }
  }, [title, cta, siteName, templateNum, styleOverrides]);

  // Compute custom border style
  const customBorderStyle = useMemo(() => {
    if (!hasCustomBorder) return undefined;
    const w = styleOverrides?.borderWidth || 4;
    const c = styleOverrides?.borderColor || '#D4AF37';
    const s = styleOverrides?.borderStyle;
    if (s === 'gold-double') {
      return {
        boxShadow: `inset 0 0 0 ${w}px ${c}, inset 0 0 0 ${w + 3}px transparent, inset 0 0 0 ${w + 5}px ${c}`,
      };
    }
    return {
      border: `${w}px ${s === 'double' ? 'double' : s} ${c}`,
    };
  }, [hasCustomBorder, styleOverrides?.borderWidth, styleOverrides?.borderColor, styleOverrides?.borderStyle]);

  return (
    <div
      ref={rootRef}
      className={scopeClass}
      style={{
        position: "relative",
        width: 1000,
        height: 1500,
        overflow: "hidden",
        borderRadius: 0,
        ...customBorderStyle,
      }}
    >
      <style>{`
        .${scopeClass}, .${scopeClass} * {
          font-family: ${fontFamily} !important;
          text-transform: uppercase !important;
        }
      `}</style>

      {children}

      {/* Only show template border overlay if no custom border */}
      {!hasCustomBorder && borderOverlay}
    </div>
  );
}
