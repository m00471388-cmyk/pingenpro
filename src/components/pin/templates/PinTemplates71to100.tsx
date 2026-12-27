import type { PinTemplateProps } from "./types";

/* ═══════════════════════════════════════════════════════════
   TEMPLATES 71-100 — 10 Distinct Poster Archetypes
   Archetype 8 (71-80): Collage / Multi-Image
   Archetype 9 (81-90): Newspaper / Editorial
   Archetype 10 (91-100): Retro / Vintage Poster
   1000×1500px, px-only. NO fontFamily (Shell injects).
   ═══════════════════════════════════════════════════════════ */

const imgErr = (e: React.SyntheticEvent<HTMLImageElement>) => {
  const t = e.currentTarget;
  t.style.background = "linear-gradient(135deg,#e0e0e0,#bdbdbd)";
  t.style.objectFit = "contain";
  t.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='1'%3E%3Crect x='3' y='3' width='18' height='18' rx='2'/%3E%3Ccircle cx='8.5' cy='8.5' r='1.5'/%3E%3Cpolyline points='21 15 16 10 5 21'/%3E%3C/svg%3E";
};

/* ═══════════ ARCHETYPE 8: COLLAGE / MULTI-IMAGE (71-80) ═══════════
   Same image shown 2-4 times in different frames/crops,
   grid or scattered arrangement, title in gaps,
   artsy editorial collage feel.
   ═══════════════════════════════════════════════════════════ */

export function Template71({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1a1a2e" }}>
      <div style={{ position: "absolute", top: 60, left: 60, width: 420, height: 560, overflow: "hidden", boxShadow: "0 10px 40px rgba(0,0,0,0.4)" }}>
        <img src={image} onError={imgErr} style={{ width: 420, height: 560, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", top: 300, right: 60, width: 400, height: 400, overflow: "hidden", boxShadow: "0 10px 40px rgba(0,0,0,0.4)" }}>
        <img src={image} onError={imgErr} style={{ width: 400, height: 400, objectFit: "cover", objectPosition: "center bottom" }} alt="" />
      </div>
      <div style={{ position: "absolute", bottom: 300, left: 100, width: 350, height: 300, overflow: "hidden", boxShadow: "0 10px 40px rgba(0,0,0,0.4)" }}>
        <img src={image} onError={imgErr} style={{ width: 350, height: 300, objectFit: "cover", objectPosition: "right" }} alt="" />
      </div>
      <div style={{ position: "absolute", bottom: 80, left: 60, right: 60 }}>
        <h1 style={{ fontSize: 70, lineHeight: 1.08, color: "#fff", fontWeight: 800, textShadow: "0 4px 20px rgba(0,0,0,0.5)" }}>{title}</h1>
        <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 30 }}>
          <span style={{ fontSize: 28, color: "#e74c3c", fontWeight: 700, borderBottom: "2px solid #e74c3c", paddingBottom: 4 }}>{cta}</span>
          <span style={{ fontSize: 18, color: "rgba(255,255,255,0.35)", letterSpacing: 6 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

export function Template72({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0d1b2a" }}>
      <div style={{ position: "absolute", top: 60, left: 60, right: 60, display: "flex", gap: 20 }}>
        <div style={{ width: 460, height: 500, overflow: "hidden", boxShadow: "0 10px 40px rgba(0,0,0,0.4)" }}>
          <img src={image} onError={imgErr} style={{ width: 460, height: 500, objectFit: "cover" }} alt="" />
        </div>
        <div style={{ width: 400, height: 500, overflow: "hidden", boxShadow: "0 10px 40px rgba(0,0,0,0.4)" }}>
          <img src={image} onError={imgErr} style={{ width: 400, height: 500, objectFit: "cover", objectPosition: "right" }} alt="" />
        </div>
      </div>
      <div style={{ position: "absolute", top: 600, left: 60, right: 60, display: "flex", gap: 20 }}>
        <div style={{ width: 300, height: 350, overflow: "hidden", boxShadow: "0 10px 40px rgba(0,0,0,0.4)" }}>
          <img src={image} onError={imgErr} style={{ width: 300, height: 350, objectFit: "cover", objectPosition: "bottom" }} alt="" />
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <h1 style={{ fontSize: 64, lineHeight: 1.1, color: "#fff", fontWeight: 800, textShadow: "0 2px 10px rgba(0,0,0,0.3)" }}>{title}</h1>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 80, left: 60, display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ fontSize: 28, padding: "14px 40px", background: "#64ffda", color: "#0d1b2a", fontWeight: 700 }}>{cta}</div>
        <span style={{ fontSize: 18, color: "rgba(255,255,255,0.35)", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  );
}

export function Template73({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#2a1a0a" }}>
      {/* Polaroid-style scattered */}
      <div style={{ position: "absolute", top: 80, left: 80, width: 380, height: 460, background: "#fff", padding: 20, transform: "rotate(-5deg)", boxShadow: "0 10px 40px rgba(0,0,0,0.3)" }}>
        <div style={{ width: 340, height: 340, overflow: "hidden" }}>
          <img src={image} onError={imgErr} style={{ width: 340, height: 340, objectFit: "cover" }} alt="" />
        </div>
      </div>
      <div style={{ position: "absolute", top: 200, right: 60, width: 360, height: 440, background: "#fff", padding: 20, transform: "rotate(3deg)", boxShadow: "0 10px 40px rgba(0,0,0,0.3)" }}>
        <div style={{ width: 320, height: 320, overflow: "hidden" }}>
          <img src={image} onError={imgErr} style={{ width: 320, height: 320, objectFit: "cover", objectPosition: "right" }} alt="" />
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 250, left: 200, width: 340, height: 420, background: "#fff", padding: 20, transform: "rotate(2deg)", boxShadow: "0 10px 40px rgba(0,0,0,0.3)" }}>
        <div style={{ width: 300, height: 300, overflow: "hidden" }}>
          <img src={image} onError={imgErr} style={{ width: 300, height: 300, objectFit: "cover", objectPosition: "bottom" }} alt="" />
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 60, left: 60, right: 60 }}>
        <h1 style={{ fontSize: 66, lineHeight: 1.1, color: "#fff", fontWeight: 800, textShadow: "0 4px 20px rgba(0,0,0,0.6)" }}>{title}</h1>
        <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 24 }}>
          <span style={{ fontSize: 26, color: "#d4a574", fontWeight: 700, borderBottom: "2px solid #d4a574", paddingBottom: 4 }}>{cta}</span>
          <span style={{ fontSize: 16, color: "rgba(255,255,255,0.3)", letterSpacing: 6 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

/* 74: F — SIDE BANNER — Navy + Amber */
export function Template74({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1e3a5f" }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: 140, height: 1500, background: "#153050", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 20, color: "#fde68a", letterSpacing: 10, fontWeight: 700, transform: "rotate(-90deg)", whiteSpace: "nowrap" }}>GALLERY</span>
      </div>
      <img src={image} onError={imgErr} style={{ position: "absolute", top: 0, left: 140, width: 860, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", bottom: 0, left: 140, width: 860, height: 500, background: "linear-gradient(to top, rgba(30,58,95,0.95), transparent)" }} />
      <div style={{ position: "absolute", bottom: 80, left: 200, right: 60 }}>
        <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#fde68a", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#fde68a", padding: "14px 56px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#1e3a5f", fontWeight: 700 }}>{cta}</span>
        </div>
        <div style={{ marginTop: 20 }}>
          <span style={{ fontSize: 16, color: "rgba(253,230,138,0.5)", letterSpacing: 8 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

/* 75: G — POLAROID — Deep Purple + Lilac */
export function Template75({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#3b0764" }}>
      <div style={{ position: "absolute", top: 120, left: 160, width: 700, height: 820, background: "#fff", padding: "30px 30px 160px", transform: "rotate(-2deg)", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
        <img src={image} onError={imgErr} style={{ width: 640, height: 580, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", bottom: 200, left: 0, width: 1000, textAlign: "center", padding: "0 100px" }}>
        <span style={{ fontSize: 20, color: "#e9d5ff", letterSpacing: 10, fontWeight: 700, display: "block", marginBottom: 16 }}>SHOWCASE</span>
        <h1 style={{ fontSize: 64, lineHeight: 1.08, color: "#e9d5ff", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#e9d5ff", padding: "14px 60px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#3b0764", fontWeight: 700 }}>{cta}</span>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 60, left: 0, width: 1000, textAlign: "center" }}>
        <span style={{ fontSize: 16, color: "rgba(233,213,255,0.5)", letterSpacing: 8 }}>{siteName}</span>
      </div>
    </div>
  );
}

export function Template76({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#2d132c" }}>
      {/* 4-panel grid */}
      <div style={{ position: "absolute", top: 60, left: 60, display: "grid", gridTemplateColumns: "420px 420px", gap: 20 }}>
        <div style={{ width: 420, height: 350, overflow: "hidden" }}><img src={image} onError={imgErr} style={{ width: 420, height: 350, objectFit: "cover" }} alt="" /></div>
        <div style={{ width: 420, height: 350, overflow: "hidden" }}><img src={image} onError={imgErr} style={{ width: 420, height: 350, objectFit: "cover", objectPosition: "right" }} alt="" /></div>
        <div style={{ width: 420, height: 350, overflow: "hidden" }}><img src={image} onError={imgErr} style={{ width: 420, height: 350, objectFit: "cover", objectPosition: "bottom" }} alt="" /></div>
        <div style={{ width: 420, height: 350, overflow: "hidden" }}><img src={image} onError={imgErr} style={{ width: 420, height: 350, objectFit: "cover", objectPosition: "left" }} alt="" /></div>
      </div>
      <div style={{ position: "absolute", bottom: 100, left: 60, right: 60 }}>
        <h1 style={{ fontSize: 72, lineHeight: 1.08, color: "#fff", fontWeight: 800, textShadow: "0 4px 20px rgba(0,0,0,0.5)" }}>{title}</h1>
        <div style={{ marginTop: 24, display: "flex", alignItems: "center", gap: 30 }}>
          <div style={{ fontSize: 28, padding: "14px 40px", background: "#f472b6", color: "#2d132c", fontWeight: 700 }}>{cta}</div>
          <span style={{ fontSize: 18, color: "rgba(255,255,255,0.3)", letterSpacing: 6 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

export function Template77({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1a1a1a" }}>
      <div style={{ position: "absolute", top: 60, left: 60, right: 60 }}>
        <span style={{ fontSize: 20, color: "#fbbf24", letterSpacing: 8, fontWeight: 700 }}>GALLERY</span>
        <h1 style={{ fontSize: 66, lineHeight: 1.1, color: "#fff", fontWeight: 800, marginTop: 12, textShadow: "0 2px 10px rgba(0,0,0,0.3)" }}>{title}</h1>
      </div>
      <div style={{ position: "absolute", top: 440, left: 60, width: 580, height: 500, overflow: "hidden", boxShadow: "0 10px 40px rgba(0,0,0,0.5)" }}>
        <img src={image} onError={imgErr} style={{ width: 580, height: 500, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", top: 500, right: 60, width: 280, height: 440, overflow: "hidden", boxShadow: "0 10px 40px rgba(0,0,0,0.5)" }}>
        <img src={image} onError={imgErr} style={{ width: 280, height: 440, objectFit: "cover", objectPosition: "right" }} alt="" />
      </div>
      <div style={{ position: "absolute", bottom: 80, left: 60, display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ fontSize: 26, padding: "12px 36px", background: "#fbbf24", color: "#1a1a1a", fontWeight: 700 }}>{cta}</div>
        <span style={{ fontSize: 18, color: "rgba(255,255,255,0.3)", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  );
}

export function Template78({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0f3460" }}>
      <div style={{ position: "absolute", top: 60, left: 60, width: 340, height: 460, overflow: "hidden", transform: "rotate(-3deg)", boxShadow: "0 10px 40px rgba(0,0,0,0.4)" }}>
        <img src={image} onError={imgErr} style={{ width: 340, height: 460, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", top: 100, right: 80, width: 440, height: 380, overflow: "hidden", transform: "rotate(2deg)", boxShadow: "0 10px 40px rgba(0,0,0,0.4)" }}>
        <img src={image} onError={imgErr} style={{ width: 440, height: 380, objectFit: "cover", objectPosition: "bottom" }} alt="" />
      </div>
      <div style={{ position: "absolute", bottom: 340, left: 120, width: 500, height: 360, overflow: "hidden", transform: "rotate(1deg)", boxShadow: "0 10px 40px rgba(0,0,0,0.4)" }}>
        <img src={image} onError={imgErr} style={{ width: 500, height: 360, objectFit: "cover", objectPosition: "right" }} alt="" />
      </div>
      <div style={{ position: "absolute", bottom: 80, left: 60, right: 60 }}>
        <h1 style={{ fontSize: 68, lineHeight: 1.08, color: "#fff", fontWeight: 800, textShadow: "0 4px 20px rgba(0,0,0,0.5)" }}>{title}</h1>
        <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 30 }}>
          <span style={{ fontSize: 26, color: "#e94560", fontWeight: 700, borderBottom: "2px solid #e94560", paddingBottom: 4 }}>{cta}</span>
          <span style={{ fontSize: 16, color: "rgba(255,255,255,0.35)", letterSpacing: 6 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

export function Template79({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#111" }}>
      <div style={{ position: "absolute", top: 60, left: 60, right: 60, height: 440, display: "flex", gap: 16 }}>
        <div style={{ width: 600, height: 440, overflow: "hidden" }}><img src={image} onError={imgErr} style={{ width: 600, height: 440, objectFit: "cover" }} alt="" /></div>
        <div style={{ width: 260, height: 440, overflow: "hidden" }}><img src={image} onError={imgErr} style={{ width: 260, height: 440, objectFit: "cover", objectPosition: "right" }} alt="" /></div>
      </div>
      <div style={{ position: "absolute", top: 540, left: 60, right: 60 }}>
        <h1 style={{ fontSize: 74, lineHeight: 1.06, color: "#fff", fontWeight: 800, textShadow: "0 2px 10px rgba(0,0,0,0.3)" }}>{title}</h1>
      </div>
      <div style={{ position: "absolute", bottom: 200, left: 60, right: 60, display: "flex", gap: 16 }}>
        <div style={{ width: 280, height: 280, overflow: "hidden" }}><img src={image} onError={imgErr} style={{ width: 280, height: 280, objectFit: "cover", objectPosition: "bottom" }} alt="" /></div>
        <div style={{ width: 580, height: 280, overflow: "hidden" }}><img src={image} onError={imgErr} style={{ width: 580, height: 280, objectFit: "cover", objectPosition: "center" }} alt="" /></div>
      </div>
      <div style={{ position: "absolute", bottom: 80, left: 60, display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ fontSize: 26, padding: "12px 36px", background: "#fff", color: "#111", fontWeight: 700 }}>{cta}</div>
        <span style={{ fontSize: 18, color: "rgba(255,255,255,0.35)", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  );
}

export function Template80({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#3a1a1a" }}>
      <div style={{ position: "absolute", top: 60, left: 60, width: 400, height: 550, overflow: "hidden", boxShadow: "0 10px 40px rgba(0,0,0,0.4)" }}>
        <img src={image} onError={imgErr} style={{ width: 400, height: 550, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", top: 300, right: 60, width: 420, height: 420, overflow: "hidden", borderRadius: 420, boxShadow: "0 10px 40px rgba(0,0,0,0.4)" }}>
        <img src={image} onError={imgErr} style={{ width: 420, height: 420, objectFit: "cover", objectPosition: "right" }} alt="" />
      </div>
      <div style={{ position: "absolute", bottom: 100, left: 60, right: 60 }}>
        <h1 style={{ fontSize: 70, lineHeight: 1.08, color: "#fff", fontWeight: 800, textShadow: "0 4px 20px rgba(0,0,0,0.5)" }}>{title}</h1>
        <div style={{ marginTop: 20, display: "flex", alignItems: "center", gap: 30 }}>
          <div style={{ fontSize: 28, padding: "14px 40px", background: "#ef4444", color: "#fff", fontWeight: 700 }}>{cta}</div>
          <span style={{ fontSize: 18, color: "rgba(255,255,255,0.3)", letterSpacing: 6 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

/* ═══════════ ARCHETYPE 9: NEWSPAPER / EDITORIAL (81-90) ═══════════
   Horizontal rules and columns, image in defined box,
   huge serif title spanning full width, "above the fold" layout,
   CTA as "Read More >>" link.
   ═══════════════════════════════════════════════════════════ */

export function Template81({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#f5f0e8" }}>
      <div style={{ position: "absolute", top: 40, left: 60, right: 60, height: 3, background: "#1a1a1a" }} />
      <div style={{ position: "absolute", top: 48, left: 60, right: 60, height: 1, background: "#1a1a1a" }} />
      <div style={{ padding: "70px 60px 0", textAlign: "center" }}>
        <span style={{ fontSize: 16, color: "#888", letterSpacing: 8 }}>{siteName}</span>
        <div style={{ width: 860, height: 1, background: "#ccc", margin: "16px 0" }} />
        <h1 style={{ fontSize: 82, lineHeight: 1.04, color: "#1a1a1a", fontWeight: 900, textShadow: "none" }}>{title}</h1>
        <div style={{ width: 860, height: 1, background: "#ccc", margin: "20px 0" }} />
      </div>
      <div style={{ margin: "10px 60px", height: 700, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
        <img src={image} onError={imgErr} style={{ width: 880, height: 700, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ padding: "20px 60px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 14, color: "#999", letterSpacing: 4 }}>FEATURE STORY</span>
        <span style={{ fontSize: 26, color: "#1a1a1a", fontWeight: 700 }}>{cta} →</span>
      </div>
      <div style={{ position: "absolute", bottom: 40, left: 60, right: 60, height: 3, background: "#1a1a1a" }} />
    </div>
  );
}

export function Template82({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1a1a1a" }}>
      <div style={{ position: "absolute", top: 40, left: 60, right: 60, height: 2, background: "rgba(255,255,255,0.3)" }} />
      <div style={{ padding: "60px 60px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 16, color: "rgba(255,255,255,0.4)", letterSpacing: 8 }}>{siteName}</span>
          <span style={{ fontSize: 14, color: "rgba(255,255,255,0.3)", letterSpacing: 4 }}>EDITORIAL</span>
        </div>
        <div style={{ height: 1, background: "rgba(255,255,255,0.15)", margin: "16px 0" }} />
        <h1 style={{ fontSize: 80, lineHeight: 1.04, color: "#fff", fontWeight: 900 }}>{title}</h1>
        <div style={{ height: 1, background: "rgba(255,255,255,0.15)", margin: "24px 0" }} />
      </div>
      <div style={{ margin: "0 60px", height: 660, overflow: "hidden" }}>
        <img src={image} onError={imgErr} style={{ width: 880, height: 660, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ padding: "24px 60px" }}>
        <div style={{ height: 1, background: "rgba(255,255,255,0.15)", marginBottom: 20 }} />
        <span style={{ fontSize: 26, color: "#e74c3c", fontWeight: 700 }}>{cta} →</span>
      </div>
      <div style={{ position: "absolute", bottom: 40, left: 60, right: 60, height: 2, background: "rgba(255,255,255,0.3)" }} />
    </div>
  );
}

export function Template83({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#f5f0e8" }}>
      <div style={{ padding: "60px 60px 0" }}>
        <div style={{ height: 4, background: "#1a1a1a", marginBottom: 4 }} />
        <div style={{ height: 1, background: "#1a1a1a", marginBottom: 20 }} />
        <span style={{ fontSize: 14, color: "#888", letterSpacing: 8 }}>{siteName}</span>
      </div>
      <div style={{ display: "flex", padding: "20px 60px", gap: 30 }}>
        <div style={{ width: 500, height: 700, overflow: "hidden" }}>
          <img src={image} onError={imgErr} style={{ width: 500, height: 700, objectFit: "cover" }} alt="" />
        </div>
        <div style={{ width: 350, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <h1 style={{ fontSize: 62, lineHeight: 1.1, color: "#1a1a1a", fontWeight: 900 }}>{title}</h1>
          <div style={{ width: 60, height: 3, background: "#1a1a1a", marginTop: 24 }} />
          <span style={{ fontSize: 24, color: "#1a1a1a", fontWeight: 700, marginTop: 24 }}>{cta} →</span>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 60, left: 60, right: 60 }}>
        <div style={{ height: 1, background: "#ccc", marginBottom: 4 }} />
        <div style={{ height: 4, background: "#1a1a1a" }} />
      </div>
    </div>
  );
}

export function Template84({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#2a2a3e" }}>
      <div style={{ padding: "50px 60px 0" }}>
        <div style={{ height: 2, background: "rgba(255,255,255,0.2)", marginBottom: 16 }} />
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", letterSpacing: 8 }}>{siteName}</span>
          <span style={{ fontSize: 14, color: "rgba(255,255,255,0.3)", letterSpacing: 4 }}>FEATURE</span>
        </div>
        <div style={{ height: 1, background: "rgba(255,255,255,0.1)", margin: "16px 0" }} />
      </div>
      <div style={{ margin: "0 60px", height: 550, overflow: "hidden" }}>
        <img src={image} onError={imgErr} style={{ width: 880, height: 550, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ padding: "24px 60px 0" }}>
        <div style={{ height: 1, background: "rgba(255,255,255,0.1)", marginBottom: 24 }} />
        <h1 style={{ fontSize: 72, lineHeight: 1.06, color: "#fff", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 30 }}>
          <span style={{ fontSize: 26, color: "#a78bfa", fontWeight: 700 }}>{cta} →</span>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 40, left: 60, right: 60, height: 2, background: "rgba(255,255,255,0.2)" }} />
    </div>
  );
}

export function Template85({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#faf7f2" }}>
      <div style={{ padding: "50px 60px 0", textAlign: "center" }}>
        <span style={{ fontSize: 40, color: "#1a1a1a", fontWeight: 900, letterSpacing: 12 }}>{siteName}</span>
        <div style={{ height: 3, background: "#1a1a1a", margin: "16px 0 4px" }} />
        <div style={{ height: 1, background: "#1a1a1a", marginBottom: 16 }} />
        <span style={{ fontSize: 14, color: "#999", letterSpacing: 6 }}>SPECIAL EDITION</span>
      </div>
      <div style={{ margin: "20px 60px", height: 600, overflow: "hidden" }}>
        <img src={image} onError={imgErr} style={{ width: 880, height: 600, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ padding: "16px 60px" }}>
        <div style={{ height: 1, background: "#ddd", marginBottom: 20 }} />
        <h1 style={{ fontSize: 68, lineHeight: 1.08, color: "#1a1a1a", fontWeight: 900 }}>{title}</h1>
        <div style={{ height: 1, background: "#ddd", margin: "20px 0" }} />
        <span style={{ fontSize: 24, color: "#1a1a1a", fontWeight: 700 }}>{cta} →</span>
      </div>
      <div style={{ position: "absolute", bottom: 40, left: 60, right: 60 }}>
        <div style={{ height: 1, background: "#ccc", marginBottom: 4 }} />
        <div style={{ height: 3, background: "#1a1a1a" }} />
      </div>
    </div>
  );
}

export function Template86({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1a1a1a" }}>
      <div style={{ padding: "50px 60px 0" }}>
        <div style={{ height: 3, background: "#fff", marginBottom: 3 }} />
        <div style={{ height: 1, background: "#fff", marginBottom: 16 }} />
        <span style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", letterSpacing: 8 }}>{siteName}</span>
        <div style={{ height: 1, background: "rgba(255,255,255,0.15)", margin: "16px 0" }} />
        <h1 style={{ fontSize: 76, lineHeight: 1.06, color: "#fff", fontWeight: 900 }}>{title}</h1>
      </div>
      <div style={{ margin: "24px 60px", height: 600, overflow: "hidden" }}>
        <img src={image} onError={imgErr} style={{ width: 880, height: 600, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ padding: "16px 60px" }}>
        <div style={{ height: 1, background: "rgba(255,255,255,0.15)", marginBottom: 16 }} />
        <span style={{ fontSize: 24, color: "#fbbf24", fontWeight: 700 }}>{cta} →</span>
      </div>
      <div style={{ position: "absolute", bottom: 40, left: 60, right: 60 }}>
        <div style={{ height: 1, background: "#fff", marginBottom: 3 }} />
        <div style={{ height: 3, background: "#fff" }} />
      </div>
    </div>
  );
}

export function Template87({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#f0ebe3" }}>
      <div style={{ padding: "50px 60px 0" }}>
        <div style={{ height: 2, background: "#3a3a3a", marginBottom: 16 }} />
        <h1 style={{ fontSize: 74, lineHeight: 1.06, color: "#1a1a1a", fontWeight: 900 }}>{title}</h1>
        <div style={{ height: 1, background: "#ccc", margin: "20px 0" }} />
      </div>
      <div style={{ display: "flex", padding: "0 60px", gap: 24 }}>
        <div style={{ width: 540, height: 680, overflow: "hidden" }}>
          <img src={image} onError={imgErr} style={{ width: 540, height: 680, objectFit: "cover" }} alt="" />
        </div>
        <div style={{ width: 300, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
          <span style={{ fontSize: 14, color: "#999", letterSpacing: 4, display: "block", marginBottom: 16 }}>EXCLUSIVE REPORT</span>
          <div style={{ height: 1, background: "#ccc", marginBottom: 16 }} />
          <span style={{ fontSize: 24, color: "#c0392b", fontWeight: 700 }}>{cta} →</span>
          <div style={{ height: 1, background: "#ccc", margin: "16px 0" }} />
          <span style={{ fontSize: 14, color: "#aaa", letterSpacing: 6 }}>{siteName}</span>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 40, left: 60, right: 60, height: 2, background: "#3a3a3a" }} />
    </div>
  );
}

export function Template88({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0a192f" }}>
      <div style={{ padding: "50px 60px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", letterSpacing: 8 }}>{siteName}</span>
          <span style={{ fontSize: 14, color: "rgba(255,255,255,0.3)", letterSpacing: 4 }}>JOURNAL</span>
        </div>
        <div style={{ height: 2, background: "rgba(255,255,255,0.3)", margin: "16px 0 4px" }} />
        <div style={{ height: 1, background: "rgba(255,255,255,0.15)" }} />
      </div>
      <div style={{ margin: "20px 60px", height: 580, overflow: "hidden" }}>
        <img src={image} onError={imgErr} style={{ width: 880, height: 580, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ padding: "20px 60px" }}>
        <div style={{ height: 1, background: "rgba(255,255,255,0.15)", marginBottom: 20 }} />
        <h1 style={{ fontSize: 70, lineHeight: 1.08, color: "#fff", fontWeight: 900 }}>{title}</h1>
        <div style={{ height: 1, background: "rgba(255,255,255,0.1)", margin: "24px 0" }} />
        <span style={{ fontSize: 24, color: "#64ffda", fontWeight: 700 }}>{cta} →</span>
      </div>
      <div style={{ position: "absolute", bottom: 40, left: 60, right: 60 }}>
        <div style={{ height: 1, background: "rgba(255,255,255,0.15)", marginBottom: 4 }} />
        <div style={{ height: 2, background: "rgba(255,255,255,0.3)" }} />
      </div>
    </div>
  );
}

export function Template89({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#faf5ef" }}>
      <div style={{ padding: "40px 60px 0", textAlign: "center" }}>
        <div style={{ height: 4, background: "#2c1810" }} />
        <span style={{ fontSize: 12, color: "#999", letterSpacing: 10, display: "block", marginTop: 12 }}>EST. 2024</span>
        <span style={{ fontSize: 32, color: "#2c1810", fontWeight: 900, letterSpacing: 10, display: "block", marginTop: 8 }}>{siteName}</span>
        <div style={{ height: 1, background: "#ddd", margin: "16px 0" }} />
      </div>
      <div style={{ padding: "0 60px" }}>
        <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#2c1810", fontWeight: 900, textAlign: "center" }}>{title}</h1>
      </div>
      <div style={{ margin: "20px 100px", height: 600, overflow: "hidden", border: "1px solid #ddd" }}>
        <img src={image} onError={imgErr} style={{ width: 800, height: 600, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ padding: "16px 60px", textAlign: "center" }}>
        <div style={{ height: 1, background: "#ddd", marginBottom: 16 }} />
        <span style={{ fontSize: 22, color: "#2c1810", fontWeight: 700 }}>{cta} →</span>
      </div>
      <div style={{ position: "absolute", bottom: 40, left: 60, right: 60, height: 4, background: "#2c1810" }} />
    </div>
  );
}

export function Template90({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#2a2a2a" }}>
      <div style={{ padding: "50px 60px 0" }}>
        <div style={{ height: 2, background: "rgba(255,255,255,0.4)", marginBottom: 16 }} />
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", letterSpacing: 8 }}>{siteName}</span>
          <span style={{ fontSize: 14, color: "rgba(255,255,255,0.3)", letterSpacing: 4 }}>DISPATCH</span>
        </div>
        <div style={{ height: 1, background: "rgba(255,255,255,0.15)", margin: "16px 0" }} />
        <h1 style={{ fontSize: 74, lineHeight: 1.06, color: "#fff", fontWeight: 900 }}>{title}</h1>
      </div>
      <div style={{ margin: "20px 60px", height: 620, overflow: "hidden" }}>
        <img src={image} onError={imgErr} style={{ width: 880, height: 620, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ padding: "16px 60px" }}>
        <div style={{ height: 1, background: "rgba(255,255,255,0.15)", marginBottom: 16 }} />
        <span style={{ fontSize: 24, color: "#ef4444", fontWeight: 700 }}>{cta} →</span>
      </div>
      <div style={{ position: "absolute", bottom: 40, left: 60, right: 60, height: 2, background: "rgba(255,255,255,0.4)" }} />
    </div>
  );
}

/* ═══════════ ARCHETYPE 10: RETRO / VINTAGE POSTER (91-100) ═══════════
   Starburst/radial background, image in stamp/badge shape,
   retro color palette (mustard, rust, teal, cream),
   rotated title, vintage banner ribbon for CTA.
   ═══════════════════════════════════════════════════════════ */

export function Template91({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#d4a574" }}>
      {/* Radial starburst */}
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(0,0,0,0.04) 0px, rgba(0,0,0,0.04) 2px, transparent 2px, transparent 20px)" }} />
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 20, color: "#5c3a1e", letterSpacing: 10, fontWeight: 700 }}>CLASSIC</span>
        <div style={{ width: 600, height: 600, borderRadius: 40, overflow: "hidden", border: "10px solid #5c3a1e", marginTop: 20, boxShadow: "0 10px 40px rgba(0,0,0,0.2)" }}>
          <img src={image} onError={imgErr} style={{ width: 600, height: 600, objectFit: "cover" }} alt="" />
        </div>
        <h1 style={{ fontSize: 68, lineHeight: 1.08, color: "#5c3a1e", fontWeight: 900, textAlign: "center", padding: "0 80px", marginTop: 30 }}>{title}</h1>
        <div style={{ marginTop: 24, background: "#5c3a1e", padding: "14px 60px", transform: "rotate(-2deg)" }}>
          <span style={{ fontSize: 28, color: "#d4a574", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 16, color: "#5c3a1e", letterSpacing: 8, marginTop: 20 }}>{siteName}</span>
      </div>
    </div>
  );
}

export function Template92({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#2d6a4f" }}>
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 2px, transparent 2px, transparent 20px)" }} />
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <h1 style={{ fontSize: 72, lineHeight: 1.08, color: "#f0e6d2", fontWeight: 900, textAlign: "center", padding: "0 80px", transform: "rotate(-1deg)" }}>{title}</h1>
        <div style={{ width: 550, height: 550, borderRadius: 550, overflow: "hidden", border: "8px solid #f0e6d2", marginTop: 30, boxShadow: "0 10px 40px rgba(0,0,0,0.3)" }}>
          <img src={image} onError={imgErr} style={{ width: 550, height: 550, objectFit: "cover" }} alt="" />
        </div>
        <div style={{ marginTop: 30, background: "#f0e6d2", padding: "14px 60px", transform: "rotate(1deg)" }}>
          <span style={{ fontSize: 28, color: "#2d6a4f", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 16, color: "rgba(240,230,210,0.6)", letterSpacing: 8, marginTop: 16 }}>{siteName}</span>
      </div>
    </div>
  );
}

export function Template93({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#c0392b" }}>
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(0,0,0,0.05) 0px, rgba(0,0,0,0.05) 2px, transparent 2px, transparent 18px)" }} />
      <div style={{ position: "absolute", inset: 60, border: "6px solid #f0e6d2", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 18, color: "#f0e6d2", letterSpacing: 10, fontWeight: 700 }}>VINTAGE</span>
        <div style={{ width: 500, height: 500, borderRadius: 30, overflow: "hidden", border: "6px solid #f0e6d2", marginTop: 20, boxShadow: "0 10px 40px rgba(0,0,0,0.3)" }}>
          <img src={image} onError={imgErr} style={{ width: 500, height: 500, objectFit: "cover" }} alt="" />
        </div>
        <h1 style={{ fontSize: 64, lineHeight: 1.1, color: "#f0e6d2", fontWeight: 900, textAlign: "center", padding: "0 40px", marginTop: 24 }}>{title}</h1>
        <div style={{ marginTop: 20, background: "#f0e6d2", padding: "12px 50px" }}>
          <span style={{ fontSize: 26, color: "#c0392b", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 14, color: "rgba(240,230,210,0.5)", letterSpacing: 8, marginTop: 16 }}>{siteName}</span>
      </div>
    </div>
  );
}

export function Template94({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0e7490" }}>
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 2px, transparent 2px, transparent 22px)" }} />
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 20, color: "#fde68a", letterSpacing: 10, fontWeight: 700 }}>RETRO</span>
        <h1 style={{ fontSize: 70, lineHeight: 1.08, color: "#fde68a", fontWeight: 900, textAlign: "center", padding: "0 80px", marginTop: 16, transform: "rotate(-2deg)" }}>{title}</h1>
        <div style={{ width: 600, height: 550, borderRadius: 20, overflow: "hidden", border: "8px solid #fde68a", marginTop: 24, boxShadow: "0 10px 40px rgba(0,0,0,0.3)" }}>
          <img src={image} onError={imgErr} style={{ width: 600, height: 550, objectFit: "cover" }} alt="" />
        </div>
        <div style={{ marginTop: 24, background: "#fde68a", padding: "14px 56px", transform: "rotate(1deg)" }}>
          <span style={{ fontSize: 28, color: "#0e7490", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 16, color: "rgba(253,232,138,0.5)", letterSpacing: 8, marginTop: 16 }}>{siteName}</span>
      </div>
    </div>
  );
}

export function Template95({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#92400e" }}>
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(0,0,0,0.04) 0px, rgba(0,0,0,0.04) 2px, transparent 2px, transparent 16px)" }} />
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 640, height: 640, borderRadius: 640, overflow: "hidden", border: "10px solid #fef3c7", boxShadow: "0 0 0 6px #92400e, 0 0 0 12px rgba(254,243,199,0.3), 0 10px 40px rgba(0,0,0,0.3)" }}>
          <img src={image} onError={imgErr} style={{ width: 640, height: 640, objectFit: "cover" }} alt="" />
        </div>
        <h1 style={{ fontSize: 66, lineHeight: 1.1, color: "#fef3c7", fontWeight: 900, textAlign: "center", padding: "0 80px", marginTop: 30 }}>{title}</h1>
        <div style={{ marginTop: 20, background: "#fef3c7", padding: "14px 56px", transform: "rotate(-1deg)" }}>
          <span style={{ fontSize: 26, color: "#92400e", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 16, color: "rgba(254,243,199,0.5)", letterSpacing: 8, marginTop: 16 }}>{siteName}</span>
      </div>
    </div>
  );
}

export function Template96({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1e3a5f" }}>
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 2px, transparent 2px, transparent 20px)" }} />
      <div style={{ position: "absolute", inset: 50, border: "4px solid rgba(255,255,255,0.2)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 18, color: "#fbbf24", letterSpacing: 10, fontWeight: 700 }}>PREMIUM</span>
        <h1 style={{ fontSize: 68, lineHeight: 1.08, color: "#fff", fontWeight: 900, textAlign: "center", padding: "0 60px", marginTop: 16 }}>{title}</h1>
        <div style={{ width: 520, height: 520, borderRadius: 30, overflow: "hidden", border: "6px solid rgba(255,255,255,0.3)", marginTop: 24, boxShadow: "0 10px 40px rgba(0,0,0,0.3)" }}>
          <img src={image} onError={imgErr} style={{ width: 520, height: 520, objectFit: "cover" }} alt="" />
        </div>
        <div style={{ marginTop: 24, background: "#fbbf24", padding: "14px 56px", transform: "rotate(-1deg)" }}>
          <span style={{ fontSize: 26, color: "#1e3a5f", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 14, color: "rgba(255,255,255,0.35)", letterSpacing: 8, marginTop: 16 }}>{siteName}</span>
      </div>
    </div>
  );
}

export function Template97({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#7c3aed" }}>
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 2px, transparent 2px, transparent 18px)" }} />
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <h1 style={{ fontSize: 72, lineHeight: 1.08, color: "#fde68a", fontWeight: 900, textAlign: "center", padding: "0 80px", transform: "rotate(1deg)" }}>{title}</h1>
        <div style={{ width: 580, height: 560, borderRadius: 20, overflow: "hidden", border: "8px solid #fde68a", marginTop: 24, boxShadow: "0 10px 40px rgba(0,0,0,0.3)", transform: "rotate(-1deg)" }}>
          <img src={image} onError={imgErr} style={{ width: 580, height: 560, objectFit: "cover" }} alt="" />
        </div>
        <div style={{ marginTop: 24, background: "#fde68a", padding: "14px 56px", transform: "rotate(2deg)" }}>
          <span style={{ fontSize: 28, color: "#7c3aed", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 14, color: "rgba(253,232,138,0.5)", letterSpacing: 8, marginTop: 16 }}>{siteName}</span>
      </div>
    </div>
  );
}

export function Template98({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#dc2626" }}>
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(0,0,0,0.05) 0px, rgba(0,0,0,0.05) 2px, transparent 2px, transparent 20px)" }} />
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 20, color: "#fff", letterSpacing: 10, fontWeight: 700 }}>SPOTLIGHT</span>
        <div style={{ width: 560, height: 560, borderRadius: 560, overflow: "hidden", border: "10px solid #fff", marginTop: 20, boxShadow: "0 0 0 6px #dc2626, 0 0 0 10px rgba(255,255,255,0.3)" }}>
          <img src={image} onError={imgErr} style={{ width: 560, height: 560, objectFit: "cover" }} alt="" />
        </div>
        <h1 style={{ fontSize: 66, lineHeight: 1.1, color: "#fff", fontWeight: 900, textAlign: "center", padding: "0 80px", marginTop: 24 }}>{title}</h1>
        <div style={{ marginTop: 20, background: "#fff", padding: "14px 56px", transform: "rotate(-1deg)" }}>
          <span style={{ fontSize: 26, color: "#dc2626", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", letterSpacing: 8, marginTop: 16 }}>{siteName}</span>
      </div>
    </div>
  );
}

export function Template99({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1a1a1a" }}>
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(251,191,36,0.06) 0px, rgba(251,191,36,0.06) 2px, transparent 2px, transparent 20px)" }} />
      <div style={{ position: "absolute", inset: 40, border: "3px solid #fbbf24", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 18, color: "#fbbf24", letterSpacing: 10, fontWeight: 700 }}>GOLDEN ERA</span>
        <div style={{ width: 540, height: 540, borderRadius: 30, overflow: "hidden", border: "6px solid #fbbf24", marginTop: 20, boxShadow: "0 10px 40px rgba(0,0,0,0.4)" }}>
          <img src={image} onError={imgErr} style={{ width: 540, height: 540, objectFit: "cover" }} alt="" />
        </div>
        <h1 style={{ fontSize: 64, lineHeight: 1.1, color: "#fbbf24", fontWeight: 900, textAlign: "center", padding: "0 60px", marginTop: 24, transform: "rotate(-1deg)" }}>{title}</h1>
        <div style={{ marginTop: 20, background: "#fbbf24", padding: "12px 50px" }}>
          <span style={{ fontSize: 26, color: "#1a1a1a", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 14, color: "rgba(251,191,36,0.4)", letterSpacing: 8, marginTop: 16 }}>{siteName}</span>
      </div>
    </div>
  );
}

export function Template100({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#065f46" }}>
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 2px, transparent 2px, transparent 18px)" }} />
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 20, color: "#fef3c7", letterSpacing: 12, fontWeight: 700 }}>COLLECTION</span>
        <h1 style={{ fontSize: 68, lineHeight: 1.08, color: "#fef3c7", fontWeight: 900, textAlign: "center", padding: "0 80px", marginTop: 16, transform: "rotate(1deg)" }}>{title}</h1>
        <div style={{ width: 600, height: 560, borderRadius: 30, overflow: "hidden", border: "8px solid #fef3c7", marginTop: 24, boxShadow: "0 0 0 4px #065f46, 0 0 0 8px rgba(254,243,199,0.2), 0 10px 40px rgba(0,0,0,0.3)" }}>
          <img src={image} onError={imgErr} style={{ width: 600, height: 560, objectFit: "cover" }} alt="" />
        </div>
        <div style={{ marginTop: 24, background: "#fef3c7", padding: "14px 60px", transform: "rotate(-2deg)" }}>
          <span style={{ fontSize: 28, color: "#065f46", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 16, color: "rgba(254,243,199,0.4)", letterSpacing: 8, marginTop: 16 }}>{siteName}</span>
      </div>
    </div>
  );
}
