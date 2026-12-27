import React from "react";
import type { PinTemplateProps } from "./types";
import { SvgStar, SPACING, RADIUS, SHADOW, WinnerBadge } from "./templateUtils";

const imgErr = (e: React.SyntheticEvent<HTMLImageElement>) => {
  (e.target as HTMLImageElement).style.opacity = "0";
};
const dItems = (items: string[] | undefined, f: string[]) => items?.length ? items : f;

/* ─── 321 ─── Red vs Blue diagonal split with VS circle */
export const Template321: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0a0a0a" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: "50%", height: "100%", background: "#1e3a5f" }} />
    <div style={{ position: "absolute", top: 0, right: 0, width: "50%", height: "100%", background: "#5f1e1e" }} />
    <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 460, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.25 }} />
    </div>
    <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 10 }}>
      <div style={{ width: 110, height: 110, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: SHADOW.strong }}>
        <span style={{ fontSize: 40, fontWeight: 900, color: "#0a0a0a" }}>VS</span>
      </div>
    </div>
    <div style={{ position: "absolute", top: SPACING.hero, left: SPACING.hero }}>
      <span style={{ fontSize: 14, color: "#93c5fd", fontWeight: 800, letterSpacing: 6 }}>{dItems(items, ["OPTION A", "OPTION B"])[0]}</span>
    </div>
    <div style={{ position: "absolute", top: SPACING.hero, right: SPACING.hero }}>
      <span style={{ fontSize: 14, color: "#fca5a5", fontWeight: 800, letterSpacing: 6 }}>{dItems(items, ["OPTION A", "OPTION B"])[1]}</span>
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: `0 ${SPACING.hero}px ${SPACING.hero}px` }}>
      <h1 style={{ fontSize: 58, lineHeight: 1.06, color: "#fff", fontWeight: 900, textAlign: "center", marginBottom: SPACING.lg }}>{title}</h1>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ background: "#fff", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
          <span style={{ fontSize: 22, color: "#0a0a0a", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 13, color: "#666", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 322 ─── Feature table with check/cross grid */
export const Template322: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fff" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 58, lineHeight: 1.06, color: "#111", fontWeight: 900, marginBottom: SPACING.sm }}>{title}</h1>
      <div style={{ width: 60, height: 4, background: "#111" }} />
    </div>
    <div style={{ padding: `${SPACING.lg}px ${SPACING.hero}px` }}>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 0 }}>
        {["FEATURE", "A", "B"].map((h, i) => (
          <div key={h} style={{ padding: `${SPACING.sm}px 0`, borderBottom: `2px solid ${["#111", "#3b82f6", "#ef4444"][i]}`, textAlign: i > 0 ? "center" : "left" }}>
            <span style={{ fontSize: 14, color: ["#888", "#3b82f6", "#ef4444"][i], fontWeight: 800, letterSpacing: 3 }}>{h}</span>
          </div>
        ))}
        {dItems(items, ["Speed", "Quality", "Price", "Support", "Design"]).slice(0, 5).map((item, i) => (
          <React.Fragment key={i}>
            <div style={{ padding: `${SPACING.sm}px 0`, borderBottom: "1px solid #f1f1f1" }}>
              <span style={{ fontSize: 20, color: "#333", fontWeight: 700 }}>{item}</span>
            </div>
            <div style={{ padding: `${SPACING.sm}px 0`, borderBottom: "1px solid #f1f1f1", textAlign: "center" }}>
              <span style={{ fontSize: 20, color: i < 4 ? "#22c55e" : "#ef4444", fontWeight: 800 }}>{i < 4 ? "✓" : "✗"}</span>
            </div>
            <div style={{ padding: `${SPACING.sm}px 0`, borderBottom: "1px solid #f1f1f1", textAlign: "center" }}>
              <span style={{ fontSize: 20, color: i < 2 ? "#22c55e" : "#ef4444", fontWeight: 800 }}>{i < 2 ? "✓" : "✗"}</span>
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", height: 340, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent, rgba(0,0,0,0.7))" }} />
      <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ background: "#111", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
          <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 13, color: "#ccc", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 323 ─── Tug of war visual */
export const Template323: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0a0a0a" }}>
    <div style={{ height: 520, overflow: "hidden", position: "relative" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent 40%, #0a0a0a)" }} />
    </div>
    <div style={{ position: "absolute", top: SPACING.xl, left: "50%", transform: "translateX(-50%)" }}>
      <WinnerBadge />
    </div>
    <div style={{ padding: `0 ${SPACING.hero}px` }}>
      <h1 style={{ fontSize: 60, lineHeight: 1.06, color: "#fff", fontWeight: 900, marginBottom: SPACING.lg }}>{title}</h1>
      <div style={{ display: "flex", gap: SPACING.sm }}>
        <div style={{ flex: 1, background: "rgba(212,175,55,0.08)", border: "2px solid #d4af37", borderRadius: RADIUS.cardSm, padding: SPACING.md, textAlign: "center" }}>
          <div style={{ fontSize: 40, marginBottom: SPACING.xs }}>🥇</div>
          <span style={{ fontSize: 14, color: "#d4af37", fontWeight: 800, letterSpacing: 3 }}>{dItems(items, ["WINNER", "RUNNER UP"])[0]}</span>
        </div>
        <div style={{ flex: 1, background: "rgba(148,163,184,0.04)", border: "1px solid #334", borderRadius: RADIUS.cardSm, padding: SPACING.md, textAlign: "center" }}>
          <div style={{ fontSize: 40, marginBottom: SPACING.xs }}>🥈</div>
          <span style={{ fontSize: 14, color: "#94a3b8", fontWeight: 800, letterSpacing: 3 }}>{dItems(items, ["WINNER", "RUNNER UP"])[1]}</span>
        </div>
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "linear-gradient(135deg, #d4af37, #f5d060)", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#0a0a0a", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#555", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 324 ─── Scale/balance weighing two sides */
export const Template324: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#f8fafc" }}>
    <div style={{ height: 380, overflow: "hidden", position: "relative" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent 50%, #f8fafc)" }} />
    </div>
    <div style={{ padding: `0 ${SPACING.hero}px` }}>
      <h1 style={{ fontSize: 56, lineHeight: 1.06, color: "#0f172a", fontWeight: 900, marginBottom: SPACING.md }}>{title}</h1>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: SPACING.sm }}>
        <div style={{ background: "#f0fdf4", borderRadius: RADIUS.cardLg, border: "2px solid #86efac", padding: SPACING.md }}>
          <span style={{ fontSize: 16, color: "#16a34a", fontWeight: 800, letterSpacing: 3, display: "block", marginBottom: SPACING.sm }}>PROS ✓</span>
          {dItems(items, ["Pro 1", "Pro 2", "Pro 3", "", "", ""]).slice(0, 3).map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: SPACING.xs, marginBottom: SPACING.xs }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#16a34a" }} />
              <span style={{ fontSize: 18, color: "#166534", fontWeight: 700 }}>{item || `Pro ${i + 1}`}</span>
            </div>
          ))}
        </div>
        <div style={{ background: "#fef2f2", borderRadius: RADIUS.cardLg, border: "2px solid #fca5a5", padding: SPACING.md }}>
          <span style={{ fontSize: 16, color: "#dc2626", fontWeight: 800, letterSpacing: 3, display: "block", marginBottom: SPACING.sm }}>CONS ✗</span>
          {dItems(items, ["", "", "", "Con 1", "Con 2", "Con 3"]).slice(3, 6).map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: SPACING.xs, marginBottom: SPACING.xs }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#dc2626" }} />
              <span style={{ fontSize: 18, color: "#991b1b", fontWeight: 700 }}>{item || `Con ${i + 1}`}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#0f172a", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#94a3b8", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 325 ─── Boxing match poster */
export const Template325: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#111827" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <span style={{ fontSize: 14, color: "#fbbf24", fontWeight: 800, letterSpacing: 8 }}>⚡ BATTLE ROYALE ⚡</span>
      <h1 style={{ fontSize: 62, lineHeight: 1.06, color: "#fff", fontWeight: 900, marginTop: SPACING.sm }}>{title}</h1>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: SPACING.md, padding: `${SPACING.lg}px ${SPACING.hero}px` }}>
      {[{ l: "CHALLENGER", p: "$29", c: "#3b82f6" }, { l: "CHAMPION", p: "$99", c: "#f59e0b" }].map((card, i) => (
        <div key={i} style={{ background: "#1f2937", borderRadius: RADIUS.cardLg, border: `2px solid ${card.c}`, overflow: "hidden" }}>
          <div style={{ background: card.c, padding: `${SPACING.sm}px`, textAlign: "center" }}>
            <span style={{ fontSize: 13, color: "#fff", fontWeight: 800, letterSpacing: 4 }}>{card.l}</span>
          </div>
          <div style={{ padding: SPACING.lg, textAlign: "center" }}>
            <div style={{ fontSize: 48, fontWeight: 900, color: card.c }}>{card.p}</div>
          </div>
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", height: 400, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.15 }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent, #111827)" }} />
      <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ background: "#fbbf24", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
          <span style={{ fontSize: 22, color: "#111827", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 13, color: "#6b7280", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 326 ─── Split screen phone mockup */
export const Template326: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fff" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 58, lineHeight: 1.06, color: "#111", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ position: "relative", height: 760, margin: `${SPACING.md}px ${SPACING.hero}px`, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", top: 0, left: 0, width: "50%", height: "100%", background: "rgba(239,68,68,0.12)" }} />
      <div style={{ position: "absolute", top: 0, right: 0, width: "50%", height: "100%", background: "rgba(34,197,94,0.12)" }} />
      <div style={{ position: "absolute", top: 0, left: "50%", width: 4, height: "100%", background: "#fff", transform: "translateX(-50%)" }} />
      <div style={{ position: "absolute", top: SPACING.md, left: SPACING.md, background: "#ef4444", borderRadius: RADIUS.button, padding: `4px ${SPACING.sm}px` }}>
        <span style={{ fontSize: 13, color: "#fff", fontWeight: 800 }}>BEFORE</span>
      </div>
      <div style={{ position: "absolute", top: SPACING.md, right: SPACING.md, background: "#22c55e", borderRadius: RADIUS.button, padding: `4px ${SPACING.sm}px` }}>
        <span style={{ fontSize: 13, color: "#fff", fontWeight: 800 }}>AFTER</span>
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#111", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#999", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 327 ─── Rating stars side by side with winner */
export const Template327: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#faf5ff" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 58, lineHeight: 1.06, color: "#3b0764", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: SPACING.md, padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      {[{ l: "OPTION A", s: 5, c: "#7c3aed" }, { l: "OPTION B", s: 3, c: "#a855f7" }].map((opt, i) => (
        <div key={i} style={{ background: "#fff", borderRadius: RADIUS.cardLg, padding: SPACING.lg, border: `2px solid ${opt.c}20`, boxShadow: SHADOW.subtle }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: SPACING.sm }}>
            <span style={{ fontSize: 16, color: opt.c, fontWeight: 800, letterSpacing: 4 }}>{opt.l}</span>
            <span style={{ fontSize: 28, fontWeight: 900, color: opt.c }}>{opt.s}.0</span>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {[1,2,3,4,5].map(star => <SvgStar key={star} size={30} color={star <= opt.s ? opt.c : "#e9d5ff"} />)}
          </div>
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", height: 400, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent, rgba(59,7,100,0.7))" }} />
      <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ background: "#7c3aed", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
          <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 13, color: "#ddd", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 328 ─── Radar chart overlay comparison */
export const Template328: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0f172a" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 56, lineHeight: 1.06, color: "#fff", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "flex", justifyContent: "center", padding: `${SPACING.xl}px 0` }}>
      <svg width="340" height="340" viewBox="0 0 340 340">
        {[120, 80, 40].map((r, i) => <circle key={i} cx="170" cy="170" r={r} fill="none" stroke="rgba(148,163,184,0.1)" strokeWidth="1" />)}
        <polygon points="170,60 270,140 240,260 100,260 70,140" fill="rgba(59,130,246,0.15)" stroke="#3b82f6" strokeWidth="2" />
        <polygon points="170,80 250,150 220,240 120,240 90,150" fill="rgba(239,68,68,0.1)" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5" />
      </svg>
    </div>
    <div style={{ display: "flex", justifyContent: "center", gap: SPACING.xl, padding: `0 ${SPACING.hero}px` }}>
      <div style={{ display: "flex", alignItems: "center", gap: SPACING.xs }}>
        <div style={{ width: 16, height: 4, background: "#3b82f6" }} />
        <span style={{ fontSize: 14, color: "#93c5fd", fontWeight: 700 }}>Option A</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: SPACING.xs }}>
        <div style={{ width: 16, height: 4, background: "#ef4444" }} />
        <span style={{ fontSize: 14, color: "#fca5a5", fontWeight: 700 }}>Option B</span>
      </div>
    </div>
    <div style={{ padding: `${SPACING.lg}px ${SPACING.hero}px` }}>
      <div style={{ height: 360, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#3b82f6", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#64748b", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 329 ─── Two doors / two paths */
export const Template329: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fafaf9" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 56, lineHeight: 1.06, color: "#1c1917", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "flex", gap: SPACING.lg, padding: `${SPACING.md}px ${SPACING.hero}px`, height: 600 }}>
      {[{ label: dItems(items, ["Path A", "Path B"])[0], c: "#3b82f6", emoji: "🚪" }, { label: dItems(items, ["Path A", "Path B"])[1], c: "#f59e0b", emoji: "🚪" }].map((door, i) => (
        <div key={i} style={{ flex: 1, background: `${door.c}10`, border: `2px solid ${door.c}`, borderRadius: `${RADIUS.hero}px ${RADIUS.hero}px 0 0`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: SPACING.md }}>
          <span style={{ fontSize: 64 }}>{door.emoji}</span>
          <span style={{ fontSize: 24, color: door.c, fontWeight: 900 }}>{door.label}</span>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 260, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#1c1917", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#a8a29e", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 330 ─── Price tag comparison */
export const Template330: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#ecfdf5" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 56, lineHeight: 1.06, color: "#064e3b", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "flex", gap: SPACING.lg, padding: `${SPACING.md}px ${SPACING.hero}px`, justifyContent: "center" }}>
      {[{ label: "BASIC", price: "$29", c: "#059669" }, { label: "PRO", price: "$79", c: "#d97706" }].map((p, i) => (
        <div key={i} style={{ width: 360, background: "#fff", borderRadius: RADIUS.cardLg, border: `3px solid ${p.c}`, padding: SPACING.xl, textAlign: "center", boxShadow: SHADOW.medium }}>
          <span style={{ fontSize: 14, color: p.c, fontWeight: 800, letterSpacing: 4 }}>{p.label}</span>
          <div style={{ fontSize: 64, fontWeight: 900, color: p.c, margin: `${SPACING.md}px 0` }}>{p.price}</div>
          <span style={{ fontSize: 16, color: "#6b7280" }}>/ month</span>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.lg}px ${SPACING.hero}px` }}>
      <div style={{ height: 380, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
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

/* ─── 331-340 ─── Remaining comparison variants, each unique */

export const Template331: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fff" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <span style={{ fontSize: 13, color: "#6b7280", fontWeight: 800, letterSpacing: 8 }}>SPEC SHEET</span>
      <h1 style={{ fontSize: 54, lineHeight: 1.06, color: "#111", fontWeight: 900, marginTop: SPACING.sm }}>{title}</h1>
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      {dItems(items, ["Speed", "Battery", "Display", "Camera", "Storage"]).slice(0, 5).map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", padding: `${SPACING.sm}px 0`, borderBottom: "1px solid #f1f1f1" }}>
          <span style={{ width: 200, fontSize: 18, color: "#6b7280", fontWeight: 600 }}>{item}</span>
          <div style={{ flex: 1, display: "flex", gap: 4 }}>
            <div style={{ height: 20, flex: 70 + i * 5, background: "#3b82f6", borderRadius: 4 }} />
            <div style={{ height: 20, flex: 50 + i * 8, background: "#f43f5e", borderRadius: 4 }} />
          </div>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.lg}px ${SPACING.hero}px` }}>
      <div style={{ height: 420, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#111", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#999", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

export const Template332: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1c1111" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 58, lineHeight: 1.06, color: "#fff", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "flex", gap: SPACING.xl, padding: `${SPACING.lg}px ${SPACING.hero}px`, justifyContent: "center" }}>
      {[{ l: "A", pct: 75, c: "#3b82f6" }, { l: "B", pct: 45, c: "#ef4444" }].map(t => (
        <div key={t.l} style={{ textAlign: "center" }}>
          <div style={{ width: 60, height: 300, background: "#2a1515", borderRadius: 30, position: "relative", overflow: "hidden", margin: "0 auto" }}>
            <div style={{ position: "absolute", bottom: 0, width: "100%", height: `${t.pct}%`, background: t.c, borderRadius: 30 }} />
          </div>
          <span style={{ fontSize: 22, color: t.c, fontWeight: 800, marginTop: SPACING.sm, display: "block" }}>{t.l}: {t.pct}%</span>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.lg}px ${SPACING.hero}px` }}>
      <div style={{ height: 380, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#3b82f6", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#6b3333", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

export const Template333: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0f172a" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <span style={{ fontSize: 13, color: "#fbbf24", fontWeight: 800, letterSpacing: 8 }}>🏁 RACE COMPARISON</span>
      <h1 style={{ fontSize: 56, lineHeight: 1.06, color: "#fff", fontWeight: 900, marginTop: SPACING.sm }}>{title}</h1>
    </div>
    <div style={{ padding: `${SPACING.lg}px ${SPACING.hero}px` }}>
      {[{ l: "Option A", w: "85%", c: "#22c55e", pos: "1ST 🏆" }, { l: "Option B", w: "65%", c: "#3b82f6", pos: "2ND" }].map(r => (
        <div key={r.l} style={{ marginBottom: SPACING.xl }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
            <span style={{ fontSize: 18, color: r.c, fontWeight: 700 }}>{r.l}</span>
            <span style={{ fontSize: 18, color: r.c, fontWeight: 900 }}>{r.pos}</span>
          </div>
          <div style={{ width: "100%", height: 28, background: "#1e293b", borderRadius: 14 }}>
            <div style={{ width: r.w, height: "100%", background: r.c, borderRadius: 14 }} />
          </div>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 480, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#fbbf24", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#0f172a", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#6b7280", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

export const Template334: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fef3c7" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 56, lineHeight: 1.06, color: "#451a03", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "flex", justifyContent: "center", padding: `${SPACING.xl}px 0` }}>
      <svg width="300" height="300" viewBox="0 0 300 300">
        <circle cx="150" cy="150" r="130" fill="#f59e0b" />
        <path d="M 150 150 L 150 20 A 130 130 0 0 1 280 150 Z" fill="#dc2626" />
        <circle cx="150" cy="150" r="40" fill="#fef3c7" />
        <text x="80" y="100" fill="#fff" fontSize="20" fontWeight="800">60%</text>
        <text x="200" y="200" fill="#fff" fontSize="20" fontWeight="800">40%</text>
      </svg>
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 380, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#92400e", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#fef3c7", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#a16207", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

export const Template335: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#111" }}>
    <div style={{ height: 600, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", top: 0, width: "100%", height: 600, background: "linear-gradient(transparent, #111)" }} />
    </div>
    <div style={{ padding: `0 ${SPACING.hero}px`, textAlign: "center" }}>
      <span style={{ fontSize: 64 }}>⚔️</span>
      <h1 style={{ fontSize: 60, lineHeight: 1.06, color: "#fff", fontWeight: 900, marginTop: SPACING.sm }}>{title}</h1>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#ef4444", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#555", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

export const Template336: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#f8fafc" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <span style={{ fontSize: 13, color: "#6b7280", fontWeight: 800, letterSpacing: 8 }}>REPORT CARD</span>
      <h1 style={{ fontSize: 54, lineHeight: 1.06, color: "#0f172a", fontWeight: 900, marginTop: SPACING.sm }}>{title}</h1>
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      {dItems(items, ["Design", "Performance", "Value", "Support", "Overall"]).slice(0, 5).map((item, i) => (
        <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: `${SPACING.sm}px ${SPACING.md}px`, background: i % 2 === 0 ? "#fff" : "transparent", borderRadius: RADIUS.button }}>
          <span style={{ fontSize: 22, color: "#374151", fontWeight: 700 }}>{item}</span>
          <span style={{ fontSize: 28, fontWeight: 900, color: ["#22c55e", "#22c55e", "#f59e0b", "#3b82f6", "#22c55e"][i] }}>{["A+", "A", "B+", "A-", "A"][i]}</span>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 380, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#0f172a", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#94a3b8", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

export const Template337: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1a1a1a" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <span style={{ fontSize: 13, color: "#22c55e", fontWeight: 800, letterSpacing: 8 }}>🚦 TRAFFIC LIGHT</span>
      <h1 style={{ fontSize: 56, lineHeight: 1.06, color: "#fff", fontWeight: 900, marginTop: SPACING.sm }}>{title}</h1>
    </div>
    <div style={{ padding: `${SPACING.lg}px ${SPACING.hero}px` }}>
      {dItems(items, ["Great feature", "Good enough", "Needs work"]).slice(0, 3).map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: SPACING.md, marginBottom: SPACING.lg }}>
          <div style={{ width: 48, height: 48, borderRadius: "50%", background: ["#22c55e", "#f59e0b", "#ef4444"][i], boxShadow: `0 0 20px ${["#22c55e", "#f59e0b", "#ef4444"][i]}40` }} />
          <span style={{ fontSize: 24, color: "#d1d5db", fontWeight: 700 }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 460, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#22c55e", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#1a1a1a", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#555", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

export const Template338: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #0a0a0a, #1a1a1a)" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 58, lineHeight: 1.06, color: "#fff", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: SPACING.lg, padding: `${SPACING.xl}px ${SPACING.hero}px`, height: 400 }}>
      <div style={{ width: 200, height: 220, background: "#94a3b8", borderRadius: `${RADIUS.cardSm}px ${RADIUS.cardSm}px 0 0`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 40 }}>🥈</span><span style={{ fontSize: 16, color: "#fff", fontWeight: 800 }}>2ND</span>
      </div>
      <div style={{ width: 200, height: 320, background: "#d4af37", borderRadius: `${RADIUS.cardSm}px ${RADIUS.cardSm}px 0 0`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 48 }}>🥇</span><span style={{ fontSize: 18, color: "#fff", fontWeight: 900 }}>1ST</span>
      </div>
      <div style={{ width: 200, height: 160, background: "#b45309", borderRadius: `${RADIUS.cardSm}px ${RADIUS.cardSm}px 0 0`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 36 }}>🥉</span><span style={{ fontSize: 14, color: "#fff", fontWeight: 800 }}>3RD</span>
      </div>
    </div>
    <div style={{ padding: `${SPACING.lg}px ${SPACING.hero}px` }}>
      <div style={{ height: 360, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#d4af37", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#0a0a0a", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#555", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

export const Template339: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(135deg, #f43f5e, #ec4899)" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 58, lineHeight: 1.06, color: "#fff", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "flex", gap: SPACING.xl, padding: `${SPACING.lg}px ${SPACING.hero}px`, justifyContent: "center" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ width: 160, height: 160, borderRadius: "50%", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto" }}>
          <span style={{ fontSize: 64 }}>👎</span>
        </div>
        <span style={{ fontSize: 18, color: "#fff", fontWeight: 800, marginTop: SPACING.sm, display: "block" }}>SKIP</span>
      </div>
      <div style={{ textAlign: "center" }}>
        <div style={{ width: 160, height: 160, borderRadius: "50%", background: "rgba(255,255,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto", boxShadow: "0 0 30px rgba(255,255,255,0.2)" }}>
          <span style={{ fontSize: 64 }}>👍</span>
        </div>
        <span style={{ fontSize: 18, color: "#fff", fontWeight: 800, marginTop: SPACING.sm, display: "block" }}>PICK</span>
      </div>
    </div>
    <div style={{ padding: `${SPACING.lg}px ${SPACING.hero}px` }}>
      <div style={{ height: 440, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#fff", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#f43f5e", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

export const Template340: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#f0fdf4" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <span style={{ fontSize: 13, color: "#059669", fontWeight: 800, letterSpacing: 8 }}>🛒 SHOPPING COMPARISON</span>
      <h1 style={{ fontSize: 54, lineHeight: 1.06, color: "#064e3b", fontWeight: 900, marginTop: SPACING.sm }}>{title}</h1>
    </div>
    <div style={{ display: "flex", gap: SPACING.md, padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      {[{ l: "Budget Pick", p: "$29", c: "#059669" }, { l: "Premium Pick", p: "$89", c: "#d97706" }].map((item, i) => (
        <div key={i} style={{ flex: 1, background: "#fff", borderRadius: RADIUS.cardLg, overflow: "hidden", border: `2px solid ${item.c}`, boxShadow: SHADOW.subtle }}>
          <div style={{ height: 280, overflow: "hidden" }}>
            <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: i > 0 ? "brightness(1.1)" : "none" }} />
          </div>
          <div style={{ padding: SPACING.md, textAlign: "center" }}>
            <span style={{ fontSize: 13, color: item.c, fontWeight: 800, letterSpacing: 3 }}>{item.l}</span>
            <div style={{ fontSize: 36, fontWeight: 900, color: item.c, marginTop: SPACING.xs }}>{item.p}</div>
          </div>
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#059669", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#6b7280", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);
