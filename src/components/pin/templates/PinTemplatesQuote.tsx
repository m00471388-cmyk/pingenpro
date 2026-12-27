import React from "react";
import type { PinTemplateProps } from "./types";
import { SPACING, RADIUS, SHADOW } from "./templateUtils";

/* ─── 241 ─── Warm gradient with gold divider and quote mark */
export const Template241: React.FC<PinTemplateProps> = ({ title, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #fefce8, #fef9c3, #fef3c7)" }}>
    <div style={{ position: "absolute", top: 80, left: 60, fontSize: 420, color: "rgba(202,138,4,0.06)", fontWeight: 900, lineHeight: 0.7, pointerEvents: "none" }}>"</div>
    <div style={{ position: "absolute", top: SPACING.xl, left: SPACING.hero }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#ca8a04", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px` }}>
        <span style={{ fontSize: 14 }}>✨</span>
        <span style={{ fontSize: 13, color: "#fff", fontWeight: 800 }}>INSPIRATION</span>
      </div>
    </div>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: `0 100px` }}>
      <h1 style={{ fontSize: 80, lineHeight: 1.1, color: "#1c1917", fontWeight: 900, textAlign: "center", marginBottom: SPACING.xxl }}>{title}</h1>
      <div style={{ width: 140, height: 4, background: "linear-gradient(90deg, transparent, #ca8a04, transparent)", marginBottom: SPACING.xl }} />
      <div style={{ background: "#ca8a04", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "rgba(161,98,7,0.4)", letterSpacing: 8, marginTop: SPACING.xl }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 242 ─── Ethereal mesh gradient with floating orbs */
export const Template242: React.FC<PinTemplateProps> = ({ title, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(135deg, #fce7f3, #e9d5ff 50%, #dbeafe)" }}>
    <div style={{ position: "absolute", top: 150, right: 60, width: 360, height: 360, borderRadius: "50%", background: "rgba(236,72,153,0.06)" }} />
    <div style={{ position: "absolute", bottom: 250, left: 40, width: 240, height: 240, borderRadius: "50%", background: "rgba(139,92,246,0.05)" }} />
    <div style={{ position: "absolute", top: SPACING.xl, right: SPACING.hero }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(168,85,247,0.15)", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, border: "1px solid rgba(168,85,247,0.25)" }}>
        <span style={{ fontSize: 14 }}>💜</span>
        <span style={{ fontSize: 13, color: "#7c3aed", fontWeight: 800 }}>QUOTE</span>
      </div>
    </div>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: `0 100px` }}>
      <span style={{ fontSize: 180, color: "rgba(168,85,247,0.1)", fontWeight: 300, lineHeight: 0.5, marginBottom: SPACING.lg }}>"</span>
      <h1 style={{ fontSize: 72, lineHeight: 1.12, color: "#581c87", fontWeight: 900, textAlign: "center", marginBottom: SPACING.xxl }}>{title}</h1>
      <div style={{ background: "rgba(168,85,247,0.12)", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.xxl}px`, border: "1px solid rgba(168,85,247,0.2)" }}>
        <span style={{ fontSize: 22, color: "#7c3aed", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 12, color: "rgba(124,58,237,0.35)", letterSpacing: 8, marginTop: SPACING.lg }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 243 ─── Dark moody with thin gold border frames */
export const Template243: React.FC<PinTemplateProps> = ({ title, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0a0a0a" }}>
    <div style={{ position: "absolute", inset: 50, border: "1px solid rgba(212,175,55,0.12)" }} />
    <div style={{ position: "absolute", inset: 80, border: "1px solid rgba(212,175,55,0.06)" }} />
    <div style={{ position: "absolute", top: SPACING.xl, left: SPACING.hero }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(212,175,55,0.15)", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, border: "1px solid rgba(212,175,55,0.25)" }}>
        <span style={{ fontSize: 14 }}>👑</span>
        <span style={{ fontSize: 13, color: "#d4af37", fontWeight: 800 }}>ROYAL</span>
      </div>
    </div>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: `0 130px` }}>
      <div style={{ width: 80, height: 2, background: "#d4af37", marginBottom: SPACING.xxl }} />
      <h1 style={{ fontSize: 68, lineHeight: 1.12, color: "#e5e5e5", fontWeight: 900, textAlign: "center", marginBottom: SPACING.xxl }}>{title}</h1>
      <div style={{ width: 80, height: 2, background: "#d4af37", marginBottom: SPACING.xl }} />
      <div style={{ border: "1px solid #d4af37", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
        <span style={{ fontSize: 20, color: "#d4af37", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 12, color: "rgba(212,175,55,0.35)", letterSpacing: 10, marginTop: SPACING.lg }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 244 ─── Earth tones with tiny circular portrait */
export const Template244: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => {
  const imgErr = (e: React.SyntheticEvent<HTMLImageElement>) => { (e.target as HTMLImageElement).style.opacity = "0"; };
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #fef3c7, #fde68a 50%, #fef3c7)" }}>
      <div style={{ position: "absolute", top: SPACING.xl, right: SPACING.hero }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#92400e", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px` }}>
          <span style={{ fontSize: 14 }}>🌿</span>
          <span style={{ fontSize: 13, color: "#fef3c7", fontWeight: 800 }}>WISDOM</span>
        </div>
      </div>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: `0 100px` }}>
        <div style={{ width: 140, height: 140, borderRadius: "50%", overflow: "hidden", border: "4px solid rgba(146,64,14,0.25)", marginBottom: SPACING.xl }}>
          <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <span style={{ fontSize: 110, color: "rgba(146,64,14,0.12)", fontWeight: 300, lineHeight: 0.6, marginBottom: SPACING.sm }}>"</span>
        <h1 style={{ fontSize: 64, lineHeight: 1.12, color: "#451a03", fontWeight: 900, textAlign: "center", marginBottom: SPACING.xl }}>{title}</h1>
        <div style={{ background: "#92400e", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
          <span style={{ fontSize: 22, color: "#fef3c7", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 12, color: "rgba(120,53,15,0.35)", letterSpacing: 8, marginTop: SPACING.lg }}>{siteName}</span>
      </div>
    </div>
  );
};

/* ─── 245 ─── Speech bubble on dark image */
export const Template245: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => {
  const imgErr = (e: React.SyntheticEvent<HTMLImageElement>) => { (e.target as HTMLImageElement).style.opacity = "0"; };
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.6)" }} />
      <div style={{ position: "absolute", top: SPACING.xl, left: SPACING.hero }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.2)", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, border: "1px solid rgba(255,255,255,0.3)" }}>
          <span style={{ fontSize: 14 }}>💬</span>
          <span style={{ fontSize: 13, color: "#fff", fontWeight: 800 }}>QUOTE</span>
        </div>
      </div>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: `0 ${SPACING.hero}px` }}>
        <div style={{ background: "#fff", borderRadius: RADIUS.hero, padding: `${SPACING.xl}px ${SPACING.xxl}px`, maxWidth: 860, position: "relative", boxShadow: SHADOW.strong }}>
          <div style={{ position: "absolute", bottom: -28, left: 100, width: 0, height: 0, borderLeft: "28px solid transparent", borderRight: "28px solid transparent", borderTop: "28px solid #fff" }} />
          <h1 style={{ fontSize: 56, lineHeight: 1.15, color: "#1c1917", fontWeight: 900, textAlign: "center" }}>{title}</h1>
        </div>
        <div style={{ marginTop: 60, background: "rgba(255,255,255,0.12)", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.xxl}px`, border: "2px solid rgba(255,255,255,0.25)" }}>
          <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", letterSpacing: 8, marginTop: SPACING.lg }}>{siteName}</span>
      </div>
    </div>
  );
};

/* ─── 246 ─── Vertical text running sideways on dark */
export const Template246: React.FC<PinTemplateProps> = ({ title, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0f172a" }}>
    <div style={{ position: "absolute", top: SPACING.xl, right: SPACING.hero }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(226,232,240,0.1)", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, border: "1px solid rgba(226,232,240,0.2)" }}>
        <span style={{ fontSize: 14 }}>🔤</span>
        <span style={{ fontSize: 13, color: "#94a3b8", fontWeight: 800 }}>TYPOGRAPHY</span>
      </div>
    </div>
    <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%) rotate(-90deg)", whiteSpace: "nowrap" }}>
      <h1 style={{ fontSize: 120, color: "#e2e8f0", fontWeight: 900, letterSpacing: -4 }}>{title}</h1>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.hero, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ border: "2px solid #64748b", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
        <span style={{ fontSize: 22, color: "#e2e8f0", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 12, color: "#475569", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 247 ─── Typewriter monospace on paper texture */
export const Template247: React.FC<PinTemplateProps> = ({ title, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#faf8f1" }}>
    {[...Array(30)].map((_, i) => <div key={i} style={{ position: "absolute", top: i * 50, left: 0, width: "100%", height: 1, background: "rgba(180,160,130,0.12)" }} />)}
    <div style={{ position: "absolute", top: 0, left: 100, width: 1, height: 1500, background: "rgba(220,38,38,0.15)" }} />
    <div style={{ position: "absolute", top: SPACING.xl, left: SPACING.hero }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#1c1917", padding: `${SPACING.xs}px ${SPACING.md}px` }}>
        <span style={{ fontSize: 14 }}>⌨️</span>
        <span style={{ fontSize: 13, color: "#faf8f1", fontWeight: 800, fontFamily: "monospace" }}>TYPEWRITER</span>
      </div>
    </div>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", padding: `0 140px` }}>
      <h1 style={{ fontSize: 56, lineHeight: 1.5, color: "#1c1917", fontWeight: 700, fontFamily: "monospace" }}>{title}</h1>
      <div style={{ marginTop: SPACING.xxl }}>
        <div style={{ display: "inline-block", background: "#1c1917", padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
          <span style={{ fontSize: 20, color: "#faf8f1", fontWeight: 800, fontFamily: "monospace" }}>{cta}</span>
        </div>
      </div>
      <span style={{ fontSize: 12, color: "rgba(0,0,0,0.25)", letterSpacing: 6, marginTop: SPACING.lg, fontFamily: "monospace" }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 248 ─── Neon text on dark gradient */
export const Template248: React.FC<PinTemplateProps> = ({ title, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #0a0a0a, #1a1a2e)" }}>
    <div style={{ position: "absolute", top: SPACING.xl, left: SPACING.hero }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(34,211,238,0.1)", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, border: "1px solid rgba(34,211,238,0.3)" }}>
        <span style={{ fontSize: 14 }}>💎</span>
        <span style={{ fontSize: 13, color: "#22d3ee", fontWeight: 800 }}>NEON</span>
      </div>
    </div>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: `0 100px` }}>
      <h1 style={{ fontSize: 80, lineHeight: 1.08, color: "#22d3ee", fontWeight: 900, textAlign: "center", textShadow: "0 0 40px rgba(34,211,238,0.4), 0 0 80px rgba(34,211,238,0.2)", marginBottom: SPACING.xxl }}>{title}</h1>
      <div style={{ width: 120, height: 3, background: "#22d3ee", boxShadow: "0 0 20px rgba(34,211,238,0.5)", marginBottom: SPACING.xl }} />
      <div style={{ border: "2px solid #22d3ee", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.xxl}px`, boxShadow: "0 0 20px rgba(34,211,238,0.2)" }}>
        <span style={{ fontSize: 22, color: "#22d3ee", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 12, color: "rgba(34,211,238,0.3)", letterSpacing: 8, marginTop: SPACING.xl }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 249 ─── Watercolor splash pastels */
export const Template249: React.FC<PinTemplateProps> = ({ title, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fafafa" }}>
    <div style={{ position: "absolute", top: 100, left: -100, width: 600, height: 600, borderRadius: "50%", background: "rgba(244,114,182,0.08)" }} />
    <div style={{ position: "absolute", bottom: 100, right: -80, width: 500, height: 500, borderRadius: "50%", background: "rgba(96,165,250,0.07)" }} />
    <div style={{ position: "absolute", top: 500, left: 300, width: 300, height: 300, borderRadius: "50%", background: "rgba(74,222,128,0.06)" }} />
    <div style={{ position: "absolute", top: SPACING.xl, right: SPACING.hero }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#111827", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px` }}>
        <span style={{ fontSize: 14 }}>🎨</span>
        <span style={{ fontSize: 13, color: "#fff", fontWeight: 800 }}>ARTFUL</span>
      </div>
    </div>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: `0 120px` }}>
      <div style={{ fontSize: 160, color: "rgba(209,213,219,0.4)", fontWeight: 300, lineHeight: 0.5, marginBottom: SPACING.lg }}>"</div>
      <h1 style={{ fontSize: 64, lineHeight: 1.12, color: "#111827", fontWeight: 900, textAlign: "center", marginBottom: SPACING.xxl }}>{title}</h1>
      <div style={{ background: "#111827", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 12, color: "rgba(156,163,175,0.5)", letterSpacing: 8, marginTop: SPACING.lg }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 250 ─── Brutalist black/white bold blocks */
export const Template250: React.FC<PinTemplateProps> = ({ title, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fff" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: 400, height: 500, background: "#000" }} />
    <div style={{ position: "absolute", bottom: 0, right: 0, width: 500, height: 400, background: "#000" }} />
    <div style={{ position: "absolute", top: SPACING.xl, right: SPACING.hero, zIndex: 5 }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#fff", borderRadius: 0, padding: `${SPACING.xs}px ${SPACING.md}px`, border: "2px solid #000" }}>
        <span style={{ fontSize: 14 }}>⬛</span>
        <span style={{ fontSize: 13, color: "#000", fontWeight: 900 }}>BOLD</span>
      </div>
    </div>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: `0 100px` }}>
      <h1 style={{ fontSize: 88, lineHeight: 1.04, color: "#000", fontWeight: 900, textAlign: "center", mixBlendMode: "difference", marginBottom: SPACING.hero }}>{title}</h1>
      <div style={{ background: "#000", padding: `${SPACING.md}px ${SPACING.hero}px`, mixBlendMode: "difference" }}>
        <span style={{ fontSize: 26, color: "#fff", fontWeight: 900 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 12, color: "rgba(0,0,0,0.2)", letterSpacing: 10, marginTop: SPACING.xl, mixBlendMode: "difference" }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 251 ─── Stacked word-per-line pyramid on purple */
export const Template251: React.FC<PinTemplateProps> = ({ title, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #fdf4ff, #f5d0fe)" }}>
    <div style={{ position: "absolute", top: SPACING.xl, left: SPACING.hero }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#a855f7", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px` }}>
        <span style={{ fontSize: 14 }}>📐</span>
        <span style={{ fontSize: 13, color: "#fff", fontWeight: 800 }}>PYRAMID</span>
      </div>
    </div>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: `0 60px` }}>
      {(title || "").split(/\s+/).slice(0, 6).map((word, i) => (
        <span key={i} style={{ fontSize: Math.max(100 - i * 12, 40), color: "#581c87", fontWeight: 900, lineHeight: 1.15, textAlign: "center", display: "block" }}>{word}</span>
      ))}
      <div style={{ marginTop: SPACING.hero }}>
        <div style={{ background: "#a855f7", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
          <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
        </div>
      </div>
      <span style={{ fontSize: 12, color: "rgba(126,34,206,0.35)", letterSpacing: 8, marginTop: SPACING.lg }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 252 ─── Circular rings on dark teal */
export const Template252: React.FC<PinTemplateProps> = ({ title, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#042f2e" }}>
    <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 700, height: 700, borderRadius: "50%", border: "2px solid rgba(94,234,212,0.15)" }} />
    <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 500, height: 500, borderRadius: "50%", border: "1px solid rgba(94,234,212,0.08)" }} />
    <div style={{ position: "absolute", top: SPACING.xl, left: SPACING.hero }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#14b8a6", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px` }}>
        <span style={{ fontSize: 14 }}>🌊</span>
        <span style={{ fontSize: 13, color: "#042f2e", fontWeight: 800 }}>ZEN</span>
      </div>
    </div>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: `0 140px` }}>
      <h1 style={{ fontSize: 64, lineHeight: 1.15, color: "#ccfbf1", fontWeight: 900, textAlign: "center", marginBottom: SPACING.xxl }}>{title}</h1>
      <div style={{ background: "#14b8a6", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
        <span style={{ fontSize: 22, color: "#042f2e", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 12, color: "rgba(94,234,212,0.3)", letterSpacing: 8, marginTop: SPACING.lg }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 253 ─── Retro vintage poster with ornaments */
export const Template253: React.FC<PinTemplateProps> = ({ title, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fef3c7" }}>
    <div style={{ position: "absolute", inset: 40, border: "4px double #92400e" }} />
    <div style={{ position: "absolute", inset: 60, border: "1px solid rgba(146,64,14,0.2)" }} />
    <div style={{ position: "absolute", top: SPACING.xl + 40, left: SPACING.hero }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#92400e", padding: `${SPACING.xs}px ${SPACING.md}px` }}>
        <span style={{ fontSize: 14 }}>🏛️</span>
        <span style={{ fontSize: 13, color: "#fef3c7", fontWeight: 800 }}>VINTAGE</span>
      </div>
    </div>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: `0 120px` }}>
      <span style={{ fontSize: 14, color: "#92400e", fontWeight: 800, letterSpacing: 12, marginBottom: SPACING.lg }}>★ EST. 2024 ★</span>
      <h1 style={{ fontSize: 72, lineHeight: 1.08, color: "#451a03", fontWeight: 900, textAlign: "center", marginBottom: SPACING.lg }}>{title}</h1>
      <span style={{ fontSize: 14, color: "#92400e", letterSpacing: 8, marginBottom: SPACING.xxl }}>✦ ✦ ✦</span>
      <div style={{ border: "2px solid #92400e", padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
        <span style={{ fontSize: 22, color: "#92400e", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 12, color: "rgba(146,64,14,0.4)", letterSpacing: 8, marginTop: SPACING.lg }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 254 ─── Japanese minimalism (ma) with asymmetric space */
export const Template254: React.FC<PinTemplateProps> = ({ title, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fafaf9" }}>
    <div style={{ position: "absolute", top: 200, right: 100, width: 1, height: 400, background: "#d6d3d1" }} />
    <div style={{ position: "absolute", top: SPACING.xl, right: SPACING.hero }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#1c1917", padding: `${SPACING.xs}px ${SPACING.md}px` }}>
        <span style={{ fontSize: 14 }}>🍃</span>
        <span style={{ fontSize: 13, color: "#fafaf9", fontWeight: 800 }}>MINIMAL</span>
      </div>
    </div>
    <div style={{ position: "absolute", bottom: 400, left: 0, width: "100%", padding: `0 120px 0 200px` }}>
      <h1 style={{ fontSize: 56, lineHeight: 1.3, color: "#1c1917", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ position: "absolute", bottom: 200, left: 200 }}>
      <div style={{ width: 40, height: 2, background: "#1c1917", marginBottom: SPACING.lg }} />
      <div style={{ display: "inline-block", border: "1px solid #1c1917", padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 18, color: "#1c1917", fontWeight: 700 }}>{cta}</span>
      </div>
      <div style={{ marginTop: SPACING.lg }}>
        <span style={{ fontSize: 11, color: "#a8a29e", letterSpacing: 10 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 255 ─── Chalkboard texture with chalk text */
export const Template255: React.FC<PinTemplateProps> = ({ title, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1a2332" }}>
    <div style={{ position: "absolute", inset: 40, border: "3px solid rgba(255,255,255,0.1)", borderRadius: RADIUS.cardSm }} />
    <div style={{ position: "absolute", top: SPACING.xl + 40, left: SPACING.hero }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, border: "1px solid rgba(255,255,255,0.2)", padding: `${SPACING.xs}px ${SPACING.md}px`, borderRadius: 50 }}>
        <span style={{ fontSize: 14 }}>✏️</span>
        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", fontWeight: 800 }}>CHALK TALK</span>
      </div>
    </div>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: `0 120px` }}>
      <h1 style={{ fontSize: 68, lineHeight: 1.12, color: "rgba(255,255,255,0.85)", fontWeight: 900, textAlign: "center", marginBottom: SPACING.xxl }}>{title}</h1>
      <div style={{ width: 100, height: 3, background: "rgba(255,255,255,0.2)", marginBottom: SPACING.xl }} />
      <div style={{ border: "2px solid rgba(255,255,255,0.3)", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
        <span style={{ fontSize: 22, color: "rgba(255,255,255,0.8)", fontWeight: 700 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 12, color: "rgba(255,255,255,0.15)", letterSpacing: 8, marginTop: SPACING.lg }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 256 ─── Torn paper reveal */
export const Template256: React.FC<PinTemplateProps> = ({ title, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0f172a" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 300, background: "#fff", clipPath: "polygon(0 0, 100% 0, 100% 70%, 80% 85%, 60% 75%, 40% 90%, 20% 78%, 0 95%)" }} />
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", height: 300, background: "#fff", clipPath: "polygon(0 30%, 20% 15%, 40% 25%, 60% 10%, 80% 22%, 100% 5%, 100% 100%, 0 100%)" }} />
    <div style={{ position: "absolute", top: SPACING.lg, left: SPACING.hero, zIndex: 5 }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#0f172a", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px` }}>
        <span style={{ fontSize: 14 }}>📄</span>
        <span style={{ fontSize: 13, color: "#e2e8f0", fontWeight: 800 }}>REVEAL</span>
      </div>
    </div>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: `0 120px` }}>
      <h1 style={{ fontSize: 72, lineHeight: 1.1, color: "#e2e8f0", fontWeight: 900, textAlign: "center", marginBottom: SPACING.xxl }}>{title}</h1>
      <div style={{ background: "#e2e8f0", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
        <span style={{ fontSize: 22, color: "#0f172a", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 12, color: "rgba(226,232,240,0.3)", letterSpacing: 8, marginTop: SPACING.lg }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 257 ─── Gradient text on white */
export const Template257: React.FC<PinTemplateProps> = ({ title, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fff" }}>
    <div style={{ position: "absolute", top: SPACING.xl, right: SPACING.hero }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "linear-gradient(135deg, #f43f5e, #8b5cf6)", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px` }}>
        <span style={{ fontSize: 14 }}>🌈</span>
        <span style={{ fontSize: 13, color: "#fff", fontWeight: 800 }}>GRADIENT</span>
      </div>
    </div>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: `0 100px` }}>
      <h1 style={{ fontSize: 80, lineHeight: 1.08, fontWeight: 900, textAlign: "center", marginBottom: SPACING.xxl, background: "linear-gradient(135deg, #f43f5e, #8b5cf6, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{title}</h1>
      <div style={{ width: 100, height: 4, background: "linear-gradient(90deg, #f43f5e, #3b82f6)", marginBottom: SPACING.xl }} />
      <div style={{ background: "linear-gradient(135deg, #f43f5e, #8b5cf6)", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 12, color: "rgba(0,0,0,0.15)", letterSpacing: 8, marginTop: SPACING.xl }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 258 ─── Stone/concrete texture minimalism */
export const Template258: React.FC<PinTemplateProps> = ({ title, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#78716c" }}>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg, rgba(120,113,108,0.8), rgba(168,162,158,0.5), rgba(120,113,108,0.9))" }} />
    <div style={{ position: "absolute", top: SPACING.xl, left: SPACING.hero, zIndex: 5 }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.2)", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, border: "1px solid rgba(255,255,255,0.3)" }}>
        <span style={{ fontSize: 14 }}>🪨</span>
        <span style={{ fontSize: 13, color: "#fff", fontWeight: 800 }}>STONE</span>
      </div>
    </div>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: `0 ${SPACING.hero}px 200px` }}>
      <div style={{ width: 60, height: 3, background: "#fff", marginBottom: SPACING.xl }} />
      <h1 style={{ fontSize: 72, lineHeight: 1.08, color: "#fff", fontWeight: 900, textShadow: "0 2px 20px rgba(0,0,0,0.3)", marginBottom: SPACING.xxl }}>{title}</h1>
      <div style={{ border: "2px solid #fff", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.xxl}px`, alignSelf: "flex-start" }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", letterSpacing: 8, marginTop: SPACING.lg }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 259 ─── Newspaper editorial with double rules */
export const Template259: React.FC<PinTemplateProps> = ({ title, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#faf5f0" }}>
    <div style={{ position: "absolute", top: 60, left: 60, right: 60 }}>
      <div style={{ height: 4, background: "#1c1917" }} />
      <div style={{ height: 2, background: "#1c1917", marginTop: 4 }} />
    </div>
    <div style={{ position: "absolute", bottom: 60, left: 60, right: 60 }}>
      <div style={{ height: 2, background: "#1c1917" }} />
      <div style={{ height: 4, background: "#1c1917", marginTop: 4 }} />
    </div>
    <div style={{ position: "absolute", top: 80, right: 80 }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#1c1917", padding: `${SPACING.xs}px ${SPACING.md}px` }}>
        <span style={{ fontSize: 14 }}>📰</span>
        <span style={{ fontSize: 13, color: "#faf5f0", fontWeight: 800 }}>EDITORIAL</span>
      </div>
    </div>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: `0 120px` }}>
      <h1 style={{ fontSize: 68, lineHeight: 1.1, color: "#1c1917", fontWeight: 900, textAlign: "center", fontStyle: "italic", marginBottom: SPACING.xxl }}>{title}</h1>
      <div style={{ background: "#1c1917", padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
        <span style={{ fontSize: 20, color: "#faf5f0", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 12, color: "rgba(0,0,0,0.2)", letterSpacing: 8, marginTop: SPACING.lg }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 260 ─── Rose gold on dark with thin frame */
export const Template260: React.FC<PinTemplateProps> = ({ title, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1a1a1a" }}>
    <div style={{ position: "absolute", inset: 60, border: "1px solid rgba(244,114,182,0.15)" }} />
    <div style={{ position: "absolute", top: SPACING.xl, left: SPACING.hero }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(244,114,182,0.15)", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, border: "1px solid rgba(244,114,182,0.25)" }}>
        <span style={{ fontSize: 14 }}>🌹</span>
        <span style={{ fontSize: 13, color: "#f472b6", fontWeight: 800 }}>ROSÉ</span>
      </div>
    </div>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: `0 120px` }}>
      <div style={{ width: 80, height: 2, background: "linear-gradient(90deg, transparent, #f472b6, transparent)", marginBottom: SPACING.xxl }} />
      <h1 style={{ fontSize: 68, lineHeight: 1.12, color: "#fda4af", fontWeight: 900, textAlign: "center", marginBottom: SPACING.xxl }}>{title}</h1>
      <div style={{ width: 80, height: 2, background: "linear-gradient(90deg, transparent, #f472b6, transparent)", marginBottom: SPACING.xl }} />
      <div style={{ border: "1px solid #f472b6", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
        <span style={{ fontSize: 20, color: "#f472b6", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 12, color: "rgba(244,114,182,0.25)", letterSpacing: 8, marginTop: SPACING.lg }}>{siteName}</span>
    </div>
  </div>
);
