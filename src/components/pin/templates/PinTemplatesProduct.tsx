import React from "react";
import type { PinTemplateProps } from "./types";
import { BadgeElement, RibbonBadge, PriceTag, DiscountBadge, SPACING, RADIUS, SHADOW } from "./templateUtils";

const imgErr = (e: React.SyntheticEvent<HTMLImageElement>) => {
  (e.target as HTMLImageElement).style.opacity = "0";
};

/* ─── 221 ─── Floating circular product on vibrant gradient with price orbit */
export const Template221: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(160deg, #6366f1, #8b5cf6)" }}>
    <div style={{ position: "absolute", top: "30%", left: "50%", transform: "translate(-50%, -50%)", width: 560, height: 560, borderRadius: "50%", border: "2px dashed rgba(255,255,255,0.15)" }} />
    <div style={{ position: "absolute", top: "30%", left: "50%", transform: "translate(-50%, -50%)", width: 440, height: 440, borderRadius: "50%", overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.3)" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: "12%", right: "15%" }}>
      <PriceTag price="$149" bg="#fff" color="#6366f1" />
    </div>
    <BadgeElement text="NEW ARRIVAL" bg="#fff" color="#6366f1" />
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: `0 ${SPACING.hero}px ${SPACING.hero}px` }}>
      <h1 style={{ fontSize: 60, lineHeight: 1.08, color: "#fff", fontWeight: 900, textAlign: "center", marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 2).map((item, i) => (
        <div key={i} style={{ textAlign: "center", fontSize: 24, color: "rgba(255,255,255,0.6)", fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>{item}</div>
      ))}
      <div style={{ display: "flex", justifyContent: "center", marginTop: SPACING.lg, marginBottom: SPACING.md }}>
        <div style={{ background: "#fff", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.hero}px` }}>
          <span style={{ fontSize: 26, color: "#6366f1", fontWeight: 800 }}>{cta}</span>
        </div>
      </div>
      <div style={{ textAlign: "center" }}>
        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 222 ─── Full-screen image with bottom drawer panel */
export const Template222: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0a0a0a" }}>
    <img src={image} onError={imgErr} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
    <BadgeElement text="PREMIUM" bg="#d4af37" color="#0a0a0a" position="top-right" />
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", background: "#fff", borderRadius: "40px 40px 0 0", padding: `${SPACING.xl}px ${SPACING.hero}px ${SPACING.hero}px` }}>
      <div style={{ width: 60, height: 5, background: "#e5e7eb", borderRadius: 3, margin: "0 auto", marginBottom: SPACING.lg }} />
      <PriceTag price="$249" bg="#0a0a0a" color="#fff" size="lg" />
      <h1 style={{ fontSize: 52, lineHeight: 1.08, color: "#0a0a0a", fontWeight: 900, marginTop: SPACING.md, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 24, color: "#6b7280", fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>• {item}</div>
      ))}
      <div style={{ background: "#0a0a0a", borderRadius: RADIUS.cardSm, padding: `${SPACING.md}px`, textAlign: "center", marginTop: SPACING.md }}>
        <span style={{ fontSize: 26, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <div style={{ textAlign: "center", marginTop: SPACING.md }}>
        <span style={{ fontSize: 13, color: "#a8a29e", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 223 ─── Circular product cutout on pastel pink */
export const Template223: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #fdf2f8, #fce7f3)" }}>
    <BadgeElement text="JUST DROPPED" bg="#db2777" color="#fff" />
    <div style={{ display: "flex", justifyContent: "center", marginTop: 100 }}>
      <div style={{ width: 520, height: 520, borderRadius: "50%", overflow: "hidden", border: "8px solid #f9a8d4", boxShadow: SHADOW.strong }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ padding: `${SPACING.xl}px ${SPACING.hero}px`, textAlign: "center" }}>
      <h1 style={{ fontSize: 56, lineHeight: 1.08, color: "#831843", fontWeight: 900, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 24, color: "#9d174d", fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>{item}</div>
      ))}
      <PriceTag price="$79" bg="#db2777" color="#fff" />
      <div style={{ marginTop: SPACING.lg }}>
        <div style={{ display: "inline-block", background: "#db2777", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.hero}px` }}>
          <span style={{ fontSize: 26, color: "#fff", fontWeight: 800 }}>{cta}</span>
        </div>
      </div>
      <div style={{ marginTop: SPACING.md }}>
        <span style={{ fontSize: 13, color: "#9d174d", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 224 ─── Bold sale banner with diagonal red corner */
export const Template224: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fafafa" }}>
    <div style={{ position: "absolute", top: -200, right: -200, width: 600, height: 600, background: "#dc2626", transform: "rotate(45deg)" }} />
    <div style={{ position: "absolute", top: 40, right: 50, zIndex: 2 }}>
      <span style={{ fontSize: 56, fontWeight: 900, color: "#fff" }}>-40%</span>
    </div>
    <div style={{ padding: `${SPACING.max}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <span style={{ fontSize: 30, fontWeight: 900, color: "#dc2626", letterSpacing: 8 }}>SALE</span>
    </div>
    <div style={{ margin: `${SPACING.md}px ${SPACING.hero}px`, height: 600, borderRadius: RADIUS.cardLg, overflow: "hidden", boxShadow: SHADOW.medium }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ padding: `${SPACING.lg}px ${SPACING.hero}px` }}>
      <h1 style={{ fontSize: 54, lineHeight: 1.08, color: "#171717", fontWeight: 900, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 24, color: "#6b7280", fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>✓ {item}</div>
      ))}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: SPACING.lg }}>
        <div style={{ background: "#dc2626", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
          <span style={{ fontSize: 26, color: "#fff", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 14, color: "#6b7280", letterSpacing: 5 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 225 ─── Ultra-minimal white — vertical accent line, wide spacing */
export const Template225: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fff" }}>
    <div style={{ position: "absolute", top: 0, left: 80, width: 1, height: 1500, background: "#e5e7eb" }} />
    <div style={{ padding: `180px 140px ${SPACING.hero}px`, display: "flex", flexDirection: "column", height: "100%" }}>
      <span style={{ fontSize: 14, color: "#a8a29e", letterSpacing: 10, marginBottom: SPACING.xxl }}>ESSENTIALS</span>
      <div style={{ width: 480, height: 520, overflow: "hidden", marginBottom: SPACING.xl, alignSelf: "center" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <h1 style={{ fontSize: 48, lineHeight: 1.1, color: "#1c1917", fontWeight: 900, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 24, color: "#78716c", fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>— {item}</div>
      ))}
      <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ border: "2px solid #1c1917", padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
          <span style={{ fontSize: 22, color: "#1c1917", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 13, color: "#a8a29e", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 226 ─── 2x2 color variants grid */
export const Template226: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fafaf9" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <span style={{ fontSize: 14, color: "#a8a29e", letterSpacing: 8, fontWeight: 700 }}>AVAILABLE IN</span>
      <h1 style={{ fontSize: 56, lineHeight: 1.08, color: "#1c1917", fontWeight: 900, marginTop: SPACING.sm }}>{title}</h1>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: SPACING.md, padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      {((items || []).slice(0, 4).length > 0 ? items!.slice(0, 4) : ["Midnight", "Blush", "Ocean", "Forest"]).map((label, i) => (
        <div key={i} style={{ borderRadius: RADIUS.cardLg, overflow: "hidden", border: "3px solid #e5e7eb" }}>
          <div style={{ height: 300, overflow: "hidden" }}>
            <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: i > 0 ? `hue-rotate(${i * 90}deg)` : "none" }} />
          </div>
          <div style={{ padding: `${SPACING.sm}px ${SPACING.md}px`, textAlign: "center" }}>
            <span style={{ fontSize: 20, fontWeight: 800, color: "#78716c", letterSpacing: 4 }}>{label}</span>
          </div>
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: SPACING.hero, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#1c1917", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#a8a29e", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 227 ─── Lookbook editorial — full-bleed image with title overlay at bottom */
export const Template227: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1e40af" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 900, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 50%, #1e40af)" }} />
    </div>
    <div style={{ position: "absolute", top: SPACING.xl, left: SPACING.hero }}>
      <span style={{ fontSize: 18, color: "#fff", fontWeight: 900, letterSpacing: 10 }}>LOOKBOOK</span>
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: `0 ${SPACING.hero}px ${SPACING.hero}px` }}>
      <h1 style={{ fontSize: 68, lineHeight: 1.06, color: "#fff", fontWeight: 900, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 24, color: "rgba(255,255,255,0.55)", fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>— {item}</div>
      ))}
      <div style={{ width: 80, height: 4, background: "#fbbf24", margin: `${SPACING.md}px 0` }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ background: "#fbbf24", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
          <span style={{ fontSize: 26, color: "#1e3a5f", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 228 ─── Unboxing reveal — layered box with product peek */
export const Template228: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fef3c7" }}>
    <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -55%)", width: 740, height: 740 }}>
      <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", height: 460, background: "#92400e", borderRadius: `0 0 ${RADIUS.cardLg}px ${RADIUS.cardLg}px`, boxShadow: SHADOW.strong }} />
      <div style={{ position: "absolute", top: 60, left: 40, right: 40, height: 420, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ position: "absolute", top: -20, left: -20, right: -20, height: 100, background: "linear-gradient(180deg, #78350f, #92400e)", borderRadius: `${RADIUS.cardLg}px ${RADIUS.cardLg}px 0 0`, transform: "perspective(200px) rotateX(8deg)", transformOrigin: "bottom" }} />
    </div>
    <div style={{ position: "absolute", top: SPACING.hero, left: SPACING.hero }}>
      <span style={{ fontSize: 15, color: "#92400e", fontWeight: 800, letterSpacing: 8 }}>UNBOXING</span>
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: `0 ${SPACING.hero}px ${SPACING.hero}px` }}>
      <h1 style={{ fontSize: 52, lineHeight: 1.08, color: "#451a03", fontWeight: 900, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 2).map((item, i) => (
        <div key={i} style={{ fontSize: 24, color: "#78350f", fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>📦 {item}</div>
      ))}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: SPACING.md }}>
        <div style={{ background: "#92400e", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
          <span style={{ fontSize: 24, color: "#fef3c7", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 14, color: "#78350f", letterSpacing: 5 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 229 ─── Product on pedestal with spotlight cone */
export const Template229: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#111" }}>
    <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 600, height: 900, background: "radial-gradient(ellipse at top, rgba(255,255,255,0.08) 0%, transparent 70%)" }} />
    <div style={{ position: "absolute", top: 140, left: "50%", transform: "translateX(-50%)", width: 480, height: 480, borderRadius: RADIUS.hero, overflow: "hidden", boxShadow: "0 40px 80px rgba(0,0,0,0.6)" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 620, left: "50%", transform: "translateX(-50%)", width: 560, height: 30, background: "linear-gradient(180deg, #333, #222)", borderRadius: "50%" }} />
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: `0 ${SPACING.hero}px ${SPACING.hero}px`, textAlign: "center" }}>
      <h1 style={{ fontSize: 56, lineHeight: 1.08, color: "#fff", fontWeight: 900, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 2).map((item, i) => (
        <div key={i} style={{ fontSize: 24, color: "#a3a3a3", fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>{item}</div>
      ))}
      <PriceTag price="$199" bg="#d4af37" color="#000" />
      <div style={{ marginTop: SPACING.lg }}>
        <div style={{ display: "inline-block", border: "2px solid #d4af37", padding: `${SPACING.sm}px ${SPACING.hero}px` }}>
          <span style={{ fontSize: 24, color: "#d4af37", fontWeight: 800 }}>{cta}</span>
        </div>
      </div>
      <div style={{ marginTop: SPACING.md }}>
        <span style={{ fontSize: 13, color: "#555", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 230 ─── Grid mosaic — 3 angles of product */
export const Template230: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#f5f5f4" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 52, lineHeight: 1.08, color: "#1c1917", fontWeight: 900, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 2).map((item, i) => (
        <div key={i} style={{ fontSize: 24, color: "#78716c", fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>{item}</div>
      ))}
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gridTemplateRows: "1fr 1fr", gap: SPACING.sm, padding: `${SPACING.md}px ${SPACING.hero}px`, height: 720 }}>
      <div style={{ gridRow: "1 / 3", borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(1.1)" }} />
      </div>
      <div style={{ borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.9)" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.hero, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#1c1917", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
        <span style={{ fontSize: 26, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#a8a29e", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 231 ─── Luxury gift box with gold ribbon */
export const Template231: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0a0a0a" }}>
    <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 80, height: 1500, background: "linear-gradient(180deg, #d4af37, #f5d060, #d4af37)" }} />
    <div style={{ position: "relative", margin: `160px ${SPACING.hero}px 0`, background: "#1a1a1a", borderRadius: RADIUS.cardLg, padding: SPACING.xxl, border: "1px solid #333" }}>
      <div style={{ width: "100%", height: 460, borderRadius: RADIUS.cardSm, overflow: "hidden", marginBottom: SPACING.lg }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <h1 style={{ fontSize: 48, lineHeight: 1.1, color: "#fff", fontWeight: 900, textAlign: "center", marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ textAlign: "center", fontSize: 24, color: "#a3a3a3", fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>✦ {item}</div>
      ))}
      <div style={{ textAlign: "center", marginTop: SPACING.md }}>
        <PriceTag price="$349" bg="#d4af37" color="#0a0a0a" />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.hero, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: SPACING.md }}>
      <div style={{ background: "#d4af37", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.hero}px` }}>
        <span style={{ fontSize: 26, color: "#0a0a0a", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#555", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 232 ─── Neon glow product on pure dark */
export const Template232: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0a0a0a" }}>
    <div style={{ position: "absolute", top: "32%", left: "50%", transform: "translate(-50%, -50%)", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(34,211,238,0.15) 0%, transparent 70%)" }} />
    <div style={{ position: "absolute", top: "32%", left: "50%", transform: "translate(-50%, -50%)", width: 440, height: 440, borderRadius: RADIUS.hero, overflow: "hidden", border: "2px solid rgba(34,211,238,0.3)", boxShadow: "0 0 60px rgba(34,211,238,0.2)" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <BadgeElement text="FEATURED" bg="#22d3ee" color="#0a0a0a" />
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: `0 ${SPACING.hero}px ${SPACING.hero}px`, textAlign: "center" }}>
      <h1 style={{ fontSize: 56, lineHeight: 1.08, color: "#fff", fontWeight: 900, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 24, color: "#666", fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>{item}</div>
      ))}
      <div style={{ display: "inline-block", border: "2px solid #22d3ee", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.hero}px`, marginTop: SPACING.md, marginBottom: SPACING.md }}>
        <span style={{ fontSize: 26, color: "#22d3ee", fontWeight: 800 }}>{cta}</span>
      </div>
      <div><span style={{ fontSize: 13, color: "#444", letterSpacing: 6 }}>{siteName}</span></div>
    </div>
  </div>
);

/* ─── 233 ─── Full-bleed magazine ad with inner frame */
export const Template233: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden" }}>
    <img src={image} onError={imgErr} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.88))" }} />
    <div style={{ position: "absolute", inset: SPACING.xl, border: "2px solid rgba(255,255,255,0.2)", pointerEvents: "none" }} />
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: `0 80px ${SPACING.hero}px` }}>
      <span style={{ fontSize: 15, color: "rgba(255,255,255,0.5)", letterSpacing: 10, fontWeight: 700 }}>ADVERTISEMENT</span>
      <h1 style={{ fontSize: 72, lineHeight: 1.04, color: "#fff", fontWeight: 900, marginTop: SPACING.sm, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 2).map((item, i) => (
        <div key={i} style={{ fontSize: 24, color: "rgba(255,255,255,0.5)", fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>{item}</div>
      ))}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: SPACING.lg }}>
        <div style={{ background: "#fff", padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
          <span style={{ fontSize: 24, color: "#000", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 234 ─── Flat lay — washed-out bg with centered sharp product */
export const Template234: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#f5f5f4" }}>
    <div style={{ position: "absolute", inset: 0 }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(245,245,244,0.78)" }} />
    </div>
    <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", padding: `0 ${SPACING.max}px` }}>
      <span style={{ fontSize: 14, color: "#78716c", letterSpacing: 10, marginBottom: SPACING.xl }}>FLAT LAY</span>
      <div style={{ width: 500, height: 500, overflow: "hidden", boxShadow: SHADOW.strong, marginBottom: SPACING.xl }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <h1 style={{ fontSize: 52, lineHeight: 1.1, color: "#1c1917", fontWeight: 900, textAlign: "center", marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 2).map((item, i) => (
        <div key={i} style={{ fontSize: 24, color: "#78716c", fontWeight: 600, marginBottom: 4, lineHeight: 1.3, textAlign: "center" }}>{item}</div>
      ))}
      <div style={{ background: "#1c1917", padding: `${SPACING.sm}px ${SPACING.hero}px`, marginTop: SPACING.lg }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#a8a29e", letterSpacing: 6, marginTop: SPACING.lg }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 235 ─── Product silhouette inside glowing circle on navy */
export const Template235: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #0f172a, #1e293b)" }}>
    <div style={{ position: "absolute", top: 100, left: "50%", transform: "translateX(-50%)", width: 640, height: 640, overflow: "hidden", borderRadius: "50%", border: "3px solid rgba(99,102,241,0.2)" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", mixBlendMode: "luminosity", opacity: 0.6 }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(99,102,241,0.3), rgba(139,92,246,0.3))" }} />
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: `0 ${SPACING.hero}px ${SPACING.hero}px`, textAlign: "center" }}>
      <h1 style={{ fontSize: 58, lineHeight: 1.08, color: "#fff", fontWeight: 900, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 24, color: "#94a3b8", fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>{item}</div>
      ))}
      <div style={{ display: "inline-block", background: "linear-gradient(135deg, #6366f1, #8b5cf6)", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.hero}px`, marginTop: SPACING.lg }}>
        <span style={{ fontSize: 26, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <div style={{ marginTop: SPACING.md }}><span style={{ fontSize: 13, color: "#475569", letterSpacing: 6 }}>{siteName}</span></div>
    </div>
  </div>
);

/* ─── 236 ─── Carousel/swipe layout with dots indicator */
export const Template236: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fff" }}>
    <div style={{ height: 820, overflow: "hidden", position: "relative" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", bottom: SPACING.md, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 8 }}>
        {[0, 1, 2, 3, 4].map(i => (
          <div key={i} style={{ width: i === 0 ? 32 : 10, height: 10, borderRadius: 5, background: i === 0 ? "#fff" : "rgba(255,255,255,0.4)" }} />
        ))}
      </div>
    </div>
    <div style={{ padding: `${SPACING.lg}px ${SPACING.hero}px` }}>
      <h1 style={{ fontSize: 52, lineHeight: 1.08, color: "#111", fontWeight: 900, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 24, color: "#6b7280", fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>✓ {item}</div>
      ))}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: SPACING.lg }}>
        <div style={{ background: "#111", borderRadius: RADIUS.cardSm, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
          <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 13, color: "#999", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 237 ─── Spec sheet card with data table */
export const Template237: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#f8fafc" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 52, lineHeight: 1.08, color: "#0f172a", fontWeight: 900, marginBottom: SPACING.md }}>{title}</h1>
    </div>
    <div style={{ margin: `0 ${SPACING.hero}px`, height: 440, borderRadius: RADIUS.cardLg, overflow: "hidden", marginBottom: SPACING.lg }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ padding: `0 ${SPACING.hero}px` }}>
      <span style={{ fontSize: 15, color: "#64748b", fontWeight: 800, letterSpacing: 6, marginBottom: SPACING.md, display: "block" }}>SPECIFICATIONS</span>
      {(items || ["Premium Cotton", "280g Weight", '12" × 8" × 4"', "4 Colors"]).slice(0, 5).map((spec, i) => (
        <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: `${SPACING.sm}px 0`, borderBottom: i < 4 ? "1px solid #e2e8f0" : "none" }}>
          <span style={{ fontSize: 24, color: "#0f172a", fontWeight: 700 }}>{spec}</span>
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: SPACING.hero, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#0f172a", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#94a3b8", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 238 ─── Gift guide — red background with ribbon and bow */
export const Template238: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#dc2626" }}>
    <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 60, height: 1500, background: "linear-gradient(180deg, #fbbf24, #f59e0b)" }} />
    <div style={{ position: "absolute", top: 20, left: "50%", transform: "translateX(-50%)", fontSize: 60 }}>🎀</div>
    <div style={{ position: "relative", margin: `130px ${SPACING.hero}px 0`, background: "#fff", borderRadius: RADIUS.cardLg, padding: SPACING.xl, boxShadow: SHADOW.strong }}>
      <div style={{ height: 440, borderRadius: RADIUS.cardSm, overflow: "hidden", marginBottom: SPACING.md }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <span style={{ fontSize: 15, color: "#dc2626", fontWeight: 800, letterSpacing: 6 }}>GIFT GUIDE</span>
      <h1 style={{ fontSize: 46, lineHeight: 1.1, color: "#1c1917", fontWeight: 900, marginTop: SPACING.sm, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 24, color: "#6b7280", fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>🎁 {item}</div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: SPACING.hero, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: SPACING.sm }}>
      <div style={{ background: "#fff", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.hero}px` }}>
        <span style={{ fontSize: 24, color: "#dc2626", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 239 ─── Window display / storefront aesthetic */
export const Template239: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#292524" }}>
    <div style={{ position: "absolute", top: SPACING.hero, left: SPACING.hero, right: SPACING.hero, bottom: SPACING.hero, border: "8px solid #44403c", borderRadius: RADIUS.hero }}>
      <div style={{ position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)", background: "#292524", padding: `0 ${SPACING.md}px` }}>
        <span style={{ fontSize: 15, color: "#a8a29e", letterSpacing: 8, fontWeight: 700 }}>SHOP WINDOW</span>
      </div>
      <div style={{ margin: SPACING.xl, height: 600, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ padding: `0 ${SPACING.xl}px` }}>
        <h1 style={{ fontSize: 52, lineHeight: 1.08, color: "#fafaf9", fontWeight: 900, marginBottom: SPACING.sm }}>{title}</h1>
        {(items || []).slice(0, 3).map((item, i) => (
          <div key={i} style={{ fontSize: 24, color: "#a8a29e", fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>{item}</div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: SPACING.lg }}>
          <div style={{ border: "2px solid #d6d3d1", padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
            <span style={{ fontSize: 22, color: "#d6d3d1", fontWeight: 800 }}>{cta}</span>
          </div>
          <span style={{ fontSize: 13, color: "#78716c", letterSpacing: 5 }}>{siteName}</span>
        </div>
      </div>
    </div>
  </div>
);

/* ─── 240 ─── Split color block — green/white with floating product */
export const Template240: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: "50%", height: "100%", background: "#059669" }} />
    <div style={{ position: "absolute", top: 0, right: 0, width: "50%", height: "100%", background: "#f0fdf4" }} />
    <div style={{ position: "absolute", top: "30%", left: "50%", transform: "translate(-50%, -50%)", width: 480, height: 480, borderRadius: RADIUS.hero, overflow: "hidden", boxShadow: SHADOW.strong, border: "6px solid #fff" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: `0 ${SPACING.hero}px ${SPACING.hero}px`, textAlign: "center" }}>
      <h1 style={{ fontSize: 56, lineHeight: 1.08, color: "#064e3b", fontWeight: 900, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 24, color: "#6b7280", fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>{item}</div>
      ))}
      <PriceTag price="$129" bg="#059669" color="#fff" />
      <div style={{ marginTop: SPACING.lg }}>
        <div style={{ display: "inline-block", background: "#064e3b", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.hero}px` }}>
          <span style={{ fontSize: 26, color: "#fff", fontWeight: 800 }}>{cta}</span>
        </div>
      </div>
      <div style={{ marginTop: SPACING.md }}>
        <span style={{ fontSize: 13, color: "#6b7280", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);
