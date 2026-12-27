import React from "react";
import type { PinTemplateProps } from "./types";
import { SPACING, RADIUS, SHADOW, RatingBar } from "./templateUtils";

const imgErr = (e: React.SyntheticEvent<HTMLImageElement>) => {
  (e.target as HTMLImageElement).style.opacity = "0";
};
const dItems = (items: string[] | undefined, fallbacks: string[]) => items?.length ? items : fallbacks;

/* ─── 281 ─── Dashboard with stat cards grid */
export const Template281: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0b1628" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: 1000, height: 400, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.2 }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent, #0b1628)" }} />
    </div>
    <div style={{ position: "relative", padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <span style={{ fontSize: 13, color: "#4fc3f7", fontWeight: 800, letterSpacing: 8 }}>DATA INSIGHTS</span>
      <h1 style={{ fontSize: 64, lineHeight: 1.06, color: "#fff", fontWeight: 900, marginTop: SPACING.sm }}>{title}</h1>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: SPACING.md, padding: `${SPACING.lg}px ${SPACING.hero}px` }}>
      {dItems(items, ["87% Growth", "2.4K Users", "52% Reach", "96% Score"]).slice(0, 4).map((stat, i) => (
        <div key={i} style={{ background: "rgba(79,195,247,0.06)", border: "1px solid rgba(79,195,247,0.15)", borderRadius: RADIUS.cardLg, padding: `${SPACING.lg}px ${SPACING.md}px`, textAlign: "center" }}>
          <div style={{ fontSize: 32, fontWeight: 900, color: "#4fc3f7", marginBottom: SPACING.xs }}>{stat}</div>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 360, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.5 }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#4fc3f7", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#0b1628", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#556677", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 282 ─── Vertical timeline with numbered nodes */
export const Template282: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fffaf5" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <span style={{ fontSize: 13, color: "#e8740c", fontWeight: 800, letterSpacing: 8 }}>TIMELINE</span>
      <h1 style={{ fontSize: 62, lineHeight: 1.06, color: "#1a1a1a", fontWeight: 900, marginTop: SPACING.sm }}>{title}</h1>
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px 0 120px` }}>
      {dItems(items, ["Phase 1: Research", "Phase 2: Design", "Phase 3: Build", "Phase 4: Launch", "Phase 5: Scale"]).slice(0, 5).map((item, i) => (
        <div key={i} style={{ display: "flex", gap: SPACING.md, marginBottom: 4 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: "#e8740c", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 20, fontWeight: 900, color: "#fff" }}>{i + 1}</span>
            </div>
            {i < 4 && <div style={{ width: 3, height: 40, background: "#fed7aa" }} />}
          </div>
          <div style={{ background: i % 2 === 0 ? "rgba(232,116,12,0.05)" : "transparent", borderRadius: RADIUS.cardSm, padding: `${SPACING.sm}px ${SPACING.md}px`, flex: 1 }}>
            <span style={{ fontSize: 24, color: "#1a1a1a", fontWeight: 700 }}>{item}</span>
          </div>
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", height: 300, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent, rgba(0,0,0,0.7))" }} />
      <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ background: "#e8740c", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
          <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 13, color: "#ccc", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 283 ─── Donut chart with center stat */
export const Template283: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0f172a" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 60, lineHeight: 1.06, color: "#fff", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "flex", justifyContent: "center", padding: `${SPACING.lg}px 0` }}>
      <svg width="320" height="320" viewBox="0 0 320 320">
        <circle cx="160" cy="160" r="130" fill="none" stroke="#1e293b" strokeWidth="24" />
        <circle cx="160" cy="160" r="130" fill="none" stroke="#38bdf8" strokeWidth="24" strokeDasharray={2 * Math.PI * 130} strokeDashoffset={2 * Math.PI * 130 * 0.15} transform="rotate(-90 160 160)" strokeLinecap="round" />
        <text x="160" y="150" textAnchor="middle" fill="#38bdf8" fontSize="64" fontWeight="900">85%</text>
        <text x="160" y="190" textAnchor="middle" fill="#64748b" fontSize="18" fontWeight="700">COMPLETE</text>
      </svg>
    </div>
    <div style={{ padding: `0 ${SPACING.hero}px` }}>
      {dItems(items, ["Quality: 92%", "Speed: 78%", "Value: 88%", "Trust: 95%"]).slice(0, 4).map((item, i) => (
        <RatingBar key={i} label={item} percent={[92, 78, 88, 95][i]} barColor="#38bdf8" trackColor="#1e293b" textColor="#64748b" />
      ))}
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", height: 280, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.15 }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent, #0f172a)" }} />
      <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ background: "#38bdf8", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
          <span style={{ fontSize: 22, color: "#0f172a", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 13, color: "#475569", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 284 ─── Horizontal progress bars stacked */
export const Template284: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0d2b2e" }}>
    <div style={{ height: 440, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", top: 0, width: "100%", height: 440, background: "linear-gradient(transparent 50%, #0d2b2e)" }} />
    </div>
    <div style={{ padding: `${SPACING.lg}px ${SPACING.hero}px` }}>
      <h1 style={{ fontSize: 58, lineHeight: 1.06, color: "#fff", fontWeight: 900, marginBottom: SPACING.xl }}>{title}</h1>
      {dItems(items, ["IMPACT", "QUALITY", "SPEED", "VALUE", "TRUST"]).slice(0, 5).map((item, i) => (
        <RatingBar key={i} label={item} percent={[92, 78, 65, 88, 71][i]} barColor="#2dd4bf" trackColor="rgba(126,200,200,0.1)" textColor="#7ec8c8" />
      ))}
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#2dd4bf", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#0d2b2e", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#4a7a7a", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 285 ─── Pyramid/funnel narrowing sections */
export const Template285: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #1e1b4b, #312e81)" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 58, lineHeight: 1.06, color: "#fff", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px`, display: "flex", flexDirection: "column", alignItems: "center" }}>
      {dItems(items, ["Awareness", "Interest", "Desire", "Action"]).slice(0, 4).map((item, i) => (
        <div key={i} style={{ width: `${90 - i * 15}%`, background: `rgba(129,140,248,${0.1 + i * 0.08})`, border: "1px solid rgba(129,140,248,0.2)", borderRadius: RADIUS.cardSm, padding: `${SPACING.md}px ${SPACING.lg}px`, marginBottom: SPACING.sm, textAlign: "center" }}>
          <span style={{ fontSize: 24, color: "#c7d2fe", fontWeight: 700 }}>{item}</span>
        </div>
      ))}
      <div style={{ width: 0, height: 0, borderLeft: "40px solid transparent", borderRight: "40px solid transparent", borderTop: "30px solid rgba(129,140,248,0.3)", marginTop: SPACING.sm }} />
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", height: 360, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.15 }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent, #1e1b4b)" }} />
      <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ background: "#818cf8", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
          <span style={{ fontSize: 22, color: "#1e1b4b", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 13, color: "#6366f1", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 286 ─── Flowchart with arrow connections */
export const Template286: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(160deg, #1a0533, #2d1b69)" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <span style={{ fontSize: 13, color: "#b388ff", fontWeight: 800, letterSpacing: 8 }}>PROCESS FLOW</span>
      <h1 style={{ fontSize: 58, lineHeight: 1.06, color: "#fff", fontWeight: 900, marginTop: SPACING.sm }}>{title}</h1>
    </div>
    <div style={{ padding: `${SPACING.md}px 100px`, display: "flex", flexDirection: "column", alignItems: "center" }}>
      {dItems(items, ["Step 1: Discover", "Step 2: Analyze", "Step 3: Execute", "Step 4: Deliver"]).slice(0, 4).map((item, i) => (
        <React.Fragment key={i}>
          <div style={{ width: 800, background: "rgba(179,136,255,0.06)", border: "1px solid rgba(179,136,255,0.2)", borderRadius: RADIUS.cardLg, padding: `${SPACING.md}px ${SPACING.lg}px`, display: "flex", alignItems: "center", gap: SPACING.md }}>
            <div style={{ width: 48, height: 48, borderRadius: RADIUS.cardSm, background: "#7c4dff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <span style={{ fontSize: 20, fontWeight: 900, color: "#fff" }}>{i + 1}</span>
            </div>
            <span style={{ fontSize: 24, color: "#e0d4ff", fontWeight: 700 }}>{item}</span>
          </div>
          {i < 3 && <div style={{ width: 3, height: 28, background: "rgba(179,136,255,0.25)" }} />}
        </React.Fragment>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", height: 320, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.15 }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent, #1a0533)" }} />
      <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ background: "#7c4dff", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
          <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 13, color: "#6644aa", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 287 ─── Pie segments with legends */
export const Template287: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#f0fdf4" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 58, lineHeight: 1.06, color: "#14532d", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "flex", justifyContent: "center", padding: `${SPACING.md}px 0` }}>
      <svg width="280" height="280" viewBox="0 0 280 280">
        {[{ pct: 40, color: "#16a34a", offset: 0 }, { pct: 30, color: "#4ade80", offset: 40 }, { pct: 20, color: "#86efac", offset: 70 }, { pct: 10, color: "#bbf7d0", offset: 90 }].map((seg, i) => {
          const c = 2 * Math.PI * 110;
          return <circle key={i} cx="140" cy="140" r="110" fill="none" stroke={seg.color} strokeWidth="40" strokeDasharray={`${c * seg.pct / 100} ${c}`} strokeDashoffset={-c * seg.offset / 100} transform="rotate(-90 140 140)" />;
        })}
      </svg>
    </div>
    <div style={{ padding: `0 ${SPACING.hero}px` }}>
      {dItems(items, ["Growth: 40%", "Engagement: 30%", "Reach: 20%", "Conversions: 10%"]).slice(0, 4).map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: SPACING.sm, marginBottom: SPACING.sm }}>
          <div style={{ width: 16, height: 16, borderRadius: 4, background: ["#16a34a", "#4ade80", "#86efac", "#bbf7d0"][i] }} />
          <span style={{ fontSize: 22, color: "#14532d", fontWeight: 700 }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 280, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#16a34a", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#6b9e6b", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 288 ─── Thermometer gauge fill */
export const Template288: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1c1111" }}>
    <div style={{ height: 420, overflow: "hidden", position: "relative" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.3 }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent, #1c1111)" }} />
    </div>
    <div style={{ padding: `0 ${SPACING.hero}px` }}>
      <h1 style={{ fontSize: 60, lineHeight: 1.06, color: "#fff", fontWeight: 900, marginBottom: SPACING.lg }}>{title}</h1>
      {/* Thermometer */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: SPACING.xl, marginBottom: SPACING.lg }}>
        <div style={{ width: 60, height: 400, background: "#2a1515", borderRadius: 30, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", bottom: 0, width: "100%", height: "75%", background: "linear-gradient(180deg, #ef4444, #dc2626)", borderRadius: 30 }} />
          <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: 80, height: 80, borderRadius: "50%", background: "#ef4444" }} />
        </div>
        <div>
          {dItems(items, ["150K+ Views", "3X Engagement", "48H Trending", "92% Retention"]).slice(0, 4).map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: SPACING.sm, marginBottom: SPACING.md }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#ef4444" }} />
              <span style={{ fontSize: 22, color: "#fca5a5", fontWeight: 700 }}>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#ef4444", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#6b3333", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 289 ─── Bar chart with labels */
export const Template289: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fff" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <div style={{ width: 60, height: 4, background: "#3b82f6", marginBottom: SPACING.md }} />
      <h1 style={{ fontSize: 58, lineHeight: 1.06, color: "#0f172a", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ padding: `${SPACING.lg}px ${SPACING.hero}px`, display: "flex", alignItems: "flex-end", gap: SPACING.md, height: 500, justifyContent: "center" }}>
      {[85, 60, 92, 45, 78].map((h, i) => (
        <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: SPACING.xs }}>
          <span style={{ fontSize: 18, fontWeight: 900, color: "#3b82f6" }}>{h}%</span>
          <div style={{ width: 80, height: h * 3.5, background: `rgba(59,130,246,${0.3 + i * 0.15})`, borderRadius: `${RADIUS.button}px ${RADIUS.button}px 0 0` }} />
          <span style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>{dItems(items, ["Q1", "Q2", "Q3", "Q4", "Q5"])[i]}</span>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 300, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#3b82f6", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#94a3b8", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 290 ─── Number line / ruler scale */
export const Template290: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fafaf9" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 58, lineHeight: 1.06, color: "#1c1917", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ padding: `${SPACING.lg}px ${SPACING.hero}px` }}>
      {dItems(items, ["10X faster results", "97% success rate", "5M+ people reached", "24/7 availability", "100% satisfaction"]).slice(0, 5).map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: SPACING.md, marginBottom: SPACING.lg }}>
          <div style={{ width: 100, height: 100, borderRadius: "50%", background: ["#f43f5e", "#8b5cf6", "#0ea5e9", "#f59e0b", "#22c55e"][i], display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: SHADOW.subtle }}>
            <span style={{ fontSize: 32, fontWeight: 900, color: "#fff" }}>{i + 1}</span>
          </div>
          <span style={{ fontSize: 24, color: "#374151", fontWeight: 700 }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ padding: `0 ${SPACING.hero}px` }}>
      <div style={{ height: 280, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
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

/* ─── 291-300 Remaining infographic variants — each unique layout */

/* ─── 291 ─── Speedometer/gauge dial */
export const Template291: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#111827" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 58, lineHeight: 1.06, color: "#fff", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "flex", justifyContent: "center", padding: `${SPACING.xl}px 0` }}>
      <svg width="300" height="180" viewBox="0 0 300 180">
        <path d="M 30 160 A 120 120 0 0 1 270 160" fill="none" stroke="#1f2937" strokeWidth="20" strokeLinecap="round" />
        <path d="M 30 160 A 120 120 0 0 1 230 50" fill="none" stroke="#22c55e" strokeWidth="20" strokeLinecap="round" />
        <text x="150" y="140" textAnchor="middle" fill="#22c55e" fontSize="48" fontWeight="900">87</text>
        <text x="150" y="165" textAnchor="middle" fill="#6b7280" fontSize="16" fontWeight="700">SCORE</text>
      </svg>
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 500, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#22c55e", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#111827", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#6b7280", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 292 ─── Map pins / location dots */
export const Template292: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#ecfdf5" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 56, lineHeight: 1.06, color: "#064e3b", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      {dItems(items, ["Location One", "Location Two", "Location Three", "Location Four"]).slice(0, 4).map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: SPACING.md, marginBottom: SPACING.md }}>
          <div style={{ fontSize: 28 }}>📍</div>
          <div style={{ background: "#fff", borderRadius: RADIUS.cardSm, padding: `${SPACING.md}px ${SPACING.lg}px`, flex: 1, boxShadow: SHADOW.subtle, borderLeft: "4px solid #059669" }}>
            <span style={{ fontSize: 22, color: "#064e3b", fontWeight: 700 }}>{item}</span>
          </div>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.sm}px ${SPACING.hero}px` }}>
      <div style={{ height: 400, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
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

/* ─── 293 ─── Venn diagram overlapping circles */
export const Template293: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#faf5ff" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 56, lineHeight: 1.06, color: "#3b0764", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ position: "relative", height: 400, margin: `${SPACING.lg}px auto` }}>
      <div style={{ position: "absolute", left: 200, top: 60, width: 300, height: 300, borderRadius: "50%", background: "rgba(168,85,247,0.15)", border: "2px solid rgba(168,85,247,0.3)" }} />
      <div style={{ position: "absolute", left: 500, top: 60, width: 300, height: 300, borderRadius: "50%", background: "rgba(59,130,246,0.15)", border: "2px solid rgba(59,130,246,0.3)" }} />
      <div style={{ position: "absolute", left: 350, top: 180, zIndex: 2, background: "#fff", borderRadius: 50, padding: `${SPACING.xs}px ${SPACING.md}px`, boxShadow: SHADOW.subtle }}>
        <span style={{ fontSize: 16, fontWeight: 800, color: "#7c3aed" }}>OVERLAP</span>
      </div>
    </div>
    <div style={{ padding: `0 ${SPACING.hero}px` }}>
      <div style={{ height: 380, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#7c3aed", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#7e22ce", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 294 ─── Stacked area layers */
export const Template294: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0f172a" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 58, lineHeight: 1.06, color: "#fff", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      {dItems(items, ["Layer 1: Foundation", "Layer 2: Growth", "Layer 3: Scale", "Layer 4: Dominate"]).slice(0, 4).map((item, i) => (
        <div key={i} style={{ background: `rgba(56,189,248,${0.08 + i * 0.06})`, borderRadius: RADIUS.cardSm, padding: `${SPACING.lg}px ${SPACING.xl}px`, marginBottom: 4, borderLeft: `4px solid rgba(56,189,248,${0.3 + i * 0.2})` }}>
          <span style={{ fontSize: 24, color: "#e0f2fe", fontWeight: 700 }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 380, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#38bdf8", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#0f172a", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#475569", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 295 ─── Icon grid matrix */
export const Template295: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fef3c7" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 56, lineHeight: 1.06, color: "#451a03", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: SPACING.sm, padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      {dItems(items, ["Strategy", "Design", "Build", "Test", "Launch", "Scale"]).slice(0, 6).map((item, i) => (
        <div key={i} style={{ background: "#fff", borderRadius: RADIUS.cardLg, padding: SPACING.md, textAlign: "center", boxShadow: SHADOW.subtle }}>
          <span style={{ fontSize: 36 }}>{"📊📈💹📉🎯📋".split("")[i] || "📊"}</span>
          <div style={{ fontSize: 18, color: "#78350f", fontWeight: 700, marginTop: SPACING.xs }}>{item}</div>
        </div>
      ))}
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

/* ─── 296 ─── Before/after slider */
export const Template296: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fff" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 58, lineHeight: 1.06, color: "#111", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ position: "relative", height: 680, margin: `${SPACING.md}px ${SPACING.hero}px`, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", top: 0, left: 0, width: "50%", height: "100%", background: "rgba(0,0,0,0.3)" }} />
      <div style={{ position: "absolute", top: 0, left: "50%", width: 4, height: "100%", background: "#fff" }} />
      <div style={{ position: "absolute", top: SPACING.sm, left: SPACING.sm, background: "#ef4444", borderRadius: RADIUS.button, padding: `4px ${SPACING.sm}px` }}>
        <span style={{ fontSize: 13, color: "#fff", fontWeight: 800 }}>BEFORE</span>
      </div>
      <div style={{ position: "absolute", top: SPACING.sm, right: SPACING.sm, background: "#22c55e", borderRadius: RADIUS.button, padding: `4px ${SPACING.sm}px` }}>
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

/* ─── 297 ─── Ranking podium (1st/2nd/3rd) */
export const Template297: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0a0a0a" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 58, lineHeight: 1.06, color: "#fff", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: SPACING.md, padding: `${SPACING.xl}px ${SPACING.hero}px`, height: 440 }}>
      {[{ pos: "2nd", h: 220, c: "#94a3b8", emoji: "🥈" }, { pos: "1st", h: 320, c: "#d4af37", emoji: "🥇" }, { pos: "3rd", h: 160, c: "#b45309", emoji: "🥉" }].map((p, i) => (
        <div key={i} style={{ width: 200, height: p.h, background: `${p.c}15`, border: `2px solid ${p.c}`, borderRadius: `${RADIUS.cardSm}px ${RADIUS.cardSm}px 0 0`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: SPACING.sm }}>
          <span style={{ fontSize: 44 }}>{p.emoji}</span>
          <span style={{ fontSize: 18, color: p.c, fontWeight: 800 }}>{dItems(items, ["Silver", "Gold", "Bronze"])[i]}</span>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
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

/* ─── 298 ─── Circular radar/spider chart */
export const Template298: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1e293b" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 56, lineHeight: 1.06, color: "#fff", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ display: "flex", justifyContent: "center", padding: `${SPACING.lg}px 0` }}>
      <svg width="300" height="300" viewBox="0 0 300 300">
        {[80, 60, 40].map((r, i) => <circle key={i} cx="150" cy="150" r={r} fill="none" stroke="rgba(148,163,184,0.1)" strokeWidth="1" />)}
        <polygon points="150,70 230,120 210,210 90,210 70,120" fill="rgba(56,189,248,0.15)" stroke="#38bdf8" strokeWidth="2" />
        {[[150, 70], [230, 120], [210, 210], [90, 210], [70, 120]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="6" fill="#38bdf8" />)}
      </svg>
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 420, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#38bdf8", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#1e293b", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#64748b", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 299 ─── Comparison bars side by side */
export const Template299: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fafaf9" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 56, lineHeight: 1.06, color: "#1c1917", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ padding: `${SPACING.lg}px ${SPACING.hero}px` }}>
      {dItems(items, ["Category A", "Category B", "Category C", "Category D", "Category E"]).slice(0, 5).map((item, i) => (
        <div key={i} style={{ marginBottom: SPACING.lg }}>
          <span style={{ fontSize: 16, color: "#78716c", fontWeight: 700 }}>{item}</span>
          <div style={{ display: "flex", gap: 4, marginTop: SPACING.xs }}>
            <div style={{ height: 24, width: `${50 + i * 8}%`, background: "#3b82f6", borderRadius: `${RADIUS.button}px 0 0 ${RADIUS.button}px` }} />
            <div style={{ height: 24, width: `${70 - i * 6}%`, background: "#f43f5e", borderRadius: `0 ${RADIUS.button}px ${RADIUS.button}px 0` }} />
          </div>
        </div>
      ))}
    </div>
    <div style={{ padding: `0 ${SPACING.hero}px` }}>
      <div style={{ height: 340, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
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

/* ─── 300 ─── Growth arrow ascending */
export const Template300: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #064e3b, #065f46)" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <h1 style={{ fontSize: 60, lineHeight: 1.06, color: "#ecfdf5", fontWeight: 900 }}>{title}</h1>
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <svg width="880" height="200" viewBox="0 0 880 200">
        <path d="M 0 180 Q 220 160 440 100 T 880 20" fill="none" stroke="#4ade80" strokeWidth="4" />
        <polygon points="860,0 880,20 840,20" fill="#4ade80" />
      </svg>
    </div>
    <div style={{ padding: `0 ${SPACING.hero}px` }}>
      {dItems(items, ["10X faster results", "97% success rate", "5M+ people reached"]).slice(0, 3).map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: SPACING.md, marginBottom: SPACING.md, background: "rgba(74,222,128,0.06)", borderRadius: RADIUS.cardSm, padding: `${SPACING.md}px ${SPACING.lg}px`, border: "1px solid rgba(74,222,128,0.15)" }}>
          <span style={{ fontSize: 36, fontWeight: 900, color: "#4ade80" }}>↑</span>
          <span style={{ fontSize: 24, color: "#d1fae5", fontWeight: 700 }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ padding: `${SPACING.md}px ${SPACING.hero}px` }}>
      <div style={{ height: 300, borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.xxl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#4ade80", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
        <span style={{ fontSize: 22, color: "#064e3b", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#34d399", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);
