import React from "react";
import type { PinTemplateProps } from "./types";
import { SPACING, RADIUS, SHADOW } from "./templateUtils";

const imgErr = (e: React.SyntheticEvent<HTMLImageElement>) => {
  (e.target as HTMLImageElement).style.opacity = "0";
};
const dItems = (items: string[] | undefined, f: string[]) => items?.length ? items : f;

/* ─── 301 ─── Pink challenge table — like "21 Day Discipline Challenge" reference */
export const Template301: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #fce7f3, #fbcfe8)" }}>
    <div style={{ padding: `${SPACING.xxl}px ${SPACING.hero}px ${SPACING.md}px`, textAlign: "center" }}>
      <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: SPACING.sm }}>
        <span style={{ fontSize: 36 }}>🎀</span>
        <span style={{ fontSize: 36 }}>✨</span>
        <span style={{ fontSize: 36 }}>🎀</span>
      </div>
      <h1 style={{ fontSize: 58, lineHeight: 1.08, color: "#831843", fontWeight: 900 }}>{title}</h1>
    </div>
    {/* Table-style checklist */}
    <div style={{ margin: `${SPACING.md}px ${SPACING.hero}px`, background: "#fff", borderRadius: RADIUS.cardLg, overflow: "hidden", boxShadow: SHADOW.medium }}>
      <div style={{ display: "grid", gridTemplateColumns: "80px 1fr 80px", background: "#f9a8d4", padding: `${SPACING.sm}px 0` }}>
        <span style={{ fontSize: 14, fontWeight: 800, color: "#831843", textAlign: "center" }}>#</span>
        <span style={{ fontSize: 14, fontWeight: 800, color: "#831843" }}>Task</span>
        <span style={{ fontSize: 14, fontWeight: 800, color: "#831843", textAlign: "center" }}>Done</span>
      </div>
      {dItems(items, ["Wake up before 6 AM", "30 mins exercise 🏃", "Drink 2L water 💧", "Journal 1 page 📓", "No junk food today 🥗", "Skincare routine ✨", "Read 10 pages 📖", "Meditation 10 mins 🧘"]).slice(0, 8).map((item, i) => (
        <div key={i} style={{ display: "grid", gridTemplateColumns: "80px 1fr 80px", alignItems: "center", padding: `${SPACING.sm}px 0`, background: i % 2 === 0 ? "#fdf2f8" : "#fff", borderBottom: "1px solid #fce7f3" }}>
          <span style={{ fontSize: 20, fontWeight: 800, color: "#db2777", textAlign: "center" }}>{i + 1}</span>
          <span style={{ fontSize: 24, color: "#1c1917", fontWeight: 600 }}>{item}</span>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ width: 28, height: 28, border: `2px solid ${i < 4 ? "#22c55e" : "#d4d4d8"}`, borderRadius: 6, background: i < 4 ? "#dcfce7" : "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {i < 4 && <span style={{ fontSize: 16, color: "#16a34a" }}>✓</span>}
            </div>
          </div>
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: `${SPACING.lg}px ${SPACING.hero}px ${SPACING.xxl}px`, textAlign: "center" }}>
      <div style={{ display: "inline-block", background: "#db2777", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.xxl}px`, marginBottom: SPACING.sm }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <div><span style={{ fontSize: 13, color: "#9d174d", letterSpacing: 6 }}>{siteName}</span></div>
    </div>
  </div>
);

/* ─── 302 ─── Two-column bullet list on paper (like "How to Build Discipline in 30 Days") */
export const Template302: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fafaf9" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px`, textAlign: "center" }}>
      <h1 style={{ fontSize: 72, lineHeight: 1.04, color: "#1c1917", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: `${SPACING.md}px`, padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      {dItems(items, ["Wake up at the same time daily", "Make your bed every morning", "No phone for the first 30 minutes", "Drink water before coffee", "Do one small workout", "Read 10 pages a day", "Clean one small area", "Practice gratitude every night"]).slice(0, 8).map((item, i) => (
        <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
          <span style={{ fontSize: 18, color: "#1c1917", marginTop: 4, flexShrink: 0 }}>•</span>
          <span style={{ fontSize: 24, color: "#374151", fontWeight: 600, lineHeight: 1.3 }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: `${SPACING.lg}px ${SPACING.hero}px ${SPACING.xxl}px`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#1c1917", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#a8a29e", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 303 ─── 4-week grid layout (like "30-Day Lazy Girl Glow-Up Challenge") */
export const Template303: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fdf2f8" }}>
    <div style={{ padding: `${SPACING.xl}px ${SPACING.hero}px ${SPACING.md}px`, textAlign: "center" }}>
      <span style={{ fontSize: 36 }}>✨</span>
      <h1 style={{ fontSize: 54, lineHeight: 1.06, color: "#831843", fontWeight: 900, marginTop: SPACING.xs }}>{title}</h1>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: SPACING.sm, padding: `${SPACING.sm}px ${SPACING.hero}px` }}>
      {["Week 1 – Start Fresh", "Week 2 – Build Habits", "Week 3 – Level Up", "Week 4 – Glow Finish"].map((week, wi) => (
        <div key={wi} style={{ background: ["#fff0f6", "#f0fdf4", "#eff6ff", "#fefce8"][wi], borderRadius: RADIUS.cardLg, padding: SPACING.md, border: `1px solid ${["#fecdd3", "#bbf7d0", "#bfdbfe", "#fde68a"][wi]}` }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: ["#be185d", "#16a34a", "#2563eb", "#ca8a04"][wi], marginBottom: SPACING.sm, letterSpacing: 1 }}>{week}</div>
          {dItems(items, ["Drink 8 glasses of water", "Splash face with cold water", "10-min morning stretch", "Apply tinted lip balm", "Quick tidy-up of your space", "Wash pillowcase", "Take a 15-min walk"]).slice(wi * 2, wi * 2 + 3).map((item, i) => (
            <div key={i} style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 4 }}>
              <span style={{ fontSize: 14 }}>{["💧", "✨", "🏃", "💄", "🧹", "🛏️", "🚶"][i + wi * 2] || "📌"}</span>
              <span style={{ fontSize: 18, color: "#374151", fontWeight: 600 }}>{item}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: `${SPACING.lg}px ${SPACING.hero}px ${SPACING.xxl}px`, textAlign: "center" }}>
      <div style={{ display: "inline-block", background: "#db2777", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.xxl}px`, marginBottom: SPACING.sm }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <div><span style={{ fontSize: 13, color: "#9d174d", letterSpacing: 6 }}>{siteName}</span></div>
    </div>
  </div>
);

/* ─── 304 ─── Numbered steps with image header + emoji icons */
export const Template304: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#f0fdfa" }}>
    <div style={{ height: 380, overflow: "hidden", position: "relative" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent 40%, #f0fdfa)" }} />
      <div style={{ position: "absolute", top: SPACING.lg, left: SPACING.lg }}>
        <div style={{ background: "#14b8a6", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px` }}>
          <span style={{ fontSize: 13, color: "#fff", fontWeight: 800, letterSpacing: 3 }}>📋 CHECKLIST</span>
        </div>
      </div>
    </div>
    <div style={{ padding: `0 ${SPACING.hero}px` }}>
      <h1 style={{ fontSize: 52, lineHeight: 1.06, color: "#134e4a", fontWeight: 900, marginBottom: SPACING.lg }}>{title}</h1>
      {dItems(items, ["Plan your meals 🥗", "Prep ingredients 🔪", "Cook in batches 🍳", "Store properly 📦", "Track macros 📊"]).slice(0, 5).map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: SPACING.md, marginBottom: SPACING.sm, background: "#fff", borderRadius: RADIUS.cardSm, padding: `${SPACING.md}px`, border: "1px solid #99f6e4", boxShadow: SHADOW.subtle }}>
          <div style={{ width: 48, height: 48, borderRadius: "50%", background: i < 3 ? "#14b8a6" : "#e0f2fe", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ fontSize: 20, color: i < 3 ? "#fff" : "#0ea5e9", fontWeight: 900 }}>{i < 3 ? "✓" : String(i + 1)}</span>
          </div>
          <span style={{ fontSize: 26, color: "#134e4a", fontWeight: 700 }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#14b8a6", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#5eaaa6", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 305 ─── Dark neon glowing checkmarks with progress header */
export const Template305: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0a0a0a" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 300, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.15 }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent, #0a0a0a)" }} />
    </div>
    <div style={{ position: "relative", padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.sm}px` }}>
      <div style={{ display: "flex", gap: SPACING.sm, marginBottom: SPACING.md }}>
        <div style={{ background: "#4ade80", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px` }}>
          <span style={{ fontSize: 13, color: "#0a0a0a", fontWeight: 900 }}>⚡ CHALLENGE</span>
        </div>
        <div style={{ background: "rgba(74,222,128,0.1)", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, border: "1px solid rgba(74,222,128,0.3)" }}>
          <span style={{ fontSize: 13, color: "#4ade80", fontWeight: 800 }}>4/7 DONE</span>
        </div>
      </div>
      <h1 style={{ fontSize: 56, lineHeight: 1.06, color: "#fff", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ position: "relative", padding: `${SPACING.sm}px ${SPACING.hero}px` }}>
      {dItems(items, ["Morning routine ☀️", "Workout session 💪", "Healthy meal prep 🥗", "Read 20 pages 📖", "No social media 📵", "Cold shower 🚿", "Gratitude journal ✍️"]).slice(0, 7).map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: SPACING.md, padding: `${SPACING.md}px 0`, borderBottom: "1px solid #1a1a1a" }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, background: i < 4 ? "#4ade80" : "transparent", border: i >= 4 ? "2px solid #333" : "none", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: i < 4 ? "0 0 16px rgba(74,222,128,0.4)" : "none" }}>
            {i < 4 && <span style={{ color: "#000", fontSize: 18, fontWeight: 900 }}>✓</span>}
          </div>
          <span style={{ fontSize: 26, color: i < 4 ? "#e5e5e5" : "#555", fontWeight: 700, textDecoration: i < 4 ? "line-through" : "none" }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#4ade80", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 24, color: "#0a0a0a", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#333", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 306 ─── Kanban board 3-column layout */
export const Template306: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#eff6ff" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <div style={{ display: "flex", alignItems: "center", gap: SPACING.sm, marginBottom: SPACING.sm }}>
        <span style={{ fontSize: 28 }}>📊</span>
        <span style={{ fontSize: 14, color: "#2563eb", fontWeight: 800, letterSpacing: 4 }}>PROJECT BOARD</span>
      </div>
      <h1 style={{ fontSize: 52, lineHeight: 1.06, color: "#1e3a5f", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: SPACING.sm, padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      {["📋 TO DO", "🔄 DOING", "✅ DONE"].map((col, ci) => (
        <div key={ci} style={{ background: "#fff", borderRadius: RADIUS.cardLg, overflow: "hidden", border: "1px solid #dbeafe", boxShadow: SHADOW.subtle }}>
          <div style={{ background: ["#3b82f6", "#f59e0b", "#22c55e"][ci], padding: `${SPACING.sm}px ${SPACING.md}px` }}>
            <span style={{ fontSize: 15, color: "#fff", fontWeight: 800 }}>{col}</span>
          </div>
          {dItems(items, ["Research", "Planning", "Design", "Develop", "Test", "Launch"]).slice(ci * 2, ci * 2 + 2).map((item, n) => (
            <div key={n} style={{ padding: `${SPACING.md}px`, borderBottom: "1px solid #f1f5f9" }}>
              <span style={{ fontSize: 22, color: "#334155", fontWeight: 700 }}>{item}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", height: 360, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent, rgba(30,58,95,0.8))" }} />
      <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ background: "#3b82f6", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
          <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 13, color: "#bfdbfe", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 307 ─── Lined notebook page with handwritten feel */
export const Template307: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#faf8f1" }}>
    {[...Array(30)].map((_, i) => <div key={i} style={{ position: "absolute", top: i * 50, left: 0, width: "100%", height: 1, background: "rgba(180,160,130,0.12)" }} />)}
    <div style={{ position: "absolute", top: 0, left: 80, width: 2, height: 1500, background: "rgba(220,38,38,0.15)" }} />
    <div style={{ position: "relative", padding: `${SPACING.hero}px 120px ${SPACING.md}px` }}>
      <span style={{ fontSize: 14, color: "#a8a29e", letterSpacing: 6, fontStyle: "italic" }}>✏️ my checklist</span>
      <h1 style={{ fontSize: 52, lineHeight: 1.08, color: "#1c1917", fontWeight: 900, fontFamily: "Georgia, serif", marginTop: SPACING.sm }}>{title}</h1>
    </div>
    <div style={{ position: "relative", padding: `${SPACING.md}px 120px` }}>
      {dItems(items, ["Buy fresh groceries 🛒", "Clean the kitchen ✨", "Call mom 📞", "Finish chapter 5 📖", "Walk 10,000 steps 🚶"]).slice(0, 5).map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: SPACING.md, marginBottom: SPACING.lg }}>
          <div style={{ width: 30, height: 30, border: `2px solid ${i < 3 ? "#16a34a" : "#d6d3d1"}`, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, background: i < 3 ? "#dcfce7" : "#fff" }}>
            {i < 3 && <span style={{ color: "#16a34a", fontSize: 16, fontWeight: 900 }}>✓</span>}
          </div>
          <span style={{ fontSize: 26, color: "#374151", fontWeight: 600, fontFamily: "Georgia, serif", textDecoration: i < 3 ? "line-through" : "none" }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ position: "relative", padding: `${SPACING.sm}px ${SPACING.hero}px` }}>
      <div style={{ height: 300, borderRadius: RADIUS.cardSm, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#1c1917", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#a8a29e", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 308 ─── Calendar tracker grid with progress */
export const Template308: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fff" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: SPACING.sm }}>
        <h1 style={{ fontSize: 52, lineHeight: 1.06, color: "#111", fontWeight: 900 }}>{title}</h1>
        <div style={{ background: "#3b82f6", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px` }}>
          <span style={{ fontSize: 14, color: "#fff", fontWeight: 800 }}>📅 30 DAYS</span>
        </div>
      </div>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6, padding: `${SPACING.sm}px ${SPACING.hero}px` }}>
      {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <div key={i} style={{ textAlign: "center", fontSize: 14, color: "#9ca3af", fontWeight: 800, padding: SPACING.xs }}>{d}</div>)}
      {Array.from({ length: 28 }, (_, i) => (
        <div key={i} style={{ aspectRatio: "1", borderRadius: 8, background: i < 14 ? "#dcfce7" : i === 14 ? "#3b82f6" : "#f9fafb", display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${i < 14 ? "#bbf7d0" : "#e5e7eb"}` }}>
          {i < 14 ? <span style={{ fontSize: 16, color: "#16a34a" }}>✓</span> : <span style={{ fontSize: 14, fontWeight: i === 14 ? 900 : 600, color: i === 14 ? "#fff" : "#6b7280" }}>{i + 1}</span>}
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.lg}px ${SPACING.hero}px` }}>
      <span style={{ fontSize: 14, color: "#6b7280", fontWeight: 700, letterSpacing: 3 }}>📌 TODAY'S TASKS</span>
      {dItems(items, ["Morning routine ☀️", "Afternoon focus 🎯", "Evening review 📝"]).slice(0, 3).map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: SPACING.sm, padding: `${SPACING.md}px`, background: i === 0 ? "#eff6ff" : "#f8fafc", borderRadius: RADIUS.cardSm, marginTop: SPACING.xs, border: i === 0 ? "1px solid #bfdbfe" : "none" }}>
          <div style={{ width: 28, height: 28, borderRadius: "50%", background: i === 0 ? "#3b82f6" : "#e5e7eb", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            {i === 0 && <span style={{ color: "#fff", fontSize: 14 }}>✓</span>}
          </div>
          <span style={{ fontSize: 24, color: "#111", fontWeight: 700 }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#3b82f6", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#94a3b8", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 309 ─── Envelope letter checklist on cream */
export const Template309: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fef3c7" }}>
    <div style={{ margin: `${SPACING.hero}px auto`, width: 840, background: "#fff", borderRadius: RADIUS.cardLg, padding: SPACING.xxl, boxShadow: SHADOW.strong, position: "relative" }}>
      <div style={{ position: "absolute", top: -30, left: "50%", transform: "translateX(-50%)", width: 0, height: 0, borderLeft: "420px solid transparent", borderRight: "420px solid transparent", borderTop: "120px solid #fef3c7" }} />
      <div style={{ marginTop: 60, textAlign: "center" }}>
        <span style={{ fontSize: 32 }}>💌</span>
        <h1 style={{ fontSize: 48, lineHeight: 1.08, color: "#1c1917", fontWeight: 900, marginTop: SPACING.sm, marginBottom: SPACING.lg }}>{title}</h1>
        {dItems(items, ["Pack essentials ✈️", "Book accommodation 🏨", "Plan activities 🗺️", "Set budget 💰", "Buy travel insurance 🛡️"]).slice(0, 5).map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: SPACING.sm, marginBottom: SPACING.md, textAlign: "left" }}>
            <div style={{ width: 28, height: 28, borderRadius: 6, border: `2px solid ${i < 2 ? "#ca8a04" : "#d6d3d1"}`, background: i < 2 ? "#fef9c3" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              {i < 2 && <span style={{ color: "#ca8a04", fontSize: 14 }}>✓</span>}
            </div>
            <span style={{ fontSize: 26, color: "#1c1917", fontWeight: 600 }}>{item}</span>
          </div>
        ))}
        <div style={{ marginTop: SPACING.lg, height: 280, borderRadius: RADIUS.cardSm, overflow: "hidden" }}>
          <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ marginTop: SPACING.lg, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ background: "#ca8a04", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
            <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
          </div>
          <span style={{ fontSize: 12, color: "#a8a29e", letterSpacing: 5 }}>{siteName}</span>
        </div>
      </div>
    </div>
  </div>
);

/* ─── 310 ─── Bingo card with emoji icons */
export const Template310: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fce7f3" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px`, textAlign: "center" }}>
      <span style={{ fontSize: 14, color: "#db2777", fontWeight: 800, letterSpacing: 6 }}>🎯 SELF-CARE BINGO</span>
      <h1 style={{ fontSize: 52, lineHeight: 1.06, color: "#831843", fontWeight: 900, marginTop: SPACING.sm }}>{title}</h1>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: SPACING.sm, padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      {dItems(items, ["Take a bath 🛁", "Face mask ✨", "Journal 📝", "Yoga 🧘", "FREE! 🎉", "Walk 🚶", "Read 📖", "Cook 🍳", "Dance 💃"]).slice(0, 9).map((item, i) => (
        <div key={i} style={{ background: i === 4 ? "#db2777" : "#fff", borderRadius: RADIUS.cardSm, padding: SPACING.md, minHeight: 130, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", border: "2px solid #f9a8d4", boxShadow: i === 4 ? SHADOW.medium : SHADOW.subtle }}>
          <span style={{ fontSize: 22, color: i === 4 ? "#fff" : "#831843", fontWeight: 700 }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 220, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#db2777", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#9d174d", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 311 ─── Shopping list with cart badge and strikethrough */
export const Template311: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#ecfdf5" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <div style={{ display: "flex", alignItems: "center", gap: SPACING.sm, marginBottom: SPACING.md }}>
        <div style={{ background: "#059669", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontSize: 18 }}>🛒</span>
          <span style={{ fontSize: 13, color: "#fff", fontWeight: 800 }}>SHOPPING LIST</span>
        </div>
        <div style={{ background: "#dcfce7", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, border: "1px solid #bbf7d0" }}>
          <span style={{ fontSize: 13, color: "#16a34a", fontWeight: 800 }}>3/6 ✓</span>
        </div>
      </div>
      <h1 style={{ fontSize: 50, lineHeight: 1.06, color: "#064e3b", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ padding: `${SPACING.sm}px ${SPACING.hero}px` }}>
      {dItems(items, ["Organic eggs 🥚", "Almond milk 🥛", "Whole grain bread 🍞", "Avocados 🥑", "Fresh berries 🫐", "Greek yogurt 🥄"]).slice(0, 6).map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: SPACING.md, padding: `${SPACING.md}px`, background: i % 2 === 0 ? "#d1fae5" : "#fff", borderRadius: RADIUS.cardSm, marginBottom: 4 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: i < 3 ? "#059669" : "transparent", border: i >= 3 ? "2px solid #a7f3d0" : "none", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            {i < 3 && <span style={{ color: "#fff", fontSize: 16, fontWeight: 900 }}>✓</span>}
          </div>
          <span style={{ fontSize: 26, color: "#064e3b", fontWeight: 700, textDecoration: i < 3 ? "line-through" : "none", opacity: i < 3 ? 0.6 : 1 }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 260, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#059669", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#6b7280", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 312 ─── Recipe card — ingredients checklist with header photo */
export const Template312: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fef3c7" }}>
    <div style={{ height: 480, overflow: "hidden", position: "relative" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent 50%, #fef3c7)" }} />
      <div style={{ position: "absolute", top: SPACING.lg, left: SPACING.lg }}>
        <div style={{ background: "#d97706", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px` }}>
          <span style={{ fontSize: 14, color: "#fff", fontWeight: 800 }}>🍳 RECIPE</span>
        </div>
      </div>
    </div>
    <div style={{ padding: `0 ${SPACING.hero}px` }}>
      <h1 style={{ fontSize: 50, lineHeight: 1.06, color: "#451a03", fontWeight: 900, marginBottom: SPACING.md }}>{title}</h1>
      <span style={{ fontSize: 14, color: "#a16207", fontWeight: 800, letterSpacing: 4, marginBottom: SPACING.md, display: "block" }}>📋 INGREDIENTS</span>
      {dItems(items, ["2 cups flour 🌾", "1 cup sugar 🍬", "3 eggs 🥚", "½ cup butter 🧈", "1 tsp vanilla ✨"]).slice(0, 5).map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: SPACING.sm, padding: `${SPACING.sm}px 0`, borderBottom: "1px dashed #fde68a" }}>
          <div style={{ width: 26, height: 26, borderRadius: "50%", border: `2px solid ${i < 3 ? "#d97706" : "#e5e7eb"}`, background: i < 3 ? "#fef9c3" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            {i < 3 && <span style={{ color: "#d97706", fontSize: 14 }}>✓</span>}
          </div>
          <span style={{ fontSize: 26, color: "#451a03", fontWeight: 600 }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#d97706", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#92400e", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 313 ─── Travel checklist with passport stamps */
export const Template313: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1e3a5f" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <div style={{ display: "flex", gap: SPACING.sm, marginBottom: SPACING.md }}>
        <div style={{ background: "#93c5fd", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px` }}>
          <span style={{ fontSize: 13, color: "#1e3a5f", fontWeight: 900 }}>✈️ TRAVEL</span>
        </div>
        <div style={{ background: "rgba(147,197,253,0.1)", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, border: "1px solid rgba(147,197,253,0.3)" }}>
          <span style={{ fontSize: 13, color: "#93c5fd", fontWeight: 800 }}>MUST-PACK</span>
        </div>
      </div>
      <h1 style={{ fontSize: 54, lineHeight: 1.06, color: "#fff", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: SPACING.md, padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      {dItems(items, ["Passport 🛂", "Tickets ✈️", "Hotel booking 🏨", "Travel insurance 🛡️"]).slice(0, 4).map((item, i) => (
        <div key={i} style={{ border: "2px dashed rgba(147,197,253,0.3)", borderRadius: "50%", width: 200, height: 200, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", margin: "0 auto", background: i < 2 ? "rgba(34,197,94,0.1)" : "transparent" }}>
          <span style={{ fontSize: 28, marginBottom: 6 }}>{i < 2 ? "✅" : "⬜"}</span>
          <span style={{ fontSize: 20, color: "#bfdbfe", fontWeight: 700, textAlign: "center" }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 300, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#93c5fd", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#1e3a5f", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#60a5fa", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 314 ─── Achievement badges with unlock progress */
export const Template314: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#111827" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <div style={{ display: "flex", alignItems: "center", gap: SPACING.sm, marginBottom: SPACING.md }}>
        <span style={{ fontSize: 28 }}>🏆</span>
        <span style={{ fontSize: 14, color: "#fbbf24", fontWeight: 800, letterSpacing: 4 }}>ACHIEVEMENTS</span>
      </div>
      <h1 style={{ fontSize: 52, lineHeight: 1.06, color: "#fff", fontWeight: 900 }}>{title}</h1>
      {/* Progress bar */}
      <div style={{ marginTop: SPACING.md, background: "#1f2937", borderRadius: 8, padding: 4 }}>
        <div style={{ width: "66%", height: 12, background: "linear-gradient(90deg, #fbbf24, #f59e0b)", borderRadius: 6 }} />
      </div>
      <span style={{ fontSize: 14, color: "#fbbf24", fontWeight: 700, marginTop: 6, display: "block" }}>4 of 6 unlocked 🔓</span>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: SPACING.md, padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      {dItems(items, ["Early Bird 🌅", "Workout King 💪", "Book Worm 📚", "Meal Prep Pro 🍳", "Zen Master 🧘", "Night Owl 🦉"]).slice(0, 6).map((item, i) => (
        <div key={i} style={{ textAlign: "center" }}>
          <div style={{ width: 110, height: 110, borderRadius: "50%", background: i < 4 ? "linear-gradient(135deg, #fbbf24, #f59e0b)" : "#1f2937", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center", border: i >= 4 ? "2px dashed #374151" : "none", boxShadow: i < 4 ? "0 4px 20px rgba(251,191,36,0.3)" : "none" }}>
            <span style={{ fontSize: 40 }}>{i < 4 ? "🏆" : "🔒"}</span>
          </div>
          <span style={{ fontSize: 16, color: i < 4 ? "#fbbf24" : "#6b7280", fontWeight: 700, marginTop: SPACING.xs, display: "block" }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 260, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#fbbf24", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#111827", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#6b7280", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 315 ─── Progress bars per item with percentage */
export const Template315: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0f172a" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <div style={{ background: "rgba(59,130,246,0.1)", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, display: "inline-flex", alignItems: "center", gap: 6, border: "1px solid rgba(59,130,246,0.3)", marginBottom: SPACING.md }}>
        <span style={{ fontSize: 16 }}>📊</span>
        <span style={{ fontSize: 13, color: "#60a5fa", fontWeight: 800 }}>PROGRESS TRACKER</span>
      </div>
      <h1 style={{ fontSize: 56, lineHeight: 1.06, color: "#fff", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      {dItems(items, ["Research 📋", "Planning 🗓️", "Execution ⚡", "Review 🔍", "Launch 🚀"]).slice(0, 5).map((item, i) => {
        const pct = i < 3 ? 100 : i === 3 ? 75 : 40;
        return (
          <div key={i} style={{ marginBottom: SPACING.xl }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontSize: 24, color: "#e2e8f0", fontWeight: 700 }}>{item}</span>
              <span style={{ fontSize: 20, color: pct === 100 ? "#22c55e" : "#60a5fa", fontWeight: 800 }}>{pct === 100 ? "✓" : `${pct}%`}</span>
            </div>
            <div style={{ width: "100%", height: 14, background: "#1e293b", borderRadius: 7 }}>
              <div style={{ width: `${pct}%`, height: "100%", background: pct === 100 ? "#22c55e" : "linear-gradient(90deg, #3b82f6, #60a5fa)", borderRadius: 7, boxShadow: `0 0 8px ${pct === 100 ? "rgba(34,197,94,0.4)" : "rgba(59,130,246,0.4)"}` }} />
            </div>
          </div>
        );
      })}
    </div>
    <div style={{ padding: `${SPACING.sm}px ${SPACING.hero}px` }}>
      <div style={{ height: 300, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#3b82f6", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#475569", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 316 ─── Folder tabs with file-style items */
export const Template316: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#f5f5f4" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <div style={{ display: "flex", alignItems: "center", gap: SPACING.sm, marginBottom: SPACING.sm }}>
        <span style={{ fontSize: 28 }}>📂</span>
        <span style={{ fontSize: 14, color: "#6366f1", fontWeight: 800, letterSpacing: 4 }}>ORGANIZED</span>
      </div>
      <h1 style={{ fontSize: 52, lineHeight: 1.06, color: "#1c1917", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ margin: `${SPACING.md}px ${SPACING.hero}px`, background: "#fff", borderRadius: `0 ${RADIUS.cardLg}px ${RADIUS.cardLg}px ${RADIUS.cardLg}px`, boxShadow: SHADOW.medium, overflow: "hidden" }}>
      <div style={{ display: "flex" }}>
        {["📌 Active", "⏳ Pending", "✅ Done"].map((tab, i) => (
          <div key={tab} style={{ padding: `${SPACING.sm}px ${SPACING.lg}px`, background: i === 0 ? "#6366f1" : "#e5e7eb", borderRadius: i === 0 ? `${RADIUS.cardSm}px ${RADIUS.cardSm}px 0 0` : 0, marginTop: i === 0 ? 0 : 4 }}>
            <span style={{ fontSize: 15, fontWeight: 800, color: i === 0 ? "#fff" : "#9ca3af" }}>{tab}</span>
          </div>
        ))}
      </div>
      <div style={{ padding: SPACING.xl }}>
        {dItems(items, ["Project brief 📄", "Design mockup 🎨", "Code review 💻", "QA testing 🔍"]).slice(0, 4).map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: SPACING.sm, padding: `${SPACING.md}px`, background: i % 2 === 0 ? "#f8fafc" : "#fff", borderRadius: RADIUS.cardSm, marginBottom: 4 }}>
            <div style={{ width: 28, height: 28, borderRadius: 6, background: i < 2 ? "#6366f1" : "transparent", border: i >= 2 ? "2px solid #c7d2fe" : "none", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              {i < 2 && <span style={{ color: "#fff", fontSize: 14 }}>✓</span>}
            </div>
            <span style={{ fontSize: 24, color: "#1c1917", fontWeight: 700 }}>{item}</span>
          </div>
        ))}
      </div>
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 300, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#6366f1", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#a8a29e", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 317 ─── Clipboard with clip detail */
export const Template317: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#78716c" }}>
    <div style={{ position: "absolute", top: 40, left: "50%", transform: "translateX(-50%)", width: 860, background: "#fff", borderRadius: RADIUS.cardLg, height: 1400, boxShadow: SHADOW.strong }}>
      <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", width: 180, height: 48, background: "#a8a29e", borderRadius: `0 0 ${RADIUS.cardSm}px ${RADIUS.cardSm}px`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 16 }}>📎</span>
      </div>
      <div style={{ padding: `80px ${SPACING.xl}px ${SPACING.xl}px` }}>
        <div style={{ display: "flex", alignItems: "center", gap: SPACING.sm, marginBottom: SPACING.md }}>
          <span style={{ fontSize: 24 }}>📝</span>
          <span style={{ fontSize: 14, color: "#f59e0b", fontWeight: 800, letterSpacing: 4 }}>TO-DO LIST</span>
        </div>
        <h1 style={{ fontSize: 46, lineHeight: 1.08, color: "#1c1917", fontWeight: 900, marginBottom: SPACING.lg }}>{title}</h1>
        {dItems(items, ["Wake up early ☀️", "Exercise 30 min 💪", "Healthy breakfast 🥗", "Deep work session 💻", "Evening walk 🚶"]).slice(0, 5).map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: SPACING.sm, padding: `${SPACING.sm}px ${SPACING.md}px`, background: i % 2 === 0 ? "#fef9c3" : "#fff", borderRadius: RADIUS.cardSm, marginBottom: 6 }}>
            <div style={{ width: 28, height: 28, borderRadius: 6, background: i < 3 ? "#f59e0b" : "transparent", border: i >= 3 ? "2px solid #fde68a" : "none", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              {i < 3 && <span style={{ color: "#fff", fontSize: 14 }}>✓</span>}
            </div>
            <span style={{ fontSize: 24, color: "#1c1917", fontWeight: 700, textDecoration: i < 3 ? "line-through" : "none" }}>{item}</span>
          </div>
        ))}
        <div style={{ marginTop: SPACING.lg, height: 280, borderRadius: RADIUS.cardSm, overflow: "hidden" }}>
          <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ marginTop: SPACING.lg, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ background: "#f59e0b", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
            <span style={{ fontSize: 20, color: "#451a03", fontWeight: 800 }}>{cta}</span>
          </div>
          <span style={{ fontSize: 12, color: "#a8a29e", letterSpacing: 5 }}>{siteName}</span>
        </div>
      </div>
    </div>
  </div>
);

/* ─── 318 ─── Scrolled parchment royal */
export const Template318: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#292524" }}>
    <div style={{ margin: `${SPACING.hero}px auto`, width: 800, background: "linear-gradient(180deg, #fef3c7, #fde68a, #fef3c7)", borderRadius: RADIUS.cardSm, padding: `${SPACING.xl}px ${SPACING.xxl}px`, boxShadow: SHADOW.strong, minHeight: 1200 }}>
      <div style={{ textAlign: "center", marginBottom: SPACING.sm }}>
        <span style={{ fontSize: 28 }}>📜</span>
      </div>
      <h1 style={{ fontSize: 46, lineHeight: 1.08, color: "#451a03", fontWeight: 900, textAlign: "center", marginBottom: SPACING.lg }}>{title}</h1>
      <div style={{ width: 100, height: 2, background: "#92400e", margin: "0 auto", marginBottom: SPACING.xl }} />
      {dItems(items, ["Decree one 👑", "Decree two ⚔️", "Decree three 🏰", "Decree four 🎭", "Decree five 🗝️"]).slice(0, 5).map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: SPACING.sm, marginBottom: SPACING.md }}>
          <span style={{ fontSize: 20, color: "#92400e" }}>☐</span>
          <span style={{ fontSize: 24, color: "#451a03", fontWeight: 600 }}>{item}</span>
        </div>
      ))}
      <div style={{ marginTop: SPACING.lg, height: 280, borderRadius: RADIUS.cardSm, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ marginTop: SPACING.lg, textAlign: "center" }}>
        <div style={{ display: "inline-block", border: "2px solid #92400e", padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
          <span style={{ fontSize: 20, color: "#92400e", fontWeight: 800 }}>{cta}</span>
        </div>
        <div style={{ marginTop: SPACING.sm }}>
          <span style={{ fontSize: 12, color: "#78350f", letterSpacing: 5 }}>{siteName}</span>
        </div>
      </div>
    </div>
  </div>
);

/* ─── 319 ─── Digital todo app mockup */
export const Template319: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#f1f5f9" }}>
    <div style={{ margin: `${SPACING.hero}px auto`, width: 860, background: "#fff", borderRadius: RADIUS.hero, boxShadow: SHADOW.strong, overflow: "hidden" }}>
      {/* App header */}
      <div style={{ background: "#6366f1", padding: `${SPACING.lg}px ${SPACING.xl}px`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <span style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", fontWeight: 700 }}>📱 MY TASKS</span>
          <h1 style={{ fontSize: 40, color: "#fff", fontWeight: 900, marginTop: 4 }}>{title}</h1>
        </div>
        <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: "50%", width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 24 }}>⚡</span>
        </div>
      </div>
      {/* Task list */}
      <div style={{ padding: `${SPACING.md}px ${SPACING.xl}px` }}>
        {dItems(items, ["Design landing page 🎨", "Write copy ✍️", "Set up analytics 📊", "Launch campaign 🚀", "Monitor results 📈", "Optimize funnel 🔧"]).slice(0, 6).map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: SPACING.md, padding: `${SPACING.md}px 0`, borderBottom: "1px solid #f1f5f9" }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: i < 3 ? "#6366f1" : "transparent", border: i >= 3 ? "2px solid #c7d2fe" : "none", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              {i < 3 && <span style={{ color: "#fff", fontSize: 16 }}>✓</span>}
            </div>
            <span style={{ fontSize: 24, color: i < 3 ? "#9ca3af" : "#1e293b", fontWeight: 700, textDecoration: i < 3 ? "line-through" : "none" }}>{item}</span>
          </div>
        ))}
      </div>
      <div style={{ padding: `${SPACING.sm}px ${SPACING.xl}px ${SPACING.xl}px` }}>
        <div style={{ height: 260, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
          <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#6366f1", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#6b7280", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 320 ─── Gift unwrap — checked items reveal prizes */
export const Template320: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(160deg, #7c3aed, #6d28d9)" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px`, textAlign: "center" }}>
      <span style={{ fontSize: 40 }}>🎁</span>
      <h1 style={{ fontSize: 56, lineHeight: 1.06, color: "#fff", fontWeight: 900, marginTop: SPACING.sm }}>{title}</h1>
      <span style={{ fontSize: 14, color: "#c4b5fd", fontWeight: 700, letterSpacing: 4 }}>UNLOCK YOUR REWARDS</span>
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      {dItems(items, ["Complete Day 1 🌟", "Complete Day 5 ⭐", "Complete Day 10 💫", "Complete Day 20 🏅", "Complete Day 30 🏆"]).slice(0, 5).map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: SPACING.md, marginBottom: SPACING.sm, background: i < 3 ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.05)", borderRadius: RADIUS.cardSm, padding: `${SPACING.md}px ${SPACING.lg}px`, border: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ width: 44, height: 44, borderRadius: "50%", background: i < 3 ? "linear-gradient(135deg, #fbbf24, #f59e0b)" : "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: i < 3 ? "0 4px 16px rgba(251,191,36,0.3)" : "none" }}>
            <span style={{ fontSize: 22 }}>{i < 3 ? "🎁" : "🔒"}</span>
          </div>
          <span style={{ fontSize: 26, color: "#fff", fontWeight: 700 }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.sm}px ${SPACING.hero}px` }}>
      <div style={{ height: 280, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#fbbf24", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#7c3aed", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#c4b5fd", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);
