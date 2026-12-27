import React from "react";
import type { PinTemplateProps } from "./types";
import { SPACING, RADIUS, SHADOW, SeasonalEmoji } from "./templateUtils";

const imgErr = (e: React.SyntheticEvent<HTMLImageElement>) => {
  (e.target as HTMLImageElement).style.opacity = "0";
};

/* ─── 341 ─── Autumn — full-bleed image with warm overlay and floating leaf card */
export const Template341: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden" }}>
    <img src={image} onError={imgErr} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(120,53,15,0.3) 0%, rgba(69,26,3,0.92) 60%)" }} />
    <div style={{ position: "absolute", top: SPACING.xl, left: SPACING.hero }}>
      <SeasonalEmoji emojis={["🍂", "🍁", "🌾"]} bg="rgba(251,191,36,0.15)" borderColor="rgba(251,191,36,0.3)" />
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: `0 ${SPACING.hero}px ${SPACING.hero}px` }}>
      <span style={{ fontSize: 15, color: "#fbbf24", fontWeight: 800, letterSpacing: 8 }}>AUTUMN STORY</span>
      <h1 style={{ fontSize: 68, lineHeight: 1.06, color: "#fef3c7", fontWeight: 900, marginTop: SPACING.sm, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 26, color: "rgba(254,243,199,0.65)", fontWeight: 600, marginBottom: 6, lineHeight: 1.3 }}>{item}</div>
      ))}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: SPACING.lg }}>
        <div style={{ background: "#fbbf24", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
          <span style={{ fontSize: 24, color: "#451a03", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 14, color: "#92400e", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 342 ─── Winter — split diagonal icy blue/dark with snowflake decoration */
export const Template342: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0c4a6e" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", clipPath: "polygon(0 0, 100% 0, 100% 55%, 0 75%)", overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(12,74,110,0.35)" }} />
    </div>
    <div style={{ position: "absolute", top: SPACING.xl, right: SPACING.hero }}>
      <SeasonalEmoji emojis={["❄️", "⛄", "🌨️"]} bg="rgba(103,232,249,0.12)" borderColor="rgba(103,232,249,0.25)" />
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: `0 ${SPACING.hero}px ${SPACING.hero}px` }}>
      <span style={{ fontSize: 15, color: "#67e8f9", fontWeight: 800, letterSpacing: 8 }}>WINTER EDITION</span>
      <h1 style={{ fontSize: 64, lineHeight: 1.06, color: "#ecfeff", fontWeight: 900, marginTop: SPACING.sm, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 26, color: "rgba(236,254,255,0.55)", fontWeight: 600, marginBottom: 6, lineHeight: 1.3 }}>{item}</div>
      ))}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: SPACING.lg }}>
        <div style={{ background: "#22d3ee", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
          <span style={{ fontSize: 24, color: "#0c4a6e", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 14, color: "#155e75", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 343 ─── Spring — arch-shaped image cutout with floral pastel */
export const Template343: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#f0fdf4" }}>
    <div style={{ margin: `${SPACING.hero}px auto 0`, width: 700, height: 700, borderRadius: "350px 350px 0 0", overflow: "hidden", boxShadow: SHADOW.medium }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: SPACING.xl, left: SPACING.hero }}>
      <SeasonalEmoji emojis={["🌸", "🌿", "🌷"]} bg="#dcfce7" borderColor="#bbf7d0" />
    </div>
    <div style={{ padding: `${SPACING.xl}px ${SPACING.hero}px 0`, textAlign: "center" }}>
      <span style={{ fontSize: 15, color: "#16a34a", fontWeight: 800, letterSpacing: 8 }}>SPRING REFRESH</span>
      <h1 style={{ fontSize: 60, lineHeight: 1.06, color: "#14532d", fontWeight: 900, marginTop: SPACING.sm, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 26, color: "#166534", fontWeight: 600, marginBottom: 6, lineHeight: 1.3 }}>{item}</div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#16a34a", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "#6b9e6b", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 344 ─── Summer — horizontal split with wave divider */
export const Template344: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #fff7ed, #fed7aa)" }}>
    <div style={{ height: 650, overflow: "hidden", position: "relative" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    {/* Wave divider */}
    <svg viewBox="0 0 1000 80" style={{ position: "absolute", top: 610, left: 0, width: 1000 }}>
      <path d="M0,40 Q250,0 500,40 T1000,40 L1000,80 L0,80 Z" fill="#fff7ed" />
    </svg>
    <div style={{ position: "absolute", top: SPACING.xl, right: SPACING.hero }}>
      <SeasonalEmoji emojis={["☀️", "🌴", "🏖️"]} bg="rgba(255,255,255,0.6)" borderColor="rgba(249,115,22,0.3)" />
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: `0 ${SPACING.hero}px ${SPACING.hero}px` }}>
      <span style={{ fontSize: 15, color: "#ea580c", fontWeight: 800, letterSpacing: 8 }}>SUMMER VIBES</span>
      <h1 style={{ fontSize: 62, lineHeight: 1.06, color: "#9a3412", fontWeight: 900, marginTop: SPACING.sm, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 26, color: "#c2410c", fontWeight: 600, marginBottom: 6, lineHeight: 1.3 }}>{item}</div>
      ))}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: SPACING.lg }}>
        <div style={{ background: "#f97316", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
          <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 14, color: "#c2410c", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 345 ─── Valentine's — heart-shaped image mask with pink gradient */
export const Template345: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #fdf2f8, #fbcfe8)" }}>
    <div style={{ margin: `80px auto 0`, width: 600, height: 600, clipPath: "path('M300,520 C150,520 0,400 0,250 C0,110 110,0 250,0 C290,0 300,20 300,60 C300,20 310,0 350,0 C490,0 600,110 600,250 C600,400 450,520 300,520 Z')", overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: SPACING.xl, right: SPACING.hero }}>
      <SeasonalEmoji emojis={["💕", "💝", "🌹"]} bg="rgba(236,72,153,0.1)" borderColor="rgba(236,72,153,0.25)" />
    </div>
    <div style={{ padding: `${SPACING.xl}px ${SPACING.hero}px 0`, textAlign: "center" }}>
      <span style={{ fontSize: 15, color: "#ec4899", fontWeight: 800, letterSpacing: 8 }}>VALENTINE'S</span>
      <h1 style={{ fontSize: 60, lineHeight: 1.06, color: "#831843", fontWeight: 900, marginTop: SPACING.sm, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 26, color: "#9d174d", fontWeight: 600, marginBottom: 6, lineHeight: 1.3 }}>{item}</div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#ec4899", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "#9d174d", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 346 ─── Halloween — dark with torn-edge image and orange accents */
export const Template346: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1a1a1a" }}>
    <div style={{ height: 700, overflow: "hidden", position: "relative" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.5) contrast(1.2)" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent 40%, #1a1a1a)" }} />
    </div>
    <div style={{ position: "absolute", top: SPACING.xl, left: SPACING.hero }}>
      <SeasonalEmoji emojis={["🎃", "👻", "🦇"]} bg="rgba(249,115,22,0.12)" borderColor="rgba(249,115,22,0.3)" />
    </div>
    <div style={{ position: "absolute", top: SPACING.xl, right: SPACING.hero }}>
      <div style={{ background: "#f97316", borderRadius: 50, padding: `6px ${SPACING.md}px` }}>
        <span style={{ fontSize: 14, color: "#1a1a1a", fontWeight: 900, letterSpacing: 4 }}>SPOOKY</span>
      </div>
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: `0 ${SPACING.hero}px ${SPACING.hero}px` }}>
      <span style={{ fontSize: 15, color: "#f97316", fontWeight: 800, letterSpacing: 8 }}>HALLOWEEN</span>
      <h1 style={{ fontSize: 68, lineHeight: 1.06, color: "#fed7aa", fontWeight: 900, marginTop: SPACING.sm, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 26, color: "#a3a3a3", fontWeight: 600, marginBottom: 6, lineHeight: 1.3 }}>{item}</div>
      ))}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: SPACING.lg }}>
        <div style={{ background: "#f97316", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
          <span style={{ fontSize: 24, color: "#1a1a1a", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 14, color: "#78350f", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 347 ─── Thanksgiving — centered circular image with harvest wreath feel */
export const Template347: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #fef3c7, #fde68a)" }}>
    <div style={{ display: "flex", justifyContent: "center", marginTop: 80 }}>
      <div style={{ width: 520, height: 520, borderRadius: "50%", overflow: "hidden", border: "10px solid #92400e", boxShadow: SHADOW.strong }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", top: SPACING.xl, left: SPACING.hero }}>
      <SeasonalEmoji emojis={["🦃", "🌽", "🥧"]} bg="rgba(161,98,7,0.1)" borderColor="rgba(161,98,7,0.25)" />
    </div>
    <div style={{ padding: `${SPACING.xl}px ${SPACING.hero}px 0`, textAlign: "center" }}>
      <span style={{ fontSize: 15, color: "#a16207", fontWeight: 800, letterSpacing: 8 }}>THANKSGIVING</span>
      <h1 style={{ fontSize: 60, lineHeight: 1.06, color: "#422006", fontWeight: 900, marginTop: SPACING.sm, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 26, color: "#78350f", fontWeight: 600, marginBottom: 6, lineHeight: 1.3 }}>{item}</div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#a16207", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "#92400e", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 348 ─── New Year — full dark with gold burst lines and glitter feel */
export const Template348: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0a0a0a" }}>
    <img src={image} onError={imgErr} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.15 }} />
    {/* Gold radial lines */}
    <div style={{ position: "absolute", top: "35%", left: "50%", transform: "translate(-50%, -50%)", width: 800, height: 800, background: "radial-gradient(circle, rgba(212,175,55,0.08) 0%, transparent 60%)" }} />
    <div style={{ position: "absolute", top: SPACING.xl, right: SPACING.hero }}>
      <SeasonalEmoji emojis={["🥂", "✨", "🎆"]} bg="rgba(212,175,55,0.1)" borderColor="rgba(212,175,55,0.25)" />
    </div>
    <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", textAlign: "center", width: "80%" }}>
      <span style={{ fontSize: 80, fontWeight: 900, color: "#d4af37", letterSpacing: 8 }}>2025</span>
      <h1 style={{ fontSize: 62, lineHeight: 1.06, color: "#fef3c7", fontWeight: 900, marginTop: SPACING.sm, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 26, color: "rgba(254,243,199,0.5)", fontWeight: 600, marginBottom: 6, lineHeight: 1.3 }}>{item}</div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "linear-gradient(135deg, #d4af37, #f5d060)", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#0a0a0a", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "#555", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 349 ─── Back to School — notebook ruled-line background with pencil accent */
export const Template349: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fff" }}>
    {/* Ruled lines */}
    {[...Array(20)].map((_, i) => <div key={i} style={{ position: "absolute", top: 120 + i * 68, left: 100, right: 60, height: 1, background: "#bfdbfe" }} />)}
    <div style={{ position: "absolute", top: 0, left: 80, width: 2, height: 1500, background: "#fca5a5" }} />
    <div style={{ position: "absolute", top: SPACING.xl, right: SPACING.hero }}>
      <SeasonalEmoji emojis={["📚", "✏️", "🎒"]} bg="rgba(37,99,235,0.08)" borderColor="rgba(37,99,235,0.2)" />
    </div>
    <div style={{ position: "relative", padding: `100px 120px 0 120px` }}>
      <span style={{ fontSize: 15, color: "#2563eb", fontWeight: 800, letterSpacing: 8 }}>BACK TO SCHOOL</span>
      <h1 style={{ fontSize: 60, lineHeight: 1.06, color: "#1e3a5f", fontWeight: 900, marginTop: SPACING.sm, marginBottom: SPACING.md }}>{title}</h1>
    </div>
    <div style={{ margin: `0 120px`, height: 440, borderRadius: RADIUS.cardLg, overflow: "hidden", boxShadow: SHADOW.medium }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ padding: `${SPACING.lg}px 120px` }}>
      {(items || []).slice(0, 4).map((item, i) => (
        <div key={i} style={{ fontSize: 26, color: "#1e40af", fontWeight: 600, marginBottom: 8, lineHeight: 1.3 }}>✎ {item}</div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: 120, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#2563eb", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "#3b82f6", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 350 ─── Earth Day — split left green sidebar with nature image right */
export const Template350: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: 380, height: 1500, background: "linear-gradient(180deg, #064e3b, #065f46)", display: "flex", flexDirection: "column", justifyContent: "center", padding: `0 ${SPACING.xl}px` }}>
      <SeasonalEmoji emojis={["🌍", "🌱", "♻️"]} bg="rgba(5,150,105,0.15)" borderColor="rgba(5,150,105,0.3)" />
      <span style={{ fontSize: 15, color: "#6ee7b7", fontWeight: 800, letterSpacing: 6, marginTop: SPACING.xl }}>EARTH DAY</span>
      <h1 style={{ fontSize: 52, lineHeight: 1.06, color: "#ecfdf5", fontWeight: 900, marginTop: SPACING.sm, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 24, color: "rgba(236,253,245,0.55)", fontWeight: 600, marginBottom: 6, lineHeight: 1.3 }}>{item}</div>
      ))}
      <div style={{ background: "#10b981", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px`, alignSelf: "flex-start", marginTop: SPACING.lg }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#6ee7b7", letterSpacing: 5, marginTop: SPACING.md }}>{siteName}</span>
    </div>
    <div style={{ position: "absolute", top: 0, left: 380, right: 0, height: 1500 }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
  </div>
);

/* ─── 351 ─── Mother's Day — centered bouquet image with delicate frame */
export const Template351: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #fdf2f8, #fce7f3, #fdf2f8)" }}>
    <div style={{ position: "absolute", inset: 40, border: "2px solid rgba(219,39,119,0.15)", borderRadius: RADIUS.hero, pointerEvents: "none" }} />
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", padding: `0 ${SPACING.max}px` }}>
      <SeasonalEmoji emojis={["💐", "💜", "👩"]} bg="rgba(219,39,119,0.08)" borderColor="rgba(219,39,119,0.2)" />
      <span style={{ fontSize: 15, color: "#db2777", fontWeight: 800, letterSpacing: 8, marginTop: SPACING.xl }}>MOTHER'S DAY</span>
      <h1 style={{ fontSize: 60, lineHeight: 1.06, color: "#831843", fontWeight: 900, marginTop: SPACING.sm, marginBottom: SPACING.md, textAlign: "center" }}>{title}</h1>
      <div style={{ width: 500, height: 500, borderRadius: "50%", overflow: "hidden", boxShadow: SHADOW.strong, marginBottom: SPACING.lg }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      {(items || []).slice(0, 2).map((item, i) => (
        <div key={i} style={{ fontSize: 26, color: "#9d174d", fontWeight: 600, marginBottom: 6, lineHeight: 1.3, textAlign: "center" }}>{item}</div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#db2777", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "#9d174d", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 352 ─── Black Friday — massive bold typography with image strip */
export const Template352: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0a0a0a" }}>
    <div style={{ position: "absolute", top: "50%", left: 0, width: "100%", height: 300, transform: "translateY(-50%) rotate(-3deg)", overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.5 }} />
    </div>
    <div style={{ position: "absolute", top: 80, left: SPACING.hero, right: SPACING.hero }}>
      <span style={{ fontSize: 120, fontWeight: 900, color: "#fff", lineHeight: 0.9, letterSpacing: -4 }}>BLACK</span>
      <br />
      <span style={{ fontSize: 120, fontWeight: 900, color: "#d4af37", lineHeight: 0.9, letterSpacing: -4 }}>FRIDAY</span>
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: `0 ${SPACING.hero}px ${SPACING.hero}px` }}>
      <div style={{ display: "inline-block", background: "#dc2626", borderRadius: RADIUS.button, padding: `${SPACING.xs}px ${SPACING.lg}px`, marginBottom: SPACING.md }}>
        <span style={{ fontSize: 30, color: "#fff", fontWeight: 900 }}>UP TO 70% OFF</span>
      </div>
      <h1 style={{ fontSize: 52, lineHeight: 1.08, color: "#fff", fontWeight: 900, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 26, color: "#a3a3a3", fontWeight: 600, marginBottom: 6, lineHeight: 1.3 }}>{item}</div>
      ))}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: SPACING.lg }}>
        <div style={{ background: "#d4af37", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
          <span style={{ fontSize: 24, color: "#0a0a0a", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 14, color: "#555", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 353 ─── Christmas — two-tone red/green vertical split */
export const Template353: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: "50%", height: 1500, background: "#14532d" }} />
    <div style={{ position: "absolute", top: 0, right: 0, width: "50%", height: 1500, background: "#7f1d1d" }} />
    <div style={{ position: "absolute", top: 100, left: "50%", transform: "translateX(-50%)", width: 500, height: 500, borderRadius: "50%", overflow: "hidden", border: "8px solid #fff", boxShadow: SHADOW.strong }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: SPACING.xl, left: SPACING.hero }}>
      <SeasonalEmoji emojis={["🎄", "🎅", "⭐"]} bg="rgba(255,255,255,0.1)" borderColor="rgba(255,255,255,0.2)" />
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: `0 ${SPACING.hero}px ${SPACING.hero}px`, textAlign: "center" }}>
      <span style={{ fontSize: 15, color: "#fbbf24", fontWeight: 800, letterSpacing: 8 }}>MERRY CHRISTMAS</span>
      <h1 style={{ fontSize: 62, lineHeight: 1.06, color: "#fff", fontWeight: 900, marginTop: SPACING.sm, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 26, color: "rgba(255,255,255,0.6)", fontWeight: 600, marginBottom: 6, lineHeight: 1.3 }}>{item}</div>
      ))}
      <div style={{ display: "flex", justifyContent: "center", gap: SPACING.xl, alignItems: "center", marginTop: SPACING.lg }}>
        <div style={{ background: "#dc2626", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
          <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 14, color: "#86efac", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 354 ─── Easter — three pastel eggs as image containers */
export const Template354: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #fef9c3, #e9d5ff, #dbeafe)" }}>
    <div style={{ display: "flex", justifyContent: "center", gap: SPACING.lg, marginTop: 80 }}>
      {[0, 1, 2].map(i => (
        <div key={i} style={{ width: 240, height: 320, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", overflow: "hidden", boxShadow: SHADOW.medium, border: "4px solid #fff" }}>
          <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: i > 0 ? `hue-rotate(${i * 80}deg)` : "none" }} />
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", top: SPACING.xl, right: SPACING.hero }}>
      <SeasonalEmoji emojis={["🥚", "🐣", "🌼"]} bg="rgba(124,58,237,0.06)" borderColor="rgba(124,58,237,0.15)" />
    </div>
    <div style={{ padding: `${SPACING.xl}px ${SPACING.hero}px 0`, textAlign: "center" }}>
      <span style={{ fontSize: 15, color: "#7c3aed", fontWeight: 800, letterSpacing: 8 }}>HAPPY EASTER</span>
      <h1 style={{ fontSize: 60, lineHeight: 1.06, color: "#3b0764", fontWeight: 900, marginTop: SPACING.sm, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 26, color: "#6d28d9", fontWeight: 600, marginBottom: 6, lineHeight: 1.3 }}>{item}</div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#7c3aed", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "#6d28d9", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 355 ─── St Patrick's — green arch with clover badges */
export const Template355: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#065f46" }}>
    <div style={{ margin: `${SPACING.hero}px auto 0`, width: 800, height: 700, borderRadius: "400px 400px 0 0", overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: SPACING.xl, left: SPACING.hero }}>
      <SeasonalEmoji emojis={["☘️", "🌈", "🍀"]} bg="rgba(74,222,128,0.12)" borderColor="rgba(74,222,128,0.25)" />
    </div>
    <div style={{ padding: `${SPACING.lg}px ${SPACING.hero}px 0`, textAlign: "center" }}>
      <span style={{ fontSize: 15, color: "#4ade80", fontWeight: 800, letterSpacing: 8 }}>ST. PATRICK'S</span>
      <h1 style={{ fontSize: 60, lineHeight: 1.06, color: "#ecfdf5", fontWeight: 900, marginTop: SPACING.sm, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 26, color: "#a7f3d0", fontWeight: 600, marginBottom: 6, lineHeight: 1.3 }}>{item}</div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#4ade80", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#065f46", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "#6ee7b7", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 356 ─── Fourth of July — bold stripes with star burst */
export const Template356: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1e3a5f" }}>
    {/* Stripes */}
    {[0, 1, 2, 3, 4, 5, 6].map(i => (
      <div key={i} style={{ position: "absolute", top: i * 214, left: 0, width: "100%", height: 107, background: i % 2 === 0 ? "rgba(220,38,38,0.15)" : "transparent" }} />
    ))}
    <div style={{ position: "absolute", top: 80, left: "50%", transform: "translateX(-50%)", width: 600, height: 600, borderRadius: RADIUS.hero, overflow: "hidden", boxShadow: SHADOW.strong }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: SPACING.xl, right: SPACING.hero }}>
      <SeasonalEmoji emojis={["🇺🇸", "🎆", "⭐"]} bg="rgba(220,38,38,0.15)" borderColor="rgba(220,38,38,0.25)" />
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: `0 ${SPACING.hero}px ${SPACING.hero}px`, textAlign: "center" }}>
      <span style={{ fontSize: 15, color: "#fca5a5", fontWeight: 800, letterSpacing: 8 }}>JULY 4TH</span>
      <h1 style={{ fontSize: 60, lineHeight: 1.06, color: "#fff", fontWeight: 900, marginTop: SPACING.sm, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 26, color: "rgba(255,255,255,0.5)", fontWeight: 600, marginBottom: 6, lineHeight: 1.3 }}>{item}</div>
      ))}
      <div style={{ display: "flex", justifyContent: "center", gap: SPACING.xl, alignItems: "center", marginTop: SPACING.lg }}>
        <div style={{ background: "#dc2626", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
          <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 14, color: "#93c5fd", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 357 ─── Diwali — ornate gold border with centered diamond image */
export const Template357: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #451a03, #78350f)" }}>
    <div style={{ position: "absolute", inset: 30, border: "3px solid rgba(251,191,36,0.3)", borderRadius: RADIUS.cardLg, pointerEvents: "none" }} />
    <div style={{ position: "absolute", inset: 50, border: "1px solid rgba(251,191,36,0.15)", pointerEvents: "none" }} />
    <div style={{ display: "flex", justifyContent: "center", marginTop: 100 }}>
      <div style={{ width: 500, height: 500, transform: "rotate(45deg)", overflow: "hidden", boxShadow: SHADOW.strong, border: "4px solid #d4af37" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "140%", height: "140%", objectFit: "cover", transform: "rotate(-45deg) scale(1.2)", transformOrigin: "center" }} />
      </div>
    </div>
    <div style={{ position: "absolute", top: SPACING.xl, left: SPACING.hero }}>
      <SeasonalEmoji emojis={["🪔", "✨", "🎇"]} bg="rgba(251,191,36,0.1)" borderColor="rgba(251,191,36,0.25)" />
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: `0 ${SPACING.hero}px ${SPACING.hero}px`, textAlign: "center" }}>
      <span style={{ fontSize: 15, color: "#fbbf24", fontWeight: 800, letterSpacing: 8 }}>HAPPY DIWALI</span>
      <h1 style={{ fontSize: 60, lineHeight: 1.06, color: "#fef3c7", fontWeight: 900, marginTop: SPACING.sm, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 2).map((item, i) => (
        <div key={i} style={{ fontSize: 26, color: "rgba(254,243,199,0.5)", fontWeight: 600, marginBottom: 6, lineHeight: 1.3 }}>{item}</div>
      ))}
      <div style={{ display: "flex", justifyContent: "center", gap: SPACING.xl, alignItems: "center", marginTop: SPACING.lg }}>
        <div style={{ background: "#fbbf24", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
          <span style={{ fontSize: 24, color: "#451a03", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 14, color: "#d97706", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 358 ─── Chinese New Year — red with circular medallion image */
export const Template358: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#7f1d1d" }}>
    {/* Decorative circles */}
    <div style={{ position: "absolute", top: -80, right: -80, width: 400, height: 400, borderRadius: "50%", border: "2px solid rgba(251,191,36,0.1)" }} />
    <div style={{ position: "absolute", bottom: -60, left: -60, width: 300, height: 300, borderRadius: "50%", border: "2px solid rgba(251,191,36,0.08)" }} />
    <div style={{ display: "flex", justifyContent: "center", marginTop: 80 }}>
      <div style={{ width: 480, height: 480, borderRadius: "50%", overflow: "hidden", border: "6px solid #d4af37", boxShadow: "0 0 60px rgba(212,175,55,0.3)" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", top: SPACING.xl, left: SPACING.hero }}>
      <SeasonalEmoji emojis={["🧧", "🐉", "🏮"]} bg="rgba(251,191,36,0.1)" borderColor="rgba(251,191,36,0.25)" />
    </div>
    <div style={{ padding: `${SPACING.xl}px ${SPACING.hero}px 0`, textAlign: "center" }}>
      <span style={{ fontSize: 15, color: "#fbbf24", fontWeight: 800, letterSpacing: 8 }}>LUNAR NEW YEAR</span>
      <h1 style={{ fontSize: 60, lineHeight: 1.06, color: "#fef3c7", fontWeight: 900, marginTop: SPACING.sm, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 26, color: "#fca5a5", fontWeight: 600, marginBottom: 6, lineHeight: 1.3 }}>{item}</div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#fbbf24", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#7f1d1d", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "#fca5a5", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 359 ─── Graduation — cap-shaped image cutout with navy/gold */
export const Template359: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0f172a" }}>
    <div style={{ margin: `80px ${SPACING.hero}px 0`, height: 640, clipPath: "polygon(15% 0%, 85% 0%, 100% 15%, 100% 100%, 0% 100%, 0% 15%)", overflow: "hidden", borderRadius: `0 0 ${RADIUS.cardLg}px ${RADIUS.cardLg}px` }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: SPACING.xl, left: SPACING.hero }}>
      <SeasonalEmoji emojis={["🎓", "📜", "🎉"]} bg="rgba(212,175,55,0.1)" borderColor="rgba(212,175,55,0.25)" />
    </div>
    <div style={{ padding: `${SPACING.xl}px ${SPACING.hero}px 0` }}>
      <span style={{ fontSize: 15, color: "#d4af37", fontWeight: 800, letterSpacing: 8 }}>GRADUATION</span>
      <h1 style={{ fontSize: 60, lineHeight: 1.06, color: "#fff", fontWeight: 900, marginTop: SPACING.sm, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 26, color: "#94a3b8", fontWeight: 600, marginBottom: 6, lineHeight: 1.3 }}>{item}</div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#d4af37", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#0f172a", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "#64748b", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 360 ─── Wedding — elegant white with gold accent frame and centered image */
export const Template360: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #fff, #faf5f0, #fff)" }}>
    <div style={{ position: "absolute", inset: 30, border: "1px solid rgba(212,175,55,0.3)", pointerEvents: "none" }} />
    <div style={{ position: "absolute", inset: 45, border: "1px solid rgba(212,175,55,0.15)", pointerEvents: "none" }} />
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", padding: `0 ${SPACING.max}px` }}>
      <SeasonalEmoji emojis={["💒", "💍", "🕊️"]} bg="rgba(212,175,55,0.06)" borderColor="rgba(212,175,55,0.15)" />
      <span style={{ fontSize: 15, color: "#d4af37", fontWeight: 800, letterSpacing: 8, marginTop: SPACING.lg }}>WEDDING</span>
      <h1 style={{ fontSize: 60, lineHeight: 1.06, color: "#1c1917", fontWeight: 900, marginTop: SPACING.sm, marginBottom: SPACING.md, textAlign: "center" }}>{title}</h1>
      <div style={{ width: 600, height: 500, overflow: "hidden", boxShadow: SHADOW.medium, marginBottom: SPACING.lg }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      {(items || []).slice(0, 2).map((item, i) => (
        <div key={i} style={{ fontSize: 26, color: "#78716c", fontWeight: 600, marginBottom: 6, lineHeight: 1.3, textAlign: "center" }}>{item}</div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#d4af37", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "#a8a29e", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);
