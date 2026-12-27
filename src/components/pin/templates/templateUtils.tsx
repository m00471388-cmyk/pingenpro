import React from "react";

/**
 * Inline SVG star — renders correctly in html2canvas (unlike clip-path polygon).
 */
export const SvgStar: React.FC<{ size?: number; color?: string }> = ({ size = 36, color = "#d4af37" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} xmlns="http://www.w3.org/2000/svg">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
  </svg>
);

// ─── Design System Constants ───
export const SPACING = { xs: 8, sm: 16, md: 24, lg: 32, xl: 40, xxl: 48, hero: 60, max: 80 } as const;
export const RADIUS = { button: 8, cardSm: 12, cardLg: 16, hero: 24 } as const;
export const SHADOW = {
  subtle: "0 4px 24px rgba(0,0,0,0.08)",
  medium: "0 8px 32px rgba(0,0,0,0.12)",
  strong: "0 16px 48px rgba(0,0,0,0.18)",
} as const;

// ─── Reusable Design Components ───

/** Corner badge — "Affiliate Pick", "Best Seller", etc. */
export const BadgeElement: React.FC<{
  text: string;
  bg?: string;
  color?: string;
  position?: "top-left" | "top-right";
}> = ({ text, bg = "#d4af37", color = "#0a0a0a", position = "top-left" }) => (
  <div
    style={{
      position: "absolute",
      top: SPACING.xl,
      [position === "top-left" ? "left" : "right"]: SPACING.xl,
      background: bg,
      borderRadius: RADIUS.button,
      padding: `${SPACING.xs}px ${SPACING.md}px`,
      boxShadow: SHADOW.subtle,
      zIndex: 10,
    }}
  >
    <span style={{ fontSize: 14, color, fontWeight: 800, letterSpacing: 4, textTransform: "uppercase" }}>{text}</span>
  </div>
);

/** 5-star rating row */
export const StarRating: React.FC<{
  rating?: number;
  size?: number;
  activeColor?: string;
  inactiveColor?: string;
}> = ({ rating = 4, size = 28, activeColor = "#d4af37", inactiveColor = "rgba(255,255,255,0.15)" }) => (
  <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
    {[1, 2, 3, 4, 5].map((i) => (
      <SvgStar key={i} size={size} color={i <= rating ? activeColor : inactiveColor} />
    ))}
    <span style={{ fontSize: size * 0.7, fontWeight: 800, color: activeColor, marginLeft: 8 }}>{rating}.0</span>
  </div>
);

/** Rating bar — horizontal progress-style rating */
export const RatingBar: React.FC<{
  label: string;
  percent: number;
  barColor?: string;
  trackColor?: string;
  textColor?: string;
}> = ({ label, percent, barColor = "#d4af37", trackColor = "rgba(255,255,255,0.08)", textColor = "#999" }) => (
  <div style={{ marginBottom: SPACING.sm }}>
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
      <span style={{ fontSize: 14, color: textColor, fontWeight: 700, letterSpacing: 2 }}>{label}</span>
      <span style={{ fontSize: 14, color: barColor, fontWeight: 800 }}>{percent}%</span>
    </div>
    <div style={{ width: "100%", height: 8, background: trackColor, borderRadius: 4 }}>
      <div style={{ width: `${percent}%`, height: "100%", background: barColor, borderRadius: 4 }} />
    </div>
  </div>
);

/** Styled checkbox item */
export const CheckboxItem: React.FC<{
  label: string;
  checked?: boolean;
  accentColor?: string;
  textColor?: string;
  bgColor?: string;
}> = ({ label, checked = false, accentColor = "#16a34a", textColor = "#1c1917", bgColor = "transparent" }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: SPACING.sm,
      padding: `${SPACING.sm}px ${SPACING.md}px`,
      background: bgColor,
      borderRadius: RADIUS.cardSm,
      marginBottom: 6,
    }}
  >
    <div
      style={{
        width: 32,
        height: 32,
        borderRadius: RADIUS.button,
        background: checked ? accentColor : "transparent",
        border: checked ? "none" : `2px solid ${accentColor}40`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {checked && <span style={{ color: "#fff", fontSize: 18, fontWeight: 900 }}>✓</span>}
    </div>
    <span
      style={{
        fontSize: 26,
        color: checked ? textColor : `${textColor}80`,
        fontWeight: 700,
        textDecoration: checked ? "line-through" : "none",
      }}
    >
      {label}
    </span>
  </div>
);

/** Numbered step circle + text */
export const NumberedStep: React.FC<{
  number: number;
  label: string;
  circleColor?: string;
  textColor?: string;
  bgColor?: string;
}> = ({ number, label, circleColor = "#6366f1", textColor = "#1c1917", bgColor = "#fff" }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: SPACING.sm,
      background: bgColor,
      borderRadius: RADIUS.cardSm,
      padding: `${SPACING.sm}px ${SPACING.md}px`,
      marginBottom: SPACING.xs,
      boxShadow: SHADOW.subtle,
    }}
  >
    <div
      style={{
        width: 48,
        height: 48,
        borderRadius: "50%",
        background: circleColor,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <span style={{ fontSize: 22, color: "#fff", fontWeight: 900 }}>{number}</span>
    </div>
    <span style={{ fontSize: 26, color: textColor, fontWeight: 700 }}>{label}</span>
  </div>
);

/** Styled price tag */
export const PriceTag: React.FC<{
  price: string;
  bg?: string;
  color?: string;
  size?: "sm" | "lg";
}> = ({ price, bg = "#0f172a", color = "#fff", size = "lg" }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 4,
      background: bg,
      borderRadius: size === "lg" ? RADIUS.cardSm : RADIUS.button,
      padding: size === "lg" ? `${SPACING.sm}px ${SPACING.lg}px` : `${SPACING.xs}px ${SPACING.sm}px`,
      boxShadow: SHADOW.subtle,
    }}
  >
    <span style={{ fontSize: size === "lg" ? 36 : 22, color, fontWeight: 900 }}>{price}</span>
  </div>
);

/** Comparison winner badge */
export const WinnerBadge: React.FC<{
  text?: string;
  bg?: string;
  color?: string;
}> = ({ text = "WINNER", bg = "linear-gradient(135deg, #d4af37, #f5d060)", color = "#0a0a0a" }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      background: bg,
      borderRadius: 50,
      padding: `${SPACING.xs}px ${SPACING.md}px`,
      boxShadow: SHADOW.medium,
    }}
  >
    <span style={{ fontSize: 20 }}>🏆</span>
    <span style={{ fontSize: 14, color, fontWeight: 900, letterSpacing: 4 }}>{text}</span>
  </div>
);

/** Seasonal emoji decorative group */
export const SeasonalEmoji: React.FC<{
  emojis: string[];
  bg?: string;
  borderColor?: string;
}> = ({ emojis, bg = "rgba(255,255,255,0.1)", borderColor = "rgba(255,255,255,0.2)" }) => (
  <div style={{ display: "flex", gap: SPACING.sm }}>
    {emojis.map((emoji, i) => (
      <div
        key={i}
        style={{
          width: 56,
          height: 56,
          borderRadius: "50%",
          background: bg,
          border: `1px solid ${borderColor}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 28,
        }}
      >
        {emoji}
      </div>
    ))}
  </div>
);

/** Discount/sale badge */
export const DiscountBadge: React.FC<{
  text: string;
  bg?: string;
  color?: string;
}> = ({ text, bg = "#ef4444", color = "#fff" }) => (
  <div
    style={{
      position: "absolute",
      top: SPACING.xl,
      right: SPACING.xl,
      background: bg,
      borderRadius: 50,
      padding: `${SPACING.xs}px ${SPACING.md}px`,
      boxShadow: SHADOW.medium,
      zIndex: 10,
    }}
  >
    <span style={{ fontSize: 18, color, fontWeight: 900 }}>{text}</span>
  </div>
);

/** Ribbon badge — angled corner ribbon */
export const RibbonBadge: React.FC<{
  text: string;
  bg?: string;
  color?: string;
}> = ({ text, bg = "#dc2626", color = "#fff" }) => (
  <div
    style={{
      position: "absolute",
      top: -10,
      left: -10,
      width: 200,
      height: 200,
      overflow: "hidden",
      zIndex: 10,
      pointerEvents: "none",
    }}
  >
    <div
      style={{
        position: "absolute",
        top: 40,
        left: -40,
        width: 240,
        background: bg,
        padding: `${SPACING.xs}px 0`,
        textAlign: "center",
        transform: "rotate(-45deg)",
        boxShadow: SHADOW.subtle,
      }}
    >
      <span style={{ fontSize: 14, color, fontWeight: 900, letterSpacing: 3 }}>{text}</span>
    </div>
  </div>
);

/** Trust disclaimer footer */
export const DisclaimerFooter: React.FC<{
  text?: string;
  color?: string;
}> = ({ text = "This post may contain affiliate links", color = "rgba(255,255,255,0.35)" }) => (
  <div style={{ position: "absolute", bottom: SPACING.sm, left: 0, width: "100%", textAlign: "center" }}>
    <span style={{ fontSize: 11, color, letterSpacing: 1 }}>{text}</span>
  </div>
);

// ─── Existing utility functions ───

export function getAutoFitTitleSize(title: string, baseSize = 96): number {
  const len = (title || "").trim().length;
  if (len < 30) return baseSize;
  if (len < 60) return Math.round(baseSize * 0.85);
  if (len < 90) return Math.round(baseSize * 0.72);
  return Math.round(baseSize * 0.6);
}

export function getAutoFitCtaSize(cta: string, baseSize = 32): number {
  const len = (cta || "").trim().length;
  if (len < 12) return baseSize;
  if (len < 20) return Math.round(baseSize * 0.85);
  if (len < 30) return Math.round(baseSize * 0.72);
  return Math.max(Math.round(baseSize * 0.6), 20);
}

export function getAutoFitSiteNameSize(name: string, baseSize = 24): number {
  const len = (name || "").trim().length;
  if (len < 12) return baseSize;
  if (len < 20) return Math.round(baseSize * 0.85);
  if (len < 30) return Math.round(baseSize * 0.72);
  return Math.max(Math.round(baseSize * 0.6), 16);
}

const ACCENT_COLORS = [
  "#d4af37",
  "#c0392b",
  "#2c3e50",
  "#f39c12",
  "#8e44ad",
];

export interface TitleDecorationConfig {
  type: 0 | 1 | 2 | 3 | 4;
  accent: string;
}

export function getTitleDecorationStyle(templateNum: number): TitleDecorationConfig {
  if (templateNum % 2 !== 0) {
    return { type: -1 as any, accent: "" };
  }
  const type = ((templateNum / 2) % 5) as 0 | 1 | 2 | 3 | 4;
  const accent = ACCENT_COLORS[(templateNum / 2) % ACCENT_COLORS.length];
  return { type, accent };
}

export function applyTitleDecoration(el: HTMLElement, title: string, config: TitleDecorationConfig, titleSize: number) {
  const words = (title || "").trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return;
  if ((config.type as number) === -1 || words.length < 3) return;

  const { type, accent } = config;

  switch (type) {
    case 0: {
      const first = words[0][0];
      const rest = words[0].slice(1);
      const remaining = words.slice(1).join(" ");
      const dropSize = Math.round(titleSize * 1.6);
      el.innerHTML =
        `<span style="font-size:${dropSize}px;color:${accent};font-weight:900;line-height:0.9">${first}</span>${rest}` +
        (remaining ? ` ${remaining}` : "");
      break;
    }
    case 1: {
      let longestIdx = 0;
      words.forEach((w, i) => { if (w.length > words[longestIdx].length) longestIdx = i; });
      el.innerHTML = words
        .map((w, i) =>
          i === longestIdx
            ? `<span style="color:${accent};font-weight:900">${w}</span>`
            : w
        )
        .join(" ");
      break;
    }
    case 2: {
      el.innerHTML = `<span style="border-bottom:5px solid ${accent};padding-bottom:6px;display:inline">${words.join(" ")}</span>`;
      break;
    }
    case 3: {
      const firstWord = `<span style="font-style:italic;color:${accent};font-weight:900">${words[0]}</span>`;
      el.innerHTML = firstWord + (words.length > 1 ? " " + words.slice(1).join(" ") : "");
      break;
    }
    case 4: {
      const mid = Math.ceil(words.length / 2);
      const firstHalf = words.slice(0, mid).join(" ");
      const secondHalf = words.slice(mid).join(" ");
      el.innerHTML =
        `<span style="color:rgba(255,255,255,0.95)">${firstHalf}</span>` +
        (secondHalf ? ` <span style="color:${accent}">${secondHalf}</span>` : "");
      break;
    }
  }
}

export function getBorderElementsForTemplate(templateNum: number): React.ReactNode {
  const color = "rgba(255,255,255,0.7)";
  const gold = "rgba(212,175,55,0.6)";
  const common: React.CSSProperties = {
    position: "absolute",
    pointerEvents: "none",
    zIndex: 999,
    background: "transparent",
  };

  if (templateNum <= 33) {
    return <div style={{ ...common, inset: 18, border: `8px solid ${color}` }} />;
  }

  if (templateNum <= 66) {
    return <div style={{ ...common, inset: 16, border: `6px dashed ${color}` }} />;
  }

  return (
    <>
      <div style={{ ...common, inset: 12, border: `8px solid ${color}` }} />
      <div style={{ ...common, inset: 30, border: `3px solid ${gold}` }} />
    </>
  );
}
