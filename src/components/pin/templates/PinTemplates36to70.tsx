import type { PinTemplateProps } from "./types";

/* ═══════════════════════════════════════════════════════════
   TEMPLATES 36-70 — 35 Structurally Unique Templates
   Cycles through 10 archetypes: A-J (3.5 cycles)
   1000×1500px, px-only. NO fontFamily (Shell injects).
   ═══════════════════════════════════════════════════════════ */

const imgErr = (e: React.SyntheticEvent<HTMLImageElement>) => {
  const t = e.currentTarget;
  t.style.background = "linear-gradient(135deg,#e0e0e0,#bdbdbd)";
  t.style.objectFit = "contain";
  t.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='1'%3E%3Crect x='3' y='3' width='18' height='18' rx='2'/%3E%3Ccircle cx='8.5' cy='8.5' r='1.5'/%3E%3Cpolyline points='21 15 16 10 5 21'/%3E%3C/svg%3E";
};

/* 36: A — HORIZONTAL SPLIT — Slate + Silver */
export function Template36({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#2c3e50" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", top: 0, left: 0, width: 1000, height: 825, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", top: 825, left: 0, width: 1000, height: 675, background: "#2c3e50", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "0 80px" }}>
        <span style={{ fontSize: 20, color: "#ecf0f1", letterSpacing: 10, fontWeight: 700, marginBottom: 24 }}>FEATURED</span>
        <h1 style={{ fontSize: 70, lineHeight: 1.08, color: "#ecf0f1", fontWeight: 900, textAlign: "center" }}>{title}</h1>
        <div style={{ marginTop: 36, background: "#ecf0f1", padding: "16px 64px" }}>
          <span style={{ fontSize: 30, color: "#2c3e50", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 18, color: "rgba(236,240,241,0.5)", letterSpacing: 8, marginTop: 24 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 37: B — VERTICAL SPLIT — Midnight + Cyan */
export function Template37({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0d1b2a" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", top: 0, right: 0, width: 520, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", top: 0, left: 0, width: 480, height: 1500, background: "#0d1b2a", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 50px" }}>
        <span style={{ fontSize: 20, color: "#64ffda", letterSpacing: 10, fontWeight: 700, marginBottom: 30 }}>DISCOVER</span>
        <h1 style={{ fontSize: 62, lineHeight: 1.08, color: "#64ffda", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 40, background: "#64ffda", padding: "16px 48px", alignSelf: "flex-start" }}>
          <span style={{ fontSize: 28, color: "#0d1b2a", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 16, color: "rgba(100,255,218,0.5)", letterSpacing: 8, marginTop: 30 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 38: C — FLOATING CARD — Brown + Sand */
export function Template38({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#5d4037" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", width: 1000, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.35)" }} />
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 760, background: "rgba(93,64,55,0.92)", padding: "70px 60px", textAlign: "center" }}>
        <span style={{ fontSize: 20, color: "#d7ccc8", letterSpacing: 10, fontWeight: 700 }}>ARTISAN</span>
        <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#d7ccc8", fontWeight: 900, marginTop: 24 }}>{title}</h1>
        <div style={{ marginTop: 36, background: "#d7ccc8", padding: "16px 64px", display: "inline-block" }}>
          <span style={{ fontSize: 30, color: "#5d4037", fontWeight: 700 }}>{cta}</span>
        </div>
        <div style={{ marginTop: 20 }}>
          <span style={{ fontSize: 16, color: "rgba(215,204,200,0.5)", letterSpacing: 8 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

/* 39: D — FRAME IN FRAME — Deep Green + Mint */
export function Template39({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1a3a2a" }}>
      <div style={{ position: "absolute", top: 80, left: 100, right: 100, bottom: 520, border: "12px solid #4ade80", padding: 16 }}>
        <img src={image} onError={imgErr} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 500, background: "#1a3a2a", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 80px" }}>
        <span style={{ fontSize: 20, color: "#4ade80", letterSpacing: 10, fontWeight: 700, marginBottom: 20 }}>LIFESTYLE</span>
        <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#4ade80", fontWeight: 900, textAlign: "center" }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#4ade80", padding: "14px 60px" }}>
          <span style={{ fontSize: 28, color: "#1a3a2a", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 16, color: "rgba(74,222,128,0.5)", letterSpacing: 8, marginTop: 20 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 40: E — STACKED BLOCKS — Magenta + Pink */
export function Template40({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#4c1130" }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: 1000, height: 120, background: "#6b1a45", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 22, color: "#ff9ff3", letterSpacing: 12, fontWeight: 700 }}>BEAUTY</span>
      </div>
      <div style={{ position: "absolute", top: 120, left: 0, width: 1000, height: 700 }}>
        <img src={image} onError={imgErr} style={{ width: 1000, height: 700, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", top: 820, left: 0, width: 1000, height: 680, background: "#4c1130", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 80px" }}>
        <h1 style={{ fontSize: 68, lineHeight: 1.08, color: "#ff9ff3", fontWeight: 900, textAlign: "center" }}>{title}</h1>
        <div style={{ marginTop: 36, background: "#ff9ff3", padding: "16px 64px" }}>
          <span style={{ fontSize: 30, color: "#4c1130", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 16, color: "rgba(255,159,243,0.5)", letterSpacing: 8, marginTop: 24 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 41: F — SIDE BANNER — Dark + Gold */
export function Template41({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1a1a1a" }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: 140, height: 1500, background: "#222", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 20, color: "#ffd166", letterSpacing: 10, fontWeight: 700, transform: "rotate(-90deg)", whiteSpace: "nowrap" }}>TRENDING</span>
      </div>
      <img src={image} onError={imgErr} style={{ position: "absolute", top: 0, left: 140, width: 860, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", bottom: 0, left: 140, width: 860, height: 500, background: "linear-gradient(to top, rgba(26,26,26,0.95), transparent)" }} />
      <div style={{ position: "absolute", bottom: 80, left: 200, right: 60 }}>
        <h1 style={{ fontSize: 68, lineHeight: 1.08, color: "#ffd166", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#ffd166", padding: "14px 56px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#1a1a1a", fontWeight: 700 }}>{cta}</span>
        </div>
        <div style={{ marginTop: 20 }}>
          <span style={{ fontSize: 16, color: "rgba(255,209,102,0.5)", letterSpacing: 8 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

/* 42: G — POLAROID STACK — Navy + Red */
export function Template42({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0f3460" }}>
      <div style={{ position: "absolute", top: 120, left: 170, width: 680, height: 800, background: "#fff", padding: "30px 30px 140px", transform: "rotate(-2deg)", boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}>
        <img src={image} onError={imgErr} style={{ width: 620, height: 580, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", bottom: 200, left: 0, width: 1000, textAlign: "center", padding: "0 100px" }}>
        <span style={{ fontSize: 20, color: "#e94560", letterSpacing: 10, fontWeight: 700, display: "block", marginBottom: 16 }}>CURATED</span>
        <h1 style={{ fontSize: 64, lineHeight: 1.08, color: "#e94560", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#e94560", padding: "14px 60px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#fff", fontWeight: 700 }}>{cta}</span>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 60, left: 0, width: 1000, textAlign: "center" }}>
        <span style={{ fontSize: 16, color: "rgba(233,69,96,0.5)", letterSpacing: 8 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 43: H — WINDOW CUTOUT (arch) — Deep Purple + Lavender */
export function Template43({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1a0a2e" }}>
      <div style={{ position: "absolute", top: 180, left: 200, width: 600, height: 650, borderRadius: "300px 300px 20px 20px", overflow: "hidden" }}>
        <img src={image} onError={imgErr} style={{ width: 600, height: 650, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", top: 165, left: 185, width: 630, height: 680, borderRadius: "315px 315px 25px 25px", border: "4px solid rgba(167,139,250,0.3)" }} />
      <div style={{ position: "absolute", top: 60, left: 0, width: 1000, textAlign: "center" }}>
        <span style={{ fontSize: 22, color: "#a78bfa", letterSpacing: 12, fontWeight: 700 }}>CREATIVE</span>
      </div>
      <div style={{ position: "absolute", bottom: 160, left: 0, width: 1000, textAlign: "center", padding: "0 80px" }}>
        <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#a78bfa", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#a78bfa", padding: "14px 60px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#1a0a2e", fontWeight: 700 }}>{cta}</span>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 60, left: 0, width: 1000, textAlign: "center" }}>
        <span style={{ fontSize: 16, color: "rgba(167,139,250,0.5)", letterSpacing: 8 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 44: I — ASYMMETRIC OFFSET — Steel Blue + Sky */
export function Template44({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1a2a3a" }}>
      <div style={{ position: "absolute", top: 80, left: 60, width: 640, height: 800, overflow: "hidden" }}>
        <img src={image} onError={imgErr} style={{ width: 640, height: 800, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", top: 560, right: 60, width: 420, background: "rgba(26,42,58,0.92)", padding: "50px 40px" }}>
        <span style={{ fontSize: 20, color: "#38bdf8", letterSpacing: 10, fontWeight: 700 }}>EXPLORE</span>
        <h1 style={{ fontSize: 60, lineHeight: 1.08, color: "#38bdf8", fontWeight: 900, marginTop: 20 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#38bdf8", padding: "14px 50px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#1a2a3a", fontWeight: 700 }}>{cta}</span>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 60, left: 60 }}>
        <span style={{ fontSize: 16, color: "rgba(56,189,248,0.5)", letterSpacing: 8 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 45: J — GRADIENT WASH — Dark Red + Peach */
export function Template45({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#3a1a1a" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", width: 1000, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(58,26,26,0.95) 0%, rgba(58,26,26,0.5) 45%, transparent 100%)" }} />
      <div style={{ position: "absolute", bottom: 100, left: 80, right: 80 }}>
        <span style={{ fontSize: 20, color: "#ef4444", letterSpacing: 10, fontWeight: 700 }}>HOT PICKS</span>
        <h1 style={{ fontSize: 70, lineHeight: 1.08, color: "#fca5a5", fontWeight: 900, marginTop: 20 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#ef4444", padding: "14px 60px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#fff", fontWeight: 700 }}>{cta}</span>
        </div>
        <div style={{ marginTop: 20 }}>
          <span style={{ fontSize: 16, color: "rgba(252,165,165,0.5)", letterSpacing: 8 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

/* 46: A — HORIZONTAL SPLIT — Olive + Amber */
export function Template46({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1c2826" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", top: 0, left: 0, width: 1000, height: 800, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", top: 800, left: 0, width: 1000, height: 700, background: "#1c2826", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "0 80px" }}>
        <span style={{ fontSize: 20, color: "#f97316", letterSpacing: 10, fontWeight: 700, marginBottom: 24 }}>TRENDING</span>
        <h1 style={{ fontSize: 68, lineHeight: 1.08, color: "#f97316", fontWeight: 900, textAlign: "center" }}>{title}</h1>
        <div style={{ marginTop: 36, background: "#f97316", padding: "16px 64px" }}>
          <span style={{ fontSize: 30, color: "#1c2826", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 18, color: "rgba(249,115,22,0.5)", letterSpacing: 8, marginTop: 24 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 47: B — VERTICAL SPLIT — Indigo + Lilac */
export function Template47({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#27187e" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", top: 0, left: 0, width: 520, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", top: 0, right: 0, width: 480, height: 1500, background: "#27187e", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 50px" }}>
        <span style={{ fontSize: 20, color: "#aeb8fe", letterSpacing: 10, fontWeight: 700, marginBottom: 30 }}>GUIDE</span>
        <h1 style={{ fontSize: 62, lineHeight: 1.08, color: "#aeb8fe", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 40, background: "#aeb8fe", padding: "16px 48px", alignSelf: "flex-start" }}>
          <span style={{ fontSize: 28, color: "#27187e", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 16, color: "rgba(174,184,254,0.5)", letterSpacing: 8, marginTop: 30 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 48: C — FLOATING CARD — Saddle Brown + Tan */
export function Template48({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#2a1a0a" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", width: 1000, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.3)" }} />
      <div style={{ position: "absolute", bottom: 140, left: 80, right: 80, background: "rgba(42,26,10,0.9)", padding: "50px 50px", textAlign: "center" }}>
        <span style={{ fontSize: 20, color: "#d4a574", letterSpacing: 10, fontWeight: 700 }}>HANDPICKED</span>
        <h1 style={{ fontSize: 64, lineHeight: 1.08, color: "#d4a574", fontWeight: 900, marginTop: 20 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#d4a574", padding: "14px 56px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#2a1a0a", fontWeight: 700 }}>{cta}</span>
        </div>
        <div style={{ marginTop: 18 }}>
          <span style={{ fontSize: 16, color: "rgba(212,165,116,0.5)", letterSpacing: 8 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

/* 49: D — FRAME IN FRAME — Teal Green + Mint */
export function Template49({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#064e3b" }}>
      <div style={{ position: "absolute", top: 100, left: 120, right: 120, bottom: 540, border: "14px solid #6ee7b7", padding: 18 }}>
        <img src={image} onError={imgErr} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 520, background: "#064e3b", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 80px" }}>
        <span style={{ fontSize: 20, color: "#6ee7b7", letterSpacing: 10, fontWeight: 700, marginBottom: 20 }}>FRESH</span>
        <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#6ee7b7", fontWeight: 900, textAlign: "center" }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#6ee7b7", padding: "14px 60px" }}>
          <span style={{ fontSize: 28, color: "#064e3b", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 16, color: "rgba(110,231,183,0.5)", letterSpacing: 8, marginTop: 20 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 50: E — STACKED BLOCKS — Indigo + Purple */
export function Template50({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#312e81" }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: 1000, height: 110, background: "#3730a3", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 22, color: "#c4b5fd", letterSpacing: 12, fontWeight: 700 }}>SPOTLIGHT</span>
      </div>
      <div style={{ position: "absolute", top: 110, left: 0, width: 1000, height: 720 }}>
        <img src={image} onError={imgErr} style={{ width: 1000, height: 720, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", top: 830, left: 0, width: 1000, height: 670, background: "#312e81", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 80px" }}>
        <h1 style={{ fontSize: 68, lineHeight: 1.08, color: "#c4b5fd", fontWeight: 900, textAlign: "center" }}>{title}</h1>
        <div style={{ marginTop: 36, background: "#c4b5fd", padding: "16px 64px" }}>
          <span style={{ fontSize: 30, color: "#312e81", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 16, color: "rgba(196,181,253,0.5)", letterSpacing: 8, marginTop: 24 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 51: F — SIDE BANNER — Dark + Gold */
export function Template51({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1a1a1a" }}>
      <div style={{ position: "absolute", top: 0, right: 0, width: 140, height: 1500, background: "#262626", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 18, color: "#fbbf24", letterSpacing: 10, fontWeight: 700, transform: "rotate(90deg)", whiteSpace: "nowrap" }}>BEST OF</span>
      </div>
      <img src={image} onError={imgErr} style={{ position: "absolute", top: 0, left: 0, width: 860, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", bottom: 0, left: 0, width: 860, height: 500, background: "linear-gradient(to top, rgba(26,26,26,0.95), transparent)" }} />
      <div style={{ position: "absolute", bottom: 80, left: 60, right: 200 }}>
        <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#fbbf24", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#fbbf24", padding: "14px 56px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#1a1a1a", fontWeight: 700 }}>{cta}</span>
        </div>
        <div style={{ marginTop: 20 }}>
          <span style={{ fontSize: 16, color: "rgba(251,191,36,0.5)", letterSpacing: 8 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

/* 52: G — POLAROID — Berry + Pink */
export function Template52({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#831843" }}>
      <div style={{ position: "absolute", top: 100, left: 160, width: 700, height: 820, background: "#fff", padding: "30px 30px 160px", transform: "rotate(2deg)", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
        <img src={image} onError={imgErr} style={{ width: 640, height: 580, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", bottom: 200, left: 0, width: 1000, textAlign: "center", padding: "0 100px" }}>
        <span style={{ fontSize: 20, color: "#f9a8d4", letterSpacing: 10, fontWeight: 700, display: "block", marginBottom: 16 }}>STYLE</span>
        <h1 style={{ fontSize: 64, lineHeight: 1.08, color: "#f9a8d4", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#f9a8d4", padding: "14px 60px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#831843", fontWeight: 700 }}>{cta}</span>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 60, left: 0, width: 1000, textAlign: "center" }}>
        <span style={{ fontSize: 16, color: "rgba(249,168,212,0.5)", letterSpacing: 8 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 53: H — WINDOW CUTOUT (diamond) — Ocean + Sky */
export function Template53({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0c4a6e" }}>
      <div style={{ position: "absolute", top: 220, left: 225, width: 550, height: 550, clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)", overflow: "hidden" }}>
        <img src={image} onError={imgErr} style={{ width: 550, height: 550, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", top: 60, left: 0, width: 1000, textAlign: "center" }}>
        <span style={{ fontSize: 22, color: "#7dd3fc", letterSpacing: 12, fontWeight: 700 }}>WELLNESS</span>
      </div>
      <div style={{ position: "absolute", bottom: 180, left: 0, width: 1000, textAlign: "center", padding: "0 80px" }}>
        <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#7dd3fc", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#7dd3fc", padding: "14px 60px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#0c4a6e", fontWeight: 700 }}>{cta}</span>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 60, left: 0, width: 1000, textAlign: "center" }}>
        <span style={{ fontSize: 16, color: "rgba(125,211,252,0.5)", letterSpacing: 8 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 54: I — ASYMMETRIC OFFSET — Deep Red + Coral */
export function Template54({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#7f1d1d" }}>
      <div style={{ position: "absolute", top: 60, right: 60, width: 660, height: 820, overflow: "hidden" }}>
        <img src={image} onError={imgErr} style={{ width: 660, height: 820, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", top: 580, left: 60, width: 460, background: "rgba(127,29,29,0.92)", padding: "50px 40px" }}>
        <span style={{ fontSize: 20, color: "#fca5a5", letterSpacing: 10, fontWeight: 700 }}>HOT PICKS</span>
        <h1 style={{ fontSize: 62, lineHeight: 1.08, color: "#fca5a5", fontWeight: 900, marginTop: 20 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#fca5a5", padding: "14px 50px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#7f1d1d", fontWeight: 700 }}>{cta}</span>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 60, right: 60 }}>
        <span style={{ fontSize: 16, color: "rgba(252,165,165,0.5)", letterSpacing: 8 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 55: J — GRADIENT WASH — Evergreen + Lime */
export function Template55({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#14532d" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", width: 1000, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(20,83,45,0.9) 0%, transparent 50%, rgba(20,83,45,0.9) 100%)" }} />
      <div style={{ position: "absolute", top: 100, left: 80, right: 80 }}>
        <span style={{ fontSize: 20, color: "#86efac", letterSpacing: 10, fontWeight: 700 }}>LIFESTYLE</span>
        <h1 style={{ fontSize: 70, lineHeight: 1.08, color: "#86efac", fontWeight: 900, marginTop: 20 }}>{title}</h1>
      </div>
      <div style={{ position: "absolute", bottom: 100, left: 80 }}>
        <div style={{ background: "#86efac", padding: "14px 60px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#14532d", fontWeight: 700 }}>{cta}</span>
        </div>
        <div style={{ marginTop: 20 }}>
          <span style={{ fontSize: 16, color: "rgba(134,239,172,0.5)", letterSpacing: 8 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

/* 56: A — HORIZONTAL SPLIT — Warm Gray + Ivory */
export function Template56({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#44403c" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", top: 0, left: 0, width: 1000, height: 850, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", top: 850, left: 0, width: 1000, height: 650, background: "#44403c", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "0 80px" }}>
        <span style={{ fontSize: 20, color: "#e7e5e4", letterSpacing: 10, fontWeight: 700, marginBottom: 24 }}>EDITORIAL</span>
        <h1 style={{ fontSize: 68, lineHeight: 1.08, color: "#e7e5e4", fontWeight: 900, textAlign: "center" }}>{title}</h1>
        <div style={{ marginTop: 36, background: "#e7e5e4", padding: "16px 64px" }}>
          <span style={{ fontSize: 30, color: "#44403c", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 18, color: "rgba(231,229,228,0.5)", letterSpacing: 8, marginTop: 24 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 57: B — VERTICAL SPLIT — Steel + Ice Blue */
export function Template57({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1e3a5f" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", top: 0, right: 0, width: 520, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", top: 0, left: 0, width: 480, height: 1500, background: "#1e3a5f", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 50px" }}>
        <span style={{ fontSize: 20, color: "#93c5fd", letterSpacing: 10, fontWeight: 700, marginBottom: 30 }}>JOURNAL</span>
        <h1 style={{ fontSize: 62, lineHeight: 1.08, color: "#93c5fd", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 40, background: "#93c5fd", padding: "16px 48px", alignSelf: "flex-start" }}>
          <span style={{ fontSize: 28, color: "#1e3a5f", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 16, color: "rgba(147,197,253,0.5)", letterSpacing: 8, marginTop: 30 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 58: C — FLOATING CARD — Royal Purple + Lilac */
export function Template58({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#581c87" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", width: 1000, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.3)" }} />
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 740, background: "rgba(88,28,135,0.9)", padding: "60px 50px", textAlign: "center" }}>
        <span style={{ fontSize: 20, color: "#d8b4fe", letterSpacing: 10, fontWeight: 700 }}>EXCLUSIVE</span>
        <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#d8b4fe", fontWeight: 900, marginTop: 24 }}>{title}</h1>
        <div style={{ marginTop: 36, background: "#d8b4fe", padding: "16px 64px", display: "inline-block" }}>
          <span style={{ fontSize: 30, color: "#581c87", fontWeight: 700 }}>{cta}</span>
        </div>
        <div style={{ marginTop: 20 }}>
          <span style={{ fontSize: 16, color: "rgba(216,180,254,0.5)", letterSpacing: 8 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

/* 59: D — FRAME IN FRAME — Dark Navy + Light Blue */
export function Template59({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#172554" }}>
      <div style={{ position: "absolute", top: 80, left: 120, right: 120, bottom: 540, border: "14px solid #bfdbfe", padding: 16 }}>
        <img src={image} onError={imgErr} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 520, background: "#172554", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 80px" }}>
        <span style={{ fontSize: 20, color: "#bfdbfe", letterSpacing: 10, fontWeight: 700, marginBottom: 20 }}>INSIGHT</span>
        <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#bfdbfe", fontWeight: 900, textAlign: "center" }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#bfdbfe", padding: "14px 60px" }}>
          <span style={{ fontSize: 28, color: "#172554", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 16, color: "rgba(191,219,254,0.5)", letterSpacing: 8, marginTop: 20 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 60: E — STACKED BLOCKS — Amber + Cream */
export function Template60({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#78350f" }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: 1000, height: 110, background: "#92400e", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 22, color: "#fde68a", letterSpacing: 12, fontWeight: 700 }}>GOLDEN</span>
      </div>
      <div style={{ position: "absolute", top: 110, left: 0, width: 1000, height: 720 }}>
        <img src={image} onError={imgErr} style={{ width: 1000, height: 720, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", top: 830, left: 0, width: 1000, height: 670, background: "#78350f", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 80px" }}>
        <h1 style={{ fontSize: 68, lineHeight: 1.08, color: "#fde68a", fontWeight: 900, textAlign: "center" }}>{title}</h1>
        <div style={{ marginTop: 36, background: "#fde68a", padding: "16px 64px" }}>
          <span style={{ fontSize: 30, color: "#78350f", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 16, color: "rgba(253,230,138,0.5)", letterSpacing: 8, marginTop: 24 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 61: F — SIDE BANNER — Slate + Silver */
export function Template61({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1e293b" }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: 140, height: 1500, background: "#0f172a", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 18, color: "#94a3b8", letterSpacing: 10, fontWeight: 700, transform: "rotate(-90deg)", whiteSpace: "nowrap" }}>REFINED</span>
      </div>
      <img src={image} onError={imgErr} style={{ position: "absolute", top: 0, left: 140, width: 860, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", bottom: 0, left: 140, width: 860, height: 480, background: "linear-gradient(to top, rgba(30,41,59,0.95), transparent)" }} />
      <div style={{ position: "absolute", bottom: 80, left: 200, right: 60 }}>
        <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#94a3b8", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#94a3b8", padding: "14px 56px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#1e293b", fontWeight: 700 }}>{cta}</span>
        </div>
        <div style={{ marginTop: 20 }}>
          <span style={{ fontSize: 16, color: "rgba(148,163,184,0.5)", letterSpacing: 8 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

/* 62: G — POLAROID — Fuchsia + Rose */
export function Template62({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#701a75" }}>
      <div style={{ position: "absolute", top: 110, left: 150, width: 720, height: 840, background: "#fff", padding: "30px 30px 160px", transform: "rotate(-3deg)", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
        <img src={image} onError={imgErr} style={{ width: 660, height: 600, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", bottom: 180, left: 0, width: 1000, textAlign: "center", padding: "0 100px" }}>
        <span style={{ fontSize: 20, color: "#f0abfc", letterSpacing: 10, fontWeight: 700, display: "block", marginBottom: 16 }}>VIBRANT</span>
        <h1 style={{ fontSize: 64, lineHeight: 1.08, color: "#f0abfc", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#f0abfc", padding: "14px 60px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#701a75", fontWeight: 700 }}>{cta}</span>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 50, left: 0, width: 1000, textAlign: "center" }}>
        <span style={{ fontSize: 16, color: "rgba(240,171,252,0.5)", letterSpacing: 8 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 63: H — WINDOW CUTOUT (circle) — Olive + Lime */
export function Template63({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#365314" }}>
      <div style={{ position: "absolute", top: 200, left: 200, width: 600, height: 600, borderRadius: 600, overflow: "hidden" }}>
        <img src={image} onError={imgErr} style={{ width: 600, height: 600, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", top: 185, left: 185, width: 630, height: 630, borderRadius: 630, border: "4px solid rgba(190,242,100,0.3)" }} />
      <div style={{ position: "absolute", top: 60, left: 0, width: 1000, textAlign: "center" }}>
        <span style={{ fontSize: 22, color: "#bef264", letterSpacing: 12, fontWeight: 700 }}>ORGANIC</span>
      </div>
      <div style={{ position: "absolute", bottom: 180, left: 0, width: 1000, textAlign: "center", padding: "0 80px" }}>
        <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#bef264", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#bef264", padding: "14px 60px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#365314", fontWeight: 700 }}>{cta}</span>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 60, left: 0, width: 1000, textAlign: "center" }}>
        <span style={{ fontSize: 16, color: "rgba(190,242,100,0.5)", letterSpacing: 8 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 64: I — ASYMMETRIC OFFSET — Dark Plum + Orchid */
export function Template64({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#4a044e" }}>
      <div style={{ position: "absolute", top: 80, left: 60, width: 640, height: 820, overflow: "hidden" }}>
        <img src={image} onError={imgErr} style={{ width: 640, height: 820, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", top: 580, right: 60, width: 420, background: "rgba(74,4,78,0.92)", padding: "50px 40px" }}>
        <span style={{ fontSize: 20, color: "#f5d0fe", letterSpacing: 10, fontWeight: 700 }}>ESSENCE</span>
        <h1 style={{ fontSize: 60, lineHeight: 1.08, color: "#f5d0fe", fontWeight: 900, marginTop: 20 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#f5d0fe", padding: "14px 50px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#4a044e", fontWeight: 700 }}>{cta}</span>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 60, left: 60 }}>
        <span style={{ fontSize: 16, color: "rgba(245,208,254,0.5)", letterSpacing: 8 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 65: J — GRADIENT WASH — Mocha + Peach */
export function Template65({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#422006" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", width: 1000, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(66,32,6,0.95) 0%, rgba(66,32,6,0.5) 45%, transparent 100%)" }} />
      <div style={{ position: "absolute", bottom: 100, left: 80, right: 80 }}>
        <span style={{ fontSize: 20, color: "#fed7aa", letterSpacing: 10, fontWeight: 700 }}>RUSTIC</span>
        <h1 style={{ fontSize: 70, lineHeight: 1.08, color: "#fed7aa", fontWeight: 900, marginTop: 20 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#fed7aa", padding: "14px 60px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#422006", fontWeight: 700 }}>{cta}</span>
        </div>
        <div style={{ marginTop: 20 }}>
          <span style={{ fontSize: 16, color: "rgba(254,215,170,0.5)", letterSpacing: 8 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

/* 66: A — HORIZONTAL SPLIT — Deep Teal + Aqua */
export function Template66({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#134e4a" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", top: 0, left: 0, width: 1000, height: 820, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", top: 820, left: 0, width: 1000, height: 680, background: "#134e4a", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "0 80px" }}>
        <span style={{ fontSize: 20, color: "#99f6e4", letterSpacing: 10, fontWeight: 700, marginBottom: 24 }}>CLASSIC</span>
        <h1 style={{ fontSize: 68, lineHeight: 1.08, color: "#99f6e4", fontWeight: 900, textAlign: "center" }}>{title}</h1>
        <div style={{ marginTop: 36, background: "#99f6e4", padding: "16px 64px" }}>
          <span style={{ fontSize: 30, color: "#134e4a", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 18, color: "rgba(153,246,228,0.5)", letterSpacing: 8, marginTop: 24 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 67: B — VERTICAL SPLIT — Zinc + Silver */
export function Template67({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#3f3f46" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", top: 0, left: 0, width: 520, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", top: 0, right: 0, width: 480, height: 1500, background: "#3f3f46", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 50px" }}>
        <span style={{ fontSize: 20, color: "#d4d4d8", letterSpacing: 10, fontWeight: 700, marginBottom: 30 }}>VINTAGE</span>
        <h1 style={{ fontSize: 62, lineHeight: 1.08, color: "#d4d4d8", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 40, background: "#d4d4d8", padding: "16px 48px", alignSelf: "flex-start" }}>
          <span style={{ fontSize: 28, color: "#3f3f46", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 16, color: "rgba(212,212,216,0.5)", letterSpacing: 8, marginTop: 30 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 68: C — FLOATING CARD — Dark Amber + Lemon */
export function Template68({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#713f12" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", width: 1000, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.35)" }} />
      <div style={{ position: "absolute", top: 180, left: 80, right: 80, background: "rgba(113,63,18,0.92)", padding: "60px 50px", textAlign: "center" }}>
        <span style={{ fontSize: 20, color: "#fef08a", letterSpacing: 10, fontWeight: 700 }}>PREMIUM</span>
        <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#fef08a", fontWeight: 900, marginTop: 24 }}>{title}</h1>
        <div style={{ marginTop: 36, background: "#fef08a", padding: "16px 64px", display: "inline-block" }}>
          <span style={{ fontSize: 30, color: "#713f12", fontWeight: 700 }}>{cta}</span>
        </div>
        <div style={{ marginTop: 20 }}>
          <span style={{ fontSize: 16, color: "rgba(254,240,138,0.5)", letterSpacing: 8 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

/* 69: D — FRAME IN FRAME — Dark Cyan + Aqua */
export function Template69({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#082f49" }}>
      <div style={{ position: "absolute", top: 100, left: 120, right: 120, bottom: 520, border: "12px solid #67e8f9", padding: 16 }}>
        <img src={image} onError={imgErr} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 500, background: "#082f49", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 80px" }}>
        <span style={{ fontSize: 20, color: "#67e8f9", letterSpacing: 10, fontWeight: 700, marginBottom: 20 }}>SELECTION</span>
        <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#67e8f9", fontWeight: 900, textAlign: "center" }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#67e8f9", padding: "14px 60px" }}>
          <span style={{ fontSize: 28, color: "#082f49", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 16, color: "rgba(103,232,249,0.5)", letterSpacing: 8, marginTop: 20 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 70: E — STACKED BLOCKS — Deep Rose + Pink */
export function Template70({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#4c0519" }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: 1000, height: 120, background: "#6b0826", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 22, color: "#fda4af", letterSpacing: 12, fontWeight: 700 }}>SIGNATURE</span>
      </div>
      <div style={{ position: "absolute", top: 120, left: 0, width: 1000, height: 700 }}>
        <img src={image} onError={imgErr} style={{ width: 1000, height: 700, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", top: 820, left: 0, width: 1000, height: 680, background: "#4c0519", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 80px" }}>
        <h1 style={{ fontSize: 68, lineHeight: 1.08, color: "#fda4af", fontWeight: 900, textAlign: "center" }}>{title}</h1>
        <div style={{ marginTop: 36, background: "#fda4af", padding: "16px 64px" }}>
          <span style={{ fontSize: 30, color: "#4c0519", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 16, color: "rgba(253,164,175,0.5)", letterSpacing: 8, marginTop: 24 }}>{siteName}</span>
      </div>
    </div>
  );
}
