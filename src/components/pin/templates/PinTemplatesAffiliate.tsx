import React from "react";
import type { PinTemplateProps } from "./types";
import { SvgStar, BadgeElement, StarRating, RatingBar, DisclaimerFooter, SPACING, RADIUS, SHADOW } from "./templateUtils";

const imgErr = (e: React.SyntheticEvent<HTMLImageElement>) => {
  (e.target as HTMLImageElement).style.opacity = "0";
};

/* ─── 201 ─── Full-bleed hero with floating glassmorphism review card overlay */
export const Template201: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0a0a0a" }}>
    <img src={image} onError={imgErr} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 20%, rgba(0,0,0,0.88))" }} />
    <BadgeElement text="TOP PICK" bg="linear-gradient(135deg, #d4af37, #f5d060)" />
    <div style={{ position: "absolute", bottom: 80, left: 60, right: 60, background: "rgba(255,255,255,0.07)", backdropFilter: "blur(20px)", borderRadius: RADIUS.hero, padding: `${SPACING.xl}px ${SPACING.xxl}px`, border: "1px solid rgba(255,255,255,0.1)" }}>
      <StarRating rating={4} activeColor="#d4af37" inactiveColor="#333" />
      <h1 style={{ fontSize: 58, lineHeight: 1.08, color: "#fff", fontWeight: 900, margin: `${SPACING.md}px 0` }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <RatingBar key={i} label={item} percent={95 - i * 8} barColor="#d4af37" textColor="#888" />
      ))}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: SPACING.lg }}>
        <div style={{ background: "linear-gradient(135deg, #d4af37, #f5d060)", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
          <span style={{ fontSize: 28, color: "#0a0a0a", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 14, color: "#666", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
    <DisclaimerFooter />
  </div>
);

/* ─── 202 ─── Split vertical — image left, verdict panel right */
export const Template202: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#faf5f0" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: 460, height: 1500, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 0, right: 0, width: 540, height: 1500, display: "flex", flexDirection: "column", justifyContent: "center", padding: `0 ${SPACING.xl}px` }}>
      <span style={{ fontSize: 14, color: "#ef4444", fontWeight: 800, letterSpacing: 8, marginBottom: SPACING.md }}>DEAL ALERT</span>
      <h1 style={{ fontSize: 52, lineHeight: 1.08, color: "#2d3436", fontWeight: 900, marginBottom: SPACING.lg }}>{title}</h1>
      <StarRating rating={5} size={22} activeColor="#ef4444" inactiveColor="#fecaca" />
      <div style={{ width: 60, height: 3, background: "#ef4444", margin: `${SPACING.lg}px 0` }} />
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 28, color: "#374151", fontWeight: 600, marginBottom: SPACING.sm, lineHeight: 1.3 }}>• {item}</div>
      ))}
      <div style={{ background: "#ef4444", borderRadius: RADIUS.cardSm, padding: `${SPACING.sm}px ${SPACING.xl}px`, alignSelf: "flex-start", marginTop: SPACING.lg }}>
        <span style={{ fontSize: 26, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#999", letterSpacing: 5, marginTop: SPACING.md }}>{siteName}</span>
    </div>
    <DisclaimerFooter color="rgba(0,0,0,0.2)" />
  </div>
);

/* ─── 203 ─── Stacked 3 product review cards with individual ratings */
export const Template203: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #f0fdf4 0%, #dcfce7 100%)" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <div style={{ display: "inline-block", background: "#16a34a", borderRadius: 50, padding: `6px ${SPACING.md}px`, marginBottom: SPACING.md }}>
        <span style={{ fontSize: 14, color: "#fff", fontWeight: 800, letterSpacing: 4 }}>TOP 3 PICKS</span>
      </div>
      <h1 style={{ fontSize: 56, lineHeight: 1.08, color: "#14532d", fontWeight: 900 }}>{title}</h1>
    </div>
    {[1, 2, 3].map(n => (
      <div key={n} style={{ margin: `${SPACING.sm}px ${SPACING.hero}px`, display: "flex", gap: SPACING.md, background: "#fff", borderRadius: RADIUS.cardLg, overflow: "hidden", boxShadow: SHADOW.subtle, border: n === 1 ? "2px solid #16a34a" : "1px solid #e5e7eb" }}>
        <div style={{ width: 240, height: 220, flexShrink: 0, overflow: "hidden" }}>
          <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: n > 1 ? `hue-rotate(${n * 90}deg)` : "none" }} />
        </div>
        <div style={{ padding: `${SPACING.md}px ${SPACING.md}px ${SPACING.md}px 0`, display: "flex", flexDirection: "column", justifyContent: "center", flex: 1 }}>
          <span style={{ fontSize: 15, color: "#16a34a", fontWeight: 800, letterSpacing: 3 }}>#{n} PICK</span>
          <span style={{ fontSize: 26, color: "#1c1917", fontWeight: 700, marginTop: SPACING.xs, lineHeight: 1.2 }}>{(items || [])[n - 1] || `Option ${n}`}</span>
          <div style={{ display: "flex", gap: 3, marginTop: SPACING.xs }}>
            {[1,2,3,4,5].map(s => <SvgStar key={s} size={22} color={s <= (6 - n) ? "#16a34a" : "#d1fae5"} />)}
          </div>
        </div>
      </div>
    ))}
    <div style={{ position: "absolute", bottom: SPACING.hero, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#16a34a", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
        <span style={{ fontSize: 26, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "#6b7280", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 204 ─── Circular giant score badge centered over dark image */
export const Template204: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0f172a" }}>
    <img src={image} onError={imgErr} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.25 }} />
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at center 35%, transparent 25%, #0f172a 65%)" }} />
    <div style={{ position: "absolute", top: "24%", left: "50%", transform: "translate(-50%, -50%)" }}>
      <div style={{ width: 260, height: 260, borderRadius: "50%", background: "linear-gradient(135deg, #d4af37, #f5d060)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: "0 20px 60px rgba(212,175,55,0.4)" }}>
        <span style={{ fontSize: 80, fontWeight: 900, color: "#0f172a", lineHeight: 1 }}>9.4</span>
        <span style={{ fontSize: 16, fontWeight: 800, color: "#0f172a", letterSpacing: 4 }}>SCORE</span>
      </div>
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: `0 ${SPACING.hero}px ${SPACING.hero}px` }}>
      <h1 style={{ fontSize: 64, lineHeight: 1.08, color: "#fff", fontWeight: 900, textAlign: "center", marginBottom: SPACING.md }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ textAlign: "center", fontSize: 26, color: "#94a3b8", fontWeight: 600, marginBottom: 6, lineHeight: 1.3 }}>{item}</div>
      ))}
      <div style={{ display: "flex", justifyContent: "center", marginTop: SPACING.lg, marginBottom: SPACING.sm }}>
        <div style={{ background: "#d4af37", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
          <span style={{ fontSize: 26, color: "#0f172a", fontWeight: 800 }}>{cta}</span>
        </div>
      </div>
      <div style={{ textAlign: "center" }}>
        <span style={{ fontSize: 14, color: "#475569", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
    <DisclaimerFooter />
  </div>
);

/* ─── 205 ─── Newspaper editorial with sidebar vertical strip */
export const Template205: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#faf5f0" }}>
    <div style={{ position: "absolute", top: 0, right: 0, width: 90, height: 1500, background: "#1c1917" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%) rotate(-90deg)", whiteSpace: "nowrap" }}>
        <span style={{ fontSize: 14, color: "#a8a29e", letterSpacing: 8, fontWeight: 700 }}>EXPERT REVIEW</span>
      </div>
    </div>
    <div style={{ width: 910, padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <div style={{ width: "100%", height: 3, background: "#1c1917", marginBottom: SPACING.md }} />
      <h1 style={{ fontSize: 72, lineHeight: 1.04, color: "#1c1917", fontWeight: 900, fontStyle: "italic", marginBottom: SPACING.md }}>{title}</h1>
      <div style={{ width: "100%", height: 1, background: "#d6d3d1", marginBottom: SPACING.lg }} />
    </div>
    <div style={{ width: 910, padding: `0 ${SPACING.hero}px` }}>
      <div style={{ width: 780, height: 480, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </div>
    <div style={{ width: 910, padding: `${SPACING.lg}px ${SPACING.hero}px` }}>
      {(items || []).slice(0, 4).map((item, i) => (
        <div key={i} style={{ fontSize: 26, color: "#57534e", fontWeight: 600, marginBottom: SPACING.xs, lineHeight: 1.3 }}>— {item}</div>
      ))}
      <StarRating rating={4} size={22} activeColor="#1c1917" inactiveColor="#d6d3d1" />
    </div>
    <div style={{ position: "absolute", bottom: SPACING.hero, left: SPACING.hero }}>
      <div style={{ background: "#1c1917", padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
        <span style={{ fontSize: 24, color: "#faf5f0", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#a8a29e", letterSpacing: 5, marginTop: SPACING.sm, display: "block" }}>{siteName}</span>
    </div>
    <DisclaimerFooter color="rgba(0,0,0,0.15)" />
  </div>
);

/* ─── 206 ─── Feature comparison table with star grid */
export const Template206: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fff" }}>
    <div style={{ height: 380, overflow: "hidden", position: "relative" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent 40%, #fff)" }} />
    </div>
    <div style={{ padding: `0 ${SPACING.hero}px` }}>
      <h1 style={{ fontSize: 54, lineHeight: 1.08, color: "#111", fontWeight: 900, marginBottom: SPACING.lg }}>{title}</h1>
      <div style={{ border: "2px solid #e5e7eb", borderRadius: RADIUS.cardLg, overflow: "hidden" }}>
        {(items || ["Design", "Quality", "Value", "Durability", "Support"]).slice(0, 5).map((f, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: `${SPACING.sm}px ${SPACING.md}px`, background: i % 2 === 0 ? "#f9fafb" : "#fff", borderBottom: i < 4 ? "1px solid #f3f4f6" : "none" }}>
            <span style={{ fontSize: 24, color: "#374151", fontWeight: 700, width: 240 }}>{f}</span>
            <div style={{ display: "flex", gap: 3 }}>
              {[1,2,3,4,5].map(s => <SvgStar key={s} size={24} color={s <= (5 - i % 2) ? "#f59e0b" : "#e5e7eb"} />)}
            </div>
          </div>
        ))}
      </div>
    </div>
    <div style={{ position: "absolute", bottom: SPACING.hero, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#111", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
        <span style={{ fontSize: 26, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "#9ca3af", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 207 ─── Polaroid photo with handwritten verdict label */
export const Template207: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#f5f0e8" }}>
    <div style={{ position: "absolute", top: 100, left: "50%", transform: "translateX(-50%) rotate(-2deg)", width: 760, background: "#fff", padding: "40px 40px 140px", boxShadow: SHADOW.strong }}>
      <div style={{ width: "100%", height: 600, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ marginTop: SPACING.lg }}>
        <span style={{ fontSize: 36, color: "#92400e", fontWeight: 300, fontStyle: "italic" }}>Verdict: Must-Have!</span>
      </div>
    </div>
    <BadgeElement text="REVIEWED" bg="#92400e" color="#fef3c7" />
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: `${SPACING.xxl}px ${SPACING.hero}px ${SPACING.hero}px` }}>
      <h1 style={{ fontSize: 52, lineHeight: 1.08, color: "#451a03", fontWeight: 900, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 2).map((item, i) => (
        <div key={i} style={{ fontSize: 26, color: "#78350f", fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>✦ {item}</div>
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

/* ─── 208 ─── Diagonal split — two triangles with contrasting tone */
export const Template208: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#18181b" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", clipPath: "polygon(0 0, 100% 0, 0 100%)", overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(16,185,129,0.15)" }} />
    </div>
    <div style={{ position: "absolute", top: SPACING.xl, left: SPACING.hero, background: "rgba(255,255,255,0.15)", borderRadius: RADIUS.button, padding: `6px ${SPACING.md}px` }}>
      <span style={{ fontSize: 18, color: "#fff", fontWeight: 800 }}>BEFORE</span>
    </div>
    <div style={{ position: "absolute", bottom: 320, right: SPACING.hero, background: "#10b981", borderRadius: RADIUS.button, padding: `6px ${SPACING.md}px` }}>
      <span style={{ fontSize: 18, color: "#fff", fontWeight: 800 }}>AFTER</span>
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: `${SPACING.xxl}px ${SPACING.hero}px ${SPACING.hero}px` }}>
      <h1 style={{ fontSize: 60, lineHeight: 1.08, color: "#fff", fontWeight: 900, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 26, color: "#a1a1aa", fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>→ {item}</div>
      ))}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: SPACING.lg }}>
        <div style={{ background: "#10b981", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
          <span style={{ fontSize: 26, color: "#fff", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 14, color: "#71717a", letterSpacing: 5 }}>{siteName}</span>
      </div>
    </div>
    <DisclaimerFooter />
  </div>
);

/* ─── 209 ─── Magazine cover with barcode and issue detail */
export const Template209: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden" }}>
    <img src={image} onError={imgErr} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.8) 100%)" }} />
    <div style={{ position: "absolute", top: SPACING.xl, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <span style={{ fontSize: 18, color: "#fff", fontWeight: 900, letterSpacing: 10 }}>REVIEW MAG</span>
      <span style={{ fontSize: 15, color: "rgba(255,255,255,0.5)", letterSpacing: 4 }}>ISSUE #47</span>
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: `0 ${SPACING.hero}px ${SPACING.hero}px` }}>
      <h1 style={{ fontSize: 80, lineHeight: 1.04, color: "#fff", fontWeight: 900, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 24, color: "rgba(255,255,255,0.6)", fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>{item}</div>
      ))}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: SPACING.lg }}>
        <div style={{ background: "#fff", padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
          <span style={{ fontSize: 24, color: "#000", fontWeight: 800 }}>{cta}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
          <div style={{ display: "flex", gap: 2 }}>{[...Array(12)].map((_, i) => <div key={i} style={{ width: i % 3 === 0 ? 3 : 2, height: 40, background: "#fff" }} />)}</div>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", letterSpacing: 3 }}>{siteName}</span>
        </div>
      </div>
    </div>
  </div>
);

/* ─── 210 ─── Centered floating glassmorphism card on gradient */
export const Template210: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(160deg, #6366f1, #8b5cf6, #a855f7)" }}>
    <div style={{ position: "absolute", top: 100, left: 80, width: 400, height: 400, borderRadius: "50%", background: "rgba(255,255,255,0.06)" }} />
    <div style={{ position: "absolute", bottom: 200, right: -50, width: 300, height: 300, borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />
    <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 840, background: "rgba(255,255,255,0.1)", backdropFilter: "blur(20px)", borderRadius: RADIUS.hero, padding: SPACING.xxl, border: "1px solid rgba(255,255,255,0.15)" }}>
      <div style={{ width: "100%", height: 420, borderRadius: RADIUS.cardLg, overflow: "hidden", marginBottom: SPACING.lg }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <span style={{ fontSize: 15, color: "rgba(255,255,255,0.6)", fontWeight: 800, letterSpacing: 6 }}>EDITOR'S CHOICE</span>
      <h1 style={{ fontSize: 52, lineHeight: 1.08, color: "#fff", fontWeight: 900, marginTop: SPACING.sm, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 2).map((item, i) => (
        <div key={i} style={{ fontSize: 24, color: "rgba(255,255,255,0.65)", fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>• {item}</div>
      ))}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: SPACING.lg }}>
        <div style={{ background: "#fff", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
          <span style={{ fontSize: 24, color: "#6366f1", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 211 ─── Horizontal alternating stripe layers */
export const Template211: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0a0a0a" }}>
    <BadgeElement text="AFFILIATE" bg="#e11d48" color="#fff" />
    {[0, 1, 2, 3].map(i => (
      <div key={i} style={{ height: 280, overflow: "hidden", display: "flex" }}>
        {i % 2 === 0 ? (
          <>
            <div style={{ width: 560, height: "100%", overflow: "hidden" }}>
              <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: `brightness(${0.7 + i * 0.08})` }} />
            </div>
            <div style={{ width: 440, background: i === 0 ? "#1a1a1a" : "#151515", display: "flex", alignItems: "center", padding: `0 ${SPACING.lg}px` }}>
              {i === 0 && <h1 style={{ fontSize: 40, color: "#fff", fontWeight: 900, lineHeight: 1.1 }}>{title}</h1>}
              {i === 2 && <div style={{ fontSize: 28, color: "#e11d48", fontWeight: 700, lineHeight: 1.3 }}>{(items || [])[0] || "Premium Quality"}</div>}
            </div>
          </>
        ) : (
          <>
            <div style={{ width: 440, background: "#111", display: "flex", alignItems: "center", padding: `0 ${SPACING.lg}px` }}>
              {i === 1 && <RatingBar label="OVERALL" percent={92} barColor="#e11d48" textColor="#666" trackColor="#222" />}
              {i === 3 && <div style={{ fontSize: 26, color: "#666", fontWeight: 600, lineHeight: 1.3 }}>{(items || [])[1] || "Great Value"}</div>}
            </div>
            <div style={{ width: 560, height: "100%", overflow: "hidden" }}>
              <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: `hue-rotate(${i * 30}deg)` }} />
            </div>
          </>
        )}
      </div>
    ))}
    <div style={{ height: 380, background: "#0a0a0a", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: SPACING.md }}>
      <span style={{ fontSize: 14, color: "#555", letterSpacing: 6 }}>{siteName}</span>
      <div style={{ background: "#e11d48", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.hero}px` }}>
        <span style={{ fontSize: 28, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
    </div>
  </div>
);

/* ─── 212 ─── Giant pull-quote with small product grid */
export const Template212: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fefce8" }}>
    <div style={{ padding: `${SPACING.max}px ${SPACING.hero}px`, height: 860, display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <span style={{ fontSize: 200, color: "rgba(202,138,4,0.1)", fontWeight: 900, lineHeight: 0.6 }}>"</span>
      <h1 style={{ fontSize: 64, lineHeight: 1.1, color: "#422006", fontWeight: 900, marginTop: -40 }}>{title}</h1>
      <div style={{ width: 80, height: 4, background: "#ca8a04", marginTop: SPACING.lg }} />
      {(items || []).slice(0, 2).map((item, i) => (
        <div key={i} style={{ fontSize: 26, color: "#a16207", fontWeight: 600, marginTop: SPACING.sm, lineHeight: 1.3 }}>{item}</div>
      ))}
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: SPACING.sm, padding: `0 ${SPACING.hero}px` }}>
      {[0, 1, 2].map(i => (
        <div key={i} style={{ height: 280, borderRadius: RADIUS.cardSm, overflow: "hidden", boxShadow: SHADOW.subtle }}>
          <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: i > 0 ? `hue-rotate(${i * 80}deg)` : "none" }} />
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: SPACING.hero, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#ca8a04", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "#a16207", letterSpacing: 5 }}>{siteName}</span>
    </div>
    <DisclaimerFooter color="rgba(0,0,0,0.15)" />
  </div>
);

/* ─── 213 ─── Cinema poster — dark with glowing critic-score SVG ring */
export const Template213: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0a0a0a" }}>
    <img src={image} onError={imgErr} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.18 }} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent, rgba(0,0,0,0.92) 65%)" }} />
    <div style={{ position: "absolute", top: 60, right: 60 }}>
      <svg width="140" height="140" viewBox="0 0 140 140">
        <circle cx="70" cy="70" r="62" fill="none" stroke="#333" strokeWidth="7" />
        <circle cx="70" cy="70" r="62" fill="none" stroke="#22c55e" strokeWidth="7" strokeDasharray={2 * Math.PI * 62} strokeDashoffset={2 * Math.PI * 62 * 0.06} transform="rotate(-90 70 70)" strokeLinecap="round" />
        <text x="70" y="78" textAnchor="middle" fill="#22c55e" fontSize="40" fontWeight="900">94</text>
      </svg>
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", padding: `0 ${SPACING.hero}px ${SPACING.hero}px` }}>
      <span style={{ fontSize: 15, color: "#22c55e", fontWeight: 800, letterSpacing: 6 }}>CRITIC'S CHOICE</span>
      <h1 style={{ fontSize: 72, lineHeight: 1.04, color: "#fff", fontWeight: 900, marginTop: SPACING.sm, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 24, color: "#71717a", fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>✓ {item}</div>
      ))}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: SPACING.lg }}>
        <div style={{ background: "#22c55e", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
          <span style={{ fontSize: 26, color: "#0a0a0a", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 14, color: "#555", letterSpacing: 5 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 214 ─── Receipt/invoice styled breakdown review */
export const Template214: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#fafaf9" }}>
    <div style={{ margin: `${SPACING.hero}px auto`, width: 820, background: "#fff", boxShadow: SHADOW.medium, padding: SPACING.xxl }}>
      <div style={{ borderBottom: "3px dashed #d6d3d1", paddingBottom: SPACING.md, marginBottom: SPACING.md }}>
        <span style={{ fontSize: 20, fontWeight: 900, letterSpacing: 6, color: "#1c1917" }}>PRODUCT REVIEW</span>
      </div>
      <div style={{ width: "100%", height: 360, overflow: "hidden", marginBottom: SPACING.md }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <h1 style={{ fontSize: 44, lineHeight: 1.1, color: "#1c1917", fontWeight: 900, marginBottom: SPACING.md }}>{title}</h1>
      <div style={{ borderTop: "1px solid #e5e5e5", borderBottom: "1px solid #e5e5e5", padding: `${SPACING.sm}px 0`, margin: `${SPACING.sm}px 0` }}>
        {(items || ["Quality", "Design", "Value"]).slice(0, 4).map((f, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: `8px 0` }}>
            <span style={{ fontSize: 22, color: "#78716c" }}>{f}</span>
            <span style={{ fontSize: 22, fontWeight: 800, color: "#1c1917" }}>{"★".repeat(5 - i % 2)}</span>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", padding: `${SPACING.sm}px 0` }}>
        <span style={{ fontSize: 26, fontWeight: 900, color: "#1c1917" }}>TOTAL SCORE</span>
        <span style={{ fontSize: 32, fontWeight: 900, color: "#16a34a" }}>9.2/10</span>
      </div>
      <div style={{ borderTop: "3px dashed #d6d3d1", marginTop: SPACING.md, paddingTop: SPACING.md }}>
        <div style={{ background: "#1c1917", padding: `${SPACING.sm}px ${SPACING.xl}px`, display: "inline-block" }}>
          <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
        </div>
      </div>
      <div style={{ marginTop: SPACING.sm }}>
        <span style={{ fontSize: 12, color: "#a8a29e", letterSpacing: 4 }}>{siteName}</span>
      </div>
    </div>
    <DisclaimerFooter color="rgba(0,0,0,0.15)" />
  </div>
);

/* ─── 215 ─── Bookshelf card — dark bg with vertical spine strip */
export const Template215: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#292524" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: 60, height: 1500, background: "linear-gradient(180deg, #78350f, #92400e, #78350f)", boxShadow: "4px 0 20px rgba(0,0,0,0.4)" }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%) rotate(-90deg)", whiteSpace: "nowrap" }}>
        <span style={{ fontSize: 13, color: "#fde68a", letterSpacing: 6 }}>REVIEW</span>
      </div>
    </div>
    <div style={{ marginLeft: 60, padding: `${SPACING.hero}px ${SPACING.xxl}px` }}>
      <div style={{ width: "100%", height: 540, borderRadius: RADIUS.cardSm, overflow: "hidden", boxShadow: SHADOW.strong, marginBottom: SPACING.lg }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <BadgeElement text="MUST READ" bg="#d97706" color="#fff" />
      <h1 style={{ fontSize: 56, lineHeight: 1.08, color: "#fef3c7", fontWeight: 900, marginTop: SPACING.xxl, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 24, color: "#a8a29e", fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>◆ {item}</div>
      ))}
      <StarRating rating={5} size={24} activeColor="#d97706" inactiveColor="#44403c" />
    </div>
    <div style={{ position: "absolute", bottom: SPACING.hero, left: 120, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#d97706", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 13, color: "#78716c", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 216 ─── App store listing style */
export const Template216: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#f8fafc" }}>
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px`, display: "flex", gap: SPACING.lg }}>
      <div style={{ width: 200, height: 200, borderRadius: 44, overflow: "hidden", boxShadow: SHADOW.medium, flexShrink: 0 }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <h1 style={{ fontSize: 44, lineHeight: 1.08, color: "#0f172a", fontWeight: 900, marginBottom: SPACING.sm }}>{title}</h1>
        <StarRating rating={5} size={22} activeColor="#f59e0b" inactiveColor="#e5e7eb" />
        <span style={{ fontSize: 16, color: "#64748b", marginTop: SPACING.xs }}>4.8 • 12.4K Reviews</span>
      </div>
    </div>
    <div style={{ padding: `0 ${SPACING.hero}px`, marginTop: SPACING.md }}>
      <div style={{ background: "#3b82f6", borderRadius: RADIUS.cardSm, padding: `${SPACING.sm}px`, textAlign: "center", marginBottom: SPACING.lg }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
    </div>
    <div style={{ padding: `0 ${SPACING.hero}px` }}>
      {(items || []).slice(0, 4).map((item, i) => (
        <div key={i} style={{ display: "flex", gap: SPACING.sm, alignItems: "center", padding: `${SPACING.sm}px 0`, borderBottom: "1px solid #f1f5f9" }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#eff6ff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ fontSize: 16, color: "#3b82f6", fontWeight: 800 }}>✓</span>
          </div>
          <span style={{ fontSize: 26, color: "#334155", fontWeight: 600, lineHeight: 1.3 }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ display: "flex", gap: SPACING.sm, padding: `${SPACING.lg}px ${SPACING.hero}px`, overflow: "hidden" }}>
      {[0, 1, 2].map(i => (
        <div key={i} style={{ width: 270, height: 400, borderRadius: RADIUS.cardLg, overflow: "hidden", flexShrink: 0, boxShadow: SHADOW.subtle }}>
          <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: i > 0 ? `hue-rotate(${i * 60}deg)` : "none" }} />
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: SPACING.hero, left: "50%", transform: "translateX(-50%)" }}>
      <span style={{ fontSize: 13, color: "#94a3b8", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 217 ─── Coupon/ticket tear-off with dashed divider */
export const Template217: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#7c3aed" }}>
    <div style={{ margin: `${SPACING.hero}px auto`, width: 860, background: "#fff", borderRadius: RADIUS.hero, overflow: "hidden", boxShadow: SHADOW.strong }}>
      <div style={{ height: 480, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ padding: `${SPACING.xl}px ${SPACING.xxl}px` }}>
        <h1 style={{ fontSize: 48, lineHeight: 1.1, color: "#1e1b4b", fontWeight: 900, marginBottom: SPACING.sm }}>{title}</h1>
        {(items || []).slice(0, 3).map((item, i) => (
          <div key={i} style={{ fontSize: 24, color: "#6d28d9", fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>★ {item}</div>
        ))}
        <StarRating rating={4} size={22} activeColor="#7c3aed" inactiveColor="#e9d5ff" />
      </div>
      <div style={{ width: "100%", borderTop: "3px dashed #d6d3d1", position: "relative" }}>
        <div style={{ position: "absolute", top: -16, left: -16, width: 32, height: 32, borderRadius: "50%", background: "#7c3aed" }} />
        <div style={{ position: "absolute", top: -16, right: -16, width: 32, height: 32, borderRadius: "50%", background: "#7c3aed" }} />
      </div>
      <div style={{ padding: `${SPACING.lg}px ${SPACING.xxl}px`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <span style={{ fontSize: 36, fontWeight: 900, color: "#7c3aed", letterSpacing: 4 }}>SAVE20</span>
          <div style={{ fontSize: 16, color: "#a78bfa", marginTop: 4 }}>Use code at checkout</div>
        </div>
        <div style={{ background: "#7c3aed", borderRadius: RADIUS.button, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
          <span style={{ fontSize: 22, color: "#fff", fontWeight: 800 }}>{cta}</span>
        </div>
      </div>
    </div>
    <div style={{ textAlign: "center", marginTop: SPACING.md }}>
      <span style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", letterSpacing: 6 }}>{siteName}</span>
    </div>
    <DisclaimerFooter color="rgba(255,255,255,0.2)" />
  </div>
);

/* ─── 218 ─── Billboard poster — massive title dominates */
export const Template218: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#000" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 460, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.35 }} />
    </div>
    <div style={{ position: "absolute", top: 460, left: 0, width: "100%", padding: `${SPACING.xxl}px ${SPACING.hero}px` }}>
      <h1 style={{ fontSize: 110, lineHeight: 0.96, color: "#fff", fontWeight: 900, textTransform: "uppercase", marginBottom: SPACING.md }}>{title}</h1>
      <div style={{ width: 120, height: 6, background: "#ef4444", marginBottom: SPACING.lg }} />
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 26, color: "#a3a3a3", fontWeight: 600, marginBottom: 6, lineHeight: 1.3 }}>{item}</div>
      ))}
      <StarRating rating={5} size={30} activeColor="#ef4444" inactiveColor="#333" />
    </div>
    <div style={{ position: "absolute", bottom: SPACING.hero, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ background: "#ef4444", padding: `${SPACING.sm}px ${SPACING.hero}px` }}>
        <span style={{ fontSize: 28, color: "#fff", fontWeight: 900 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "#555", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 219 ─── Blueprint/wireframe technical aesthetic */
export const Template219: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1e3a5f" }}>
    {[...Array(15)].map((_, i) => <div key={`h${i}`} style={{ position: "absolute", top: i * 100, left: 0, width: "100%", height: 1, background: "rgba(96,165,250,0.08)" }} />)}
    {[...Array(10)].map((_, i) => <div key={`v${i}`} style={{ position: "absolute", top: 0, left: i * 100, width: 1, height: "100%", background: "rgba(96,165,250,0.08)" }} />)}
    <div style={{ padding: `${SPACING.hero}px` }}>
      <div style={{ display: "flex", gap: SPACING.sm, alignItems: "center", marginBottom: SPACING.md }}>
        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#60a5fa" }} />
        <span style={{ fontSize: 14, color: "#60a5fa", fontWeight: 800, letterSpacing: 6 }}>TECHNICAL REVIEW</span>
      </div>
      <h1 style={{ fontSize: 58, lineHeight: 1.08, color: "#e0f2fe", fontWeight: 900, marginBottom: SPACING.lg }}>{title}</h1>
    </div>
    <div style={{ margin: `0 ${SPACING.hero}px`, height: 500, border: "2px solid rgba(96,165,250,0.2)", borderRadius: RADIUS.cardSm, overflow: "hidden", position: "relative" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.7 }} />
      <div style={{ position: "absolute", top: SPACING.sm, left: SPACING.sm, background: "rgba(30,58,95,0.85)", padding: `4px ${SPACING.sm}px`, borderRadius: 4 }}>
        <span style={{ fontSize: 12, color: "#60a5fa", letterSpacing: 2 }}>REF: #A2-007</span>
      </div>
    </div>
    <div style={{ padding: `${SPACING.lg}px ${SPACING.hero}px` }}>
      {(items || []).slice(0, 4).map((item, i) => (
        <div key={i} style={{ display: "flex", gap: SPACING.sm, alignItems: "center", marginBottom: SPACING.sm }}>
          <span style={{ fontSize: 14, color: "#60a5fa", fontWeight: 800, width: 30 }}>{String(i + 1).padStart(2, "0")}</span>
          <span style={{ fontSize: 24, color: "#bfdbfe", fontWeight: 600, lineHeight: 1.3 }}>{item}</span>
        </div>
      ))}
    </div>
    <div style={{ position: "absolute", bottom: SPACING.hero, left: SPACING.hero, right: SPACING.hero, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ border: "2px solid #60a5fa", padding: `${SPACING.sm}px ${SPACING.xxl}px` }}>
        <span style={{ fontSize: 22, color: "#60a5fa", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 12, color: "#3b82f6", letterSpacing: 5 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 220 ─── Gradient mesh with frosted glass panel */
export const Template220: React.FC<PinTemplateProps> = ({ title, image, cta, siteName, items }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(135deg, #0ea5e9, #6366f1, #d946ef)" }}>
    <div style={{ position: "absolute", top: -100, right: -100, width: 500, height: 500, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
    <div style={{ position: "absolute", bottom: -100, left: -100, width: 400, height: 400, borderRadius: "50%", background: "rgba(255,255,255,0.06)" }} />
    <div style={{ padding: `${SPACING.hero}px ${SPACING.hero}px ${SPACING.md}px` }}>
      <span style={{ fontSize: 15, color: "rgba(255,255,255,0.6)", fontWeight: 800, letterSpacing: 8 }}>REVIEW SPOTLIGHT</span>
    </div>
    <div style={{ margin: `0 ${SPACING.hero}px`, height: 480, borderRadius: RADIUS.hero, overflow: "hidden", boxShadow: SHADOW.strong }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ margin: `${SPACING.lg}px ${SPACING.hero}px 0`, background: "rgba(255,255,255,0.12)", backdropFilter: "blur(16px)", borderRadius: RADIUS.cardLg, padding: SPACING.xl, border: "1px solid rgba(255,255,255,0.15)" }}>
      <h1 style={{ fontSize: 48, lineHeight: 1.1, color: "#fff", fontWeight: 900, marginBottom: SPACING.sm }}>{title}</h1>
      {(items || []).slice(0, 3).map((item, i) => (
        <div key={i} style={{ fontSize: 24, color: "rgba(255,255,255,0.7)", fontWeight: 600, marginBottom: 4, lineHeight: 1.3 }}>→ {item}</div>
      ))}
      <StarRating rating={5} size={24} activeColor="#fbbf24" inactiveColor="rgba(255,255,255,0.15)" />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: SPACING.lg }}>
        <div style={{ background: "#fff", borderRadius: 50, padding: `${SPACING.sm}px ${SPACING.xl}px` }}>
          <span style={{ fontSize: 22, color: "#6366f1", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", letterSpacing: 5 }}>{siteName}</span>
      </div>
    </div>
    <DisclaimerFooter color="rgba(255,255,255,0.2)" />
  </div>
);
