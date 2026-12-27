import React from "react";
import type { PinTemplateProps } from "./types";
import { SPACING, RADIUS, SHADOW } from "./templateUtils";

const imgErr = (e: React.SyntheticEvent<HTMLImageElement>) => {
  (e.target as HTMLImageElement).style.opacity = "0";
};
const dItems = (items: string[] | undefined, fallbacks: string[]) => items?.length ? items : fallbacks;

/* ─── 261 ─── Left accent bar + numbered step cards with icons */
export const Template261: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#f0fdf4" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: 14, height: 1500, background: "linear-gradient(180deg, #16a34a, #15803d)" }} />
    <div style={{ padding: `${SPACING.xxl}px ${SPACING.hero}px ${SPACING.md}px 80px` }}>
      <div style={{ display: "flex", alignItems: "center", gap: SPACING.sm, marginBottom: SPACING.sm }}>
        <div style={{ background: "#16a34a", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px` }}>
          <span style={{ fontSize: 13, color: "#fff", fontWeight: 900 }}>📋 STEP BY STEP</span>
        </div>
      </div>
      <h1 style={{ fontSize: 56, lineHeight: 1.06, color: "#14532d", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ padding: `${SPACING.sm}px ${SPACING.hero}px ${SPACING.sm}px 80px`, display: "flex", flexDirection: "column", gap: SPACING.sm }}>
      {dItems(items, ["Plan your approach 📝", "Gather resources 🔍", "Take action ⚡", "Review results 📊"]).slice(0, 4).map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: SPACING.md, background: "#fff", borderRadius: RADIUS.cardSm, padding: `${SPACING.md}px ${SPACING.lg}px`, border: "1px solid #bbf7d0", boxShadow: SHADOW.subtle }}>
          <div style={{ width: 52, height: 52, borderRadius: "50%", background: "#16a34a", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 4px 12px rgba(22,163,74,0.3)" }}>
            <span style={{ fontSize: 24, color: "#fff", fontWeight: 900 }}>{i + 1}</span>
          </div>
          <span style={{ fontSize: 26, color: "#166534", fontWeight: 700 }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px ${SPACING.md}px 80px` }}>
      <div style={{ width: "100%", height: 300, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: 80, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#16a34a", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#6b7280", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 262 ─── 2x2 icon grid with emoji headers */
export const Template262: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#eff6ff" }}>
    <div style={{ padding: `${SPACING.xxl}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <div style={{ display: "flex", gap: SPACING.sm, marginBottom: SPACING.sm }}>
        <div style={{ background: "#2563eb", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px` }}>
          <span style={{ fontSize: 13, color: "#fff", fontWeight: 900 }}>💡 QUICK TIPS</span>
        </div>
      </div>
      <h1 style={{ fontSize: 54, lineHeight: 1.06, color: "#1e3a5f", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: SPACING.md, padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      {dItems(items, ["Start small 🌱", "Stay consistent 🎯", "Track progress 📈", "Celebrate wins 🎉"]).slice(0, 4).map((item, i) => (
        <div key={i} style={{ background: "#fff", borderRadius: RADIUS.cardLg, padding: `${SPACING.xl}px ${SPACING.lg}px`, textAlign: "center", border: "1px solid #dbeafe", boxShadow: SHADOW.subtle }}>
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: ["#dbeafe", "#fce7f3", "#dcfce7", "#fef9c3"][i], display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto", marginBottom: SPACING.md }}>
            <span style={{ fontSize: 32 }}>{["💡", "⚡", "🎯", "✨"][i]}</span>
          </div>
          <span style={{ fontSize: 24, color: "#1e40af", fontWeight: 700 }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ width: "100%", height: 340, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#2563eb", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#6b7280", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 263 ─── Accordion/expandable card stack with image header */
export const Template263: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fefce8" }}>
    <div style={{ height: 400, overflow: "hidden", position: "relative" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent 40%, #fefce8)" }} />
      <div style={{ position: "absolute", top: SPACING.lg, left: SPACING.lg }}>
        <div style={{ background: "#eab308", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px` }}>
          <span style={{ fontSize: 13, color: "#fff", fontWeight: 900 }}>⭐ PRO TIPS</span>
        </div>
      </div>
    </div>
    <div style={{ padding: `0 ${SPACING.hero}px` }}>
      <h1 style={{ fontSize: 52, lineHeight: 1.06, color: "#1c1917", fontWeight: 900, marginBottom: SPACING.lg }}>{title}</h1>
      {dItems(items, ["Define your goal 🎯", "Break it down 📋", "Execute daily ⚡", "Measure impact 📊", "Iterate and improve 🔄"]).slice(0, 5).map((item, i) => (
        <div key={i} style={{ background: i === 0 ? "#fbbf24" : "#fff", borderRadius: RADIUS.cardSm, padding: `${SPACING.md}px ${SPACING.lg}px`, marginBottom: 8, border: i === 0 ? "none" : "1px solid #fde68a", display: "flex", alignItems: "center", gap: SPACING.md, boxShadow: i === 0 ? SHADOW.medium : SHADOW.subtle }}>
          <span style={{ fontSize: 20, fontWeight: 900, color: i === 0 ? "#451a03" : "#ca8a04" }}>{i === 0 ? "▼" : "▶"}</span>
          <span style={{ fontSize: 26, color: i === 0 ? "#451a03" : "#1c1917", fontWeight: 700 }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#eab308", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#6b7280", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 264 ─── Masonry colored cards with emoji pins */
export const Template264: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#f1f5f9" }}>
    <div style={{ padding: `${SPACING.xxl}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#0f172a", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, marginBottom: SPACING.sm }}>
        <span style={{ fontSize: 16 }}>📌</span>
        <span style={{ fontSize: 13, color: "#fff", fontWeight: 800 }}>PINNED TIPS</span>
      </div>
      <h1 style={{ fontSize: 52, lineHeight: 1.06, color: "#0f172a", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: SPACING.sm, padding: `${SPACING.sm}px ${SPACING.hero}px` }}>
      {dItems(items, ["Research first 🔍", "Plan ahead 📅", "Stay focused 🎯", "Review often 📝", "Keep learning 📚", "Share results 🤝"]).slice(0, 6).map((item, i) => (
        <div key={i} style={{ background: ["#fff", "#dbeafe", "#fce7f3", "#dcfce7", "#fef3c7", "#e0e7ff"][i], borderRadius: RADIUS.cardLg, padding: `${SPACING.lg}px ${SPACING.md}px`, height: i % 3 === 0 ? 220 : 180, display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: SHADOW.subtle }}>
          <div style={{ width: 44, height: 44, borderRadius: "50%", background: "rgba(0,0,0,0.06)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 24 }}>{["🔍", "📅", "🎯", "📝", "📚", "🤝"][i]}</span>
          </div>
          <span style={{ fontSize: 24, color: "#334155", fontWeight: 700 }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 240, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#0f172a", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#94a3b8", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 265 ─── Horizontal swipe cards on gradient */
export const Template265: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #0ea5e9, #0284c7)" }}>
    <div style={{ padding: `${SPACING.xxl}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <div style={{ display: "flex", gap: SPACING.sm, marginBottom: SPACING.sm }}>
        <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, border: "1px solid rgba(255,255,255,0.3)" }}>
          <span style={{ fontSize: 13, color: "#fff", fontWeight: 800 }}>👉 SWIPE TIPS</span>
        </div>
      </div>
      <h1 style={{ fontSize: 56, lineHeight: 1.06, color: "#fff", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "flex", gap: SPACING.md, padding: `${SPACING.md}px ${SPACING.hero}px`, overflow: "hidden" }}>
      {dItems(items, ["Tip One 💡", "Tip Two ⚡", "Tip Three 🔥"]).slice(0, 3).map((item, i) => (
        <div key={i} style={{ width: 280, flexShrink: 0, background: "rgba(255,255,255,0.12)", borderRadius: RADIUS.cardLg, padding: `${SPACING.xl}px ${SPACING.lg}px`, border: "1px solid rgba(255,255,255,0.15)", backdropFilter: "blur(10px)" }}>
          <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: SPACING.lg }}>
            <span style={{ fontSize: 28 }}>{["💡", "⚡", "🔥"][i]}</span>
          </div>
          <span style={{ fontSize: 24, color: "#fff", fontWeight: 700 }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 380, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#fff", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#0284c7", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#bae6fd", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 266 ─── Sticky notes on corkboard */
export const Template266: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#92400e" }}>
    <div style={{ padding: `${SPACING.xxl}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(254,243,199,0.2)", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, border: "1px solid rgba(254,243,199,0.3)", marginBottom: SPACING.sm }}>
        <span style={{ fontSize: 16 }}>📌</span>
        <span style={{ fontSize: 13, color: "#fef3c7", fontWeight: 800 }}>PINBOARD</span>
      </div>
      <h1 style={{ fontSize: 52, lineHeight: 1.06, color: "#fef3c7", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: SPACING.lg, padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      {dItems(items, ["Remember this! 💭", "Don't forget 📝", "Key insight 💡", "Pro move 🚀"]).slice(0, 4).map((item, i) => (
        <div key={i} style={{ background: ["#fef08a", "#fda4af", "#a5f3fc", "#bbf7d0"][i], borderRadius: 4, padding: `${SPACING.lg}px`, transform: `rotate(${[-2, 1.5, -1, 2.5][i]}deg)`, boxShadow: SHADOW.medium, minHeight: 200, position: "relative" }}>
          <div style={{ width: 30, height: 6, background: "rgba(0,0,0,0.08)", borderRadius: 3, margin: "0 auto", marginBottom: SPACING.md }} />
          <span style={{ fontSize: 26, color: "#1c1917", fontWeight: 700, display: "block", lineHeight: 1.3 }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 280, borderRadius: RADIUS.cardSm, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#fef08a", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#92400e", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#fde68a", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 267 ─── Flashcard Q&A design */
export const Template267: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#111827" }}>
    <div style={{ padding: `${SPACING.xxl}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <div style={{ display: "flex", gap: SPACING.sm, marginBottom: SPACING.sm }}>
        <div style={{ background: "#4ade80", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px` }}>
          <span style={{ fontSize: 13, color: "#111827", fontWeight: 900 }}>🃏 FLASH CARDS</span>
        </div>
      </div>
      <h1 style={{ fontSize: 54, lineHeight: 1.06, color: "#fff", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: SPACING.md, padding: `${SPACING.sm}px ${SPACING.hero}px` }}>
      {dItems(items, ["What matters most? → Focus", "Key takeaway → Consistency", "Best approach → Start now"]).slice(0, 3).map((item, i) => (
        <div key={i} style={{ display: "flex", gap: 0, borderRadius: RADIUS.cardLg, overflow: "hidden", boxShadow: SHADOW.medium }}>
          <div style={{ width: 80, background: "#1f2937", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 28, color: "#4ade80", fontWeight: 900 }}>Q{i + 1}</span>
          </div>
          <div style={{ width: 4, background: "#4ade80" }} />
          <div style={{ flex: 1, background: "#1a1a2e", padding: `${SPACING.lg}px`, display: "flex", alignItems: "center" }}>
            <span style={{ fontSize: 26, color: "#d1d5db", fontWeight: 700 }}>{item}</span>
          </div>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 360, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#4ade80", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#111827", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#6b7280", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 268 ─── Mind map radial layout */
export const Template268: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#faf5ff" }}>
    <div style={{ padding: `${SPACING.xxl}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#7c3aed", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, marginBottom: SPACING.sm }}>
        <span style={{ fontSize: 16 }}>🧠</span>
        <span style={{ fontSize: 13, color: "#fff", fontWeight: 800 }}>MIND MAP</span>
      </div>
      <h1 style={{ fontSize: 52, lineHeight: 1.06, color: "#3b0764", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ position: "relative", height: 560, margin: `0 ${SPACING.hero}px` }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 140, height: 140, borderRadius: "50%", background: "#7c3aed", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: SHADOW.strong, zIndex: 2 }}>
        <span style={{ fontSize: 48 }}>🧠</span>
      </div>
      {dItems(items, ["Idea One 💡", "Idea Two ⚡", "Idea Three 🎯", "Idea Four 🔥"]).slice(0, 4).map((item, i) => {
        const pos = [{ top: 20, left: 40 }, { top: 20, right: 40 }, { bottom: 20, left: 40 }, { bottom: 20, right: 40 }][i];
        return (
          <div key={i} style={{ position: "absolute", ...pos, background: "#fff", borderRadius: RADIUS.cardLg, padding: `${SPACING.md}px ${SPACING.lg}px`, border: "2px solid #e9d5ff", boxShadow: SHADOW.medium, maxWidth: 300 }}>
            <span style={{ fontSize: 24, color: "#581c87", fontWeight: 700 }}>{item}</span>
          </div>
        );
      })}
    </div>
    <div style={{ padding: `${SPACING.sm}px ${SPACING.hero}px` }}>
      <div style={{ height: 280, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#7c3aed", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#7e22ce", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 269 ─── Timeline with vertical connector and badges */
export const Template269: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fff" }}>
    <div style={{ padding: `${SPACING.xxl}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <div style={{ display: "flex", gap: SPACING.sm, marginBottom: SPACING.sm }}>
        <div style={{ background: "#6366f1", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px` }}>
          <span style={{ fontSize: 13, color: "#fff", fontWeight: 900 }}>🗓️ TIMELINE</span>
        </div>
      </div>
      <h1 style={{ fontSize: 54, lineHeight: 1.06, color: "#0f172a", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ padding: `${SPACING.md}px 100px 0 160px` }}>
      {dItems(items, ["Start here 🏁", "Build momentum 📈", "Stay consistent 💪", "See results ✨", "Level up 🚀"]).slice(0, 5).map((item, i) => (
        <div key={i} style={{ display: "flex", gap: SPACING.md, marginBottom: 4 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#6366f1", border: "4px solid #e0e7ff", boxShadow: "0 0 8px rgba(99,102,241,0.3)" }} />
            {i < 4 && <div style={{ width: 2, height: 50, background: "#e0e7ff" }} />}
          </div>
          <div style={{ background: "#f8fafc", borderRadius: RADIUS.cardSm, padding: `${SPACING.md}px ${SPACING.lg}px`, flex: 1, border: "1px solid #e0e7ff" }}>
            <span style={{ fontSize: 24, color: "#334155", fontWeight: 700 }}>{item}</span>
          </div>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 300, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#6366f1", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#94a3b8", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 270 ─── Tab interface app mockup */
export const Template270: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#f1f5f9" }}>
    <div style={{ padding: `${SPACING.xxl}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 52, lineHeight: 1.06, color: "#0f172a", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ margin: `0 ${SPACING.hero}px`, background: "#fff", borderRadius: RADIUS.cardLg, overflow: "hidden", boxShadow: SHADOW.medium }}>
      <div style={{ display: "flex", borderBottom: "2px solid #e2e8f0" }}>
        {["📗 Basics", "⚡ Pro Tips", "🔥 Advanced"].map((tab, i) => (
          <div key={tab} style={{ flex: 1, padding: `${SPACING.md}px`, textAlign: "center", background: i === 0 ? "#0f172a" : "transparent" }}>
            <span style={{ fontSize: 16, color: i === 0 ? "#fff" : "#64748b", fontWeight: 800 }}>{tab}</span>
          </div>
        ))}
      </div>
      <div style={{ padding: SPACING.xl }}>
        {dItems(items, ["Master the fundamentals 📋", "Build on what you know 🧱", "Practice consistently 🎯", "Seek feedback 💬"]).slice(0, 4).map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: SPACING.md, marginBottom: SPACING.md, padding: `${SPACING.sm}px`, background: i === 0 ? "#f0f9ff" : "transparent", borderRadius: RADIUS.cardSm }}>
            <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#0f172a", flexShrink: 0 }} />
            <span style={{ fontSize: 24, color: "#334155", fontWeight: 700 }}>{item}</span>
          </div>
        ))}
      </div>
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 320, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#0f172a", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#94a3b8", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 271 ─── Carousel dots with feature cards on orange */
export const Template271: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(160deg, #f97316, #ea580c)" }}>
    <div style={{ padding: `${SPACING.xxl}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.2)", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, border: "1px solid rgba(255,255,255,0.3)", marginBottom: SPACING.sm }}>
        <span style={{ fontSize: 16 }}>🔥</span>
        <span style={{ fontSize: 13, color: "#fff", fontWeight: 800 }}>HOT TIPS</span>
      </div>
      <h1 style={{ fontSize: 56, lineHeight: 1.06, color: "#fff", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ background: "rgba(255,255,255,0.12)", borderRadius: RADIUS.hero, padding: SPACING.xl, border: "1px solid rgba(255,255,255,0.15)" }}>
        {dItems(items, ["Slide 1: Key insight 💡", "Slide 2: Deep dive 🔍", "Slide 3: Action step 🚀"]).slice(0, 3).map((item, i) => (
          <div key={i} style={{ padding: `${SPACING.md}px 0`, borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.1)" : "none" }}>
            <span style={{ fontSize: 26, color: "#fff", fontWeight: 700 }}>{item}</span>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: SPACING.lg }}>
          {[0, 1, 2].map(i => <div key={i} style={{ width: i === 0 ? 28 : 10, height: 10, borderRadius: 5, background: i === 0 ? "#fff" : "rgba(255,255,255,0.3)" }} />)}
        </div>
      </div>
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 340, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#fff", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#ea580c", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 272 ─── Book spread with dual page tips */
export const Template272: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#292524" }}>
    <div style={{ padding: `${SPACING.xxl}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(253,224,71,0.2)", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, border: "1px solid rgba(253,224,71,0.3)", marginBottom: SPACING.sm }}>
        <span style={{ fontSize: 16 }}>📖</span>
        <span style={{ fontSize: 13, color: "#fde047", fontWeight: 800 }}>BOOK NOTES</span>
      </div>
      <h1 style={{ fontSize: 54, lineHeight: 1.06, color: "#fef3c7", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "flex", gap: 4, margin: `${SPACING.md}px ${SPACING.hero}px`, height: 660 }}>
      <div style={{ flex: 1, background: "#faf8f1", borderRadius: `${RADIUS.cardSm}px 0 0 ${RADIUS.cardSm}px`, padding: SPACING.xl }}>
        <span style={{ fontSize: 14, color: "#78716c", letterSpacing: 4, fontWeight: 700 }}>📌 KEY POINTS</span>
        {dItems(items, ["Chapter one begins 📝", "The journey starts 🏁"]).slice(0, 2).map((item, i) => (
          <div key={i} style={{ marginTop: SPACING.lg, fontSize: 24, color: "#1c1917", fontWeight: 700, lineHeight: 1.4 }}>{item}</div>
        ))}
      </div>
      <div style={{ flex: 1, background: "#faf8f1", borderRadius: `0 ${RADIUS.cardSm}px ${RADIUS.cardSm}px 0`, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#d97706", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#78716c", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 273 ─── Staircase ascending steps with numbers */
export const Template273: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0f172a" }}>
    <div style={{ padding: `${SPACING.xxl}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(99,102,241,0.2)", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, border: "1px solid rgba(99,102,241,0.3)", marginBottom: SPACING.sm }}>
        <span style={{ fontSize: 16 }}>🪜</span>
        <span style={{ fontSize: 13, color: "#818cf8", fontWeight: 800 }}>LEVEL UP</span>
      </div>
      <h1 style={{ fontSize: 56, lineHeight: 1.06, color: "#fff", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      {dItems(items, ["Foundation 🏗️", "Growth 📈", "Mastery 🎓", "Leadership 👑"]).slice(0, 4).map((item, i) => (
        <div key={i} style={{ marginLeft: i * 80, marginBottom: SPACING.sm, background: `rgba(99,102,241,${0.1 + i * 0.08})`, borderRadius: RADIUS.cardSm, padding: `${SPACING.md}px ${SPACING.lg}px`, border: "1px solid rgba(99,102,241,0.2)", display: "flex", alignItems: "center", gap: SPACING.md, boxShadow: `0 0 ${8 + i * 4}px rgba(99,102,241,${0.1 + i * 0.05})` }}>
          <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#6366f1", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ fontSize: 20, fontWeight: 900, color: "#fff" }}>{i + 1}</span>
          </div>
          <span style={{ fontSize: 26, color: "#c7d2fe", fontWeight: 700 }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 340, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#6366f1", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#475569", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 274 ─── Puzzle pieces 2x2 grid */
export const Template274: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#ecfdf5" }}>
    <div style={{ padding: `${SPACING.xxl}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#059669", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, marginBottom: SPACING.sm }}>
        <span style={{ fontSize: 16 }}>🧩</span>
        <span style={{ fontSize: 13, color: "#fff", fontWeight: 800 }}>THE PUZZLE</span>
      </div>
      <h1 style={{ fontSize: 52, lineHeight: 1.06, color: "#064e3b", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      {dItems(items, ["Strategy 🎯", "Execution ⚡", "Analysis 📊", "Optimization 🔧"]).slice(0, 4).map((item, i) => (
        <div key={i} style={{ background: ["#059669", "#10b981", "#34d399", "#6ee7b7"][i], borderRadius: i === 0 ? `${RADIUS.cardLg}px ${RADIUS.cardSm}px ${RADIUS.cardSm}px ${RADIUS.cardSm}px` : i === 1 ? `${RADIUS.cardSm}px ${RADIUS.cardLg}px ${RADIUS.cardSm}px ${RADIUS.cardSm}px` : i === 2 ? `${RADIUS.cardSm}px ${RADIUS.cardSm}px ${RADIUS.cardSm}px ${RADIUS.cardLg}px` : `${RADIUS.cardSm}px ${RADIUS.cardSm}px ${RADIUS.cardLg}px ${RADIUS.cardSm}px`, padding: SPACING.xl, minHeight: 200, display: "flex", alignItems: "center" }}>
          <span style={{ fontSize: 26, color: "#fff", fontWeight: 700 }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 340, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#059669", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#6b7280", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 275 ─── Hexagon honeycomb with icons */
export const Template275: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fbbf24" }}>
    <div style={{ padding: `${SPACING.xxl}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#451a03", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, marginBottom: SPACING.sm }}>
        <span style={{ fontSize: 16 }}>🐝</span>
        <span style={{ fontSize: 13, color: "#fbbf24", fontWeight: 800 }}>BUZZ TIPS</span>
      </div>
      <h1 style={{ fontSize: 54, lineHeight: 1.06, color: "#451a03", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: SPACING.sm, padding: `${SPACING.md}px ${SPACING.hero}px`, justifyContent: "center" }}>
      {dItems(items, ["Focus 🎯", "Plan 📋", "Act ⚡", "Learn 📚", "Grow 🌱", "Win 🏆"]).slice(0, 6).map((item, i) => (
        <div key={i} style={{ width: 170, height: 170, background: "#fff", clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", boxShadow: SHADOW.subtle }}>
          <span style={{ fontSize: 22, color: "#92400e", fontWeight: 800 }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 300, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#451a03", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#fbbf24", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#78350f", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 276 ─── Speech bubbles conversation */
export const Template276: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#f0f9ff" }}>
    <div style={{ padding: `${SPACING.xxl}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#0ea5e9", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, marginBottom: SPACING.sm }}>
        <span style={{ fontSize: 16 }}>💬</span>
        <span style={{ fontSize: 13, color: "#fff", fontWeight: 800 }}>CHAT TIPS</span>
      </div>
      <h1 style={{ fontSize: 52, lineHeight: 1.06, color: "#0c4a6e", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ padding: `${SPACING.sm}px ${SPACING.hero}px` }}>
      {dItems(items, ["Did you know this? 💡", "Here's a secret tip 🤫", "Game changer! 🔥"]).slice(0, 3).map((item, i) => (
        <div key={i} style={{ display: "flex", justifyContent: i % 2 === 0 ? "flex-start" : "flex-end", marginBottom: SPACING.lg }}>
          <div style={{ maxWidth: 600, background: i % 2 === 0 ? "#0ea5e9" : "#e0f2fe", borderRadius: `${RADIUS.cardLg}px ${RADIUS.cardLg}px ${i % 2 === 0 ? "0" : RADIUS.cardLg + "px"} ${i % 2 === 0 ? RADIUS.cardLg + "px" : "0"}`, padding: `${SPACING.lg}px ${SPACING.xl}px`, boxShadow: SHADOW.subtle }}>
            <span style={{ fontSize: 26, color: i % 2 === 0 ? "#fff" : "#0c4a6e", fontWeight: 700 }}>{item}</span>
          </div>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.sm}px ${SPACING.hero}px` }}>
      <div style={{ height: 360, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#0ea5e9", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#6b7280", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 277 ─── Filmstrip cinema reel */
export const Template277: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1a1a1a" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: 60, height: 1500, background: "#111" }}>
      {[...Array(20)].map((_, i) => <div key={i} style={{ width: 40, height: 24, background: "#000", margin: "10px auto", borderRadius: 4 }} />)}
    </div>
    <div style={{ position: "absolute", top: 0, right: 0, width: 60, height: 1500, background: "#111" }}>
      {[...Array(20)].map((_, i) => <div key={i} style={{ width: 40, height: 24, background: "#000", margin: "10px auto", borderRadius: 4 }} />)}
    </div>
    <div style={{ marginLeft: 60, marginRight: 60, padding: `${SPACING.xxl}px ${SPACING.lg}px` }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#ef4444", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, marginBottom: SPACING.sm }}>
        <span style={{ fontSize: 16 }}>🎬</span>
        <span style={{ fontSize: 13, color: "#fff", fontWeight: 800 }}>REEL TIPS</span>
      </div>
      <h1 style={{ fontSize: 50, lineHeight: 1.06, color: "#fff", fontWeight: 900, marginBottom: SPACING.md }}>{title}</h1>
      {dItems(items, ["Scene 1: The Setup 🎭", "Scene 2: The Twist 🌀", "Scene 3: The Win 🏆"]).slice(0, 3).map((item, i) => (
        <div key={i} style={{ marginBottom: SPACING.sm }}>
          <div style={{ height: 200, borderRadius: RADIUS.cardSm, overflow: "hidden", marginBottom: SPACING.xs }}>
            <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: `brightness(${0.7 + i * 0.15})` }} />
          </div>
          <span style={{ fontSize: 24, color: "#d1d5db", fontWeight: 700 }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: 120, right: 120, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#ef4444", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#555", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 278 ─── Dashboard widget layout with stats */
export const Template278: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0f172a" }}>
    <div style={{ padding: `${SPACING.xxl}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(34,211,238,0.1)", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, border: "1px solid rgba(34,211,238,0.3)", marginBottom: SPACING.sm }}>
        <span style={{ fontSize: 16 }}>📊</span>
        <span style={{ fontSize: 13, color: "#22d3ee", fontWeight: 800 }}>DASHBOARD</span>
      </div>
      <h1 style={{ fontSize: 52, lineHeight: 1.06, color: "#fff", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: SPACING.md, padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      {dItems(items, ["Metric One 📈", "Metric Two ⚡", "Metric Three 🎯", "Metric Four 🔥"]).slice(0, 4).map((item, i) => (
        <div key={i} style={{ background: "#1e293b", borderRadius: RADIUS.cardLg, padding: SPACING.xl, border: "1px solid #334155" }}>
          <div style={{ fontSize: 36, fontWeight: 900, color: "#22d3ee", marginBottom: SPACING.xs }}>{["87%", "2.4K", "156", "94%"][i]}</div>
          <span style={{ fontSize: 22, color: "#94a3b8", fontWeight: 700 }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 380, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#22d3ee", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#0f172a", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#475569", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 279 ─── Road map with milestones */
export const Template279: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #faf5ff, #f3e8ff)" }}>
    <div style={{ padding: `${SPACING.xxl}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#a855f7", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, marginBottom: SPACING.sm }}>
        <span style={{ fontSize: 16 }}>🗺️</span>
        <span style={{ fontSize: 13, color: "#fff", fontWeight: 800 }}>ROADMAP</span>
      </div>
      <h1 style={{ fontSize: 54, lineHeight: 1.06, color: "#3b0764", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      {dItems(items, ["Start here 🏁", "First milestone 🎯", "Halfway point 🌟", "Final stretch 🏃", "You made it! 🏆"]).slice(0, 5).map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: SPACING.md, marginBottom: SPACING.sm }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: i < 3 ? "#a855f7" : "#e9d5ff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: i < 3 ? "0 0 12px rgba(168,85,247,0.4)" : "none" }}>
              <span style={{ fontSize: 16, color: i < 3 ? "#fff" : "#7c3aed", fontWeight: 900 }}>{i < 3 ? "✓" : String(i + 1)}</span>
            </div>
            {i < 4 && <div style={{ width: 3, height: 30, background: i < 3 ? "#a855f7" : "#e9d5ff" }} />}
          </div>
          <div style={{ flex: 1, background: "#fff", borderRadius: RADIUS.cardSm, padding: `${SPACING.md}px ${SPACING.lg}px`, border: "1px solid #e9d5ff", boxShadow: SHADOW.subtle }}>
            <span style={{ fontSize: 24, color: "#581c87", fontWeight: 700 }}>{item}</span>
          </div>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.sm}px ${SPACING.hero}px` }}>
      <div style={{ height: 280, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#a855f7", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#7c3aed", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 280 ─── Clipboard with lined paper */
export const Template280: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#e5e7eb" }}>
    <div style={{ position: "absolute", top: 40, left: "50%", transform: "translateX(-50%)", width: 880, background: "#fff", borderRadius: RADIUS.cardLg, height: 1400, boxShadow: SHADOW.strong }}>
      <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", width: 200, height: 48, background: "#6b7280", borderRadius: `0 0 ${RADIUS.cardSm}px ${RADIUS.cardSm}px`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 14, color: "#fff", fontWeight: 800 }}>📋 NOTES</span>
      </div>
      {/* Lines */}
      {[...Array(25)].map((_, i) => <div key={i} style={{ position: "absolute", top: 80 + i * 52, left: SPACING.xl, right: SPACING.xl, height: 1, background: "#e5e7eb" }} />)}
      <div style={{ padding: `80px ${SPACING.xl}px ${SPACING.xl}px` }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#f59e0b", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, marginBottom: SPACING.md }}>
          <span style={{ fontSize: 14 }}>✏️</span>
          <span style={{ fontSize: 13, color: "#fff", fontWeight: 800 }}>MY LIST</span>
        </div>
        <h1 style={{ fontSize: 44, lineHeight: 1.08, color: "#1c1917", fontWeight: 900, marginBottom: SPACING.lg }}>{title}</h1>
        {dItems(items, ["First important thing ⭐", "Second priority 📌", "Don't forget this 💡", "Last but not least 🎯", "Bonus tip ✨"]).slice(0, 5).map((item, i) => (
          <div key={i} style={{ marginBottom: SPACING.md }}>
            <span style={{ fontSize: 24, color: "#374151", fontWeight: 600 }}>• {item}</span>
          </div>
        ))}
        <div style={{ marginTop: SPACING.md, height: 300, borderRadius: RADIUS.cardSm, overflow: "hidden" }}>
          <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ marginTop: SPACING.lg, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ background: "#1c1917", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
            <span style={{ fontSize: 20, color: "#fff", fontWeight: 800 }}>{cta}</span>
          </div>
          <span style={{ fontSize: 12, color: "#a8a29e", letterSpacing: 5 }}>{siteName}</span>
        </div>
      </div>
    </div>
  </div>
);
