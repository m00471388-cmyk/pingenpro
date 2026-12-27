import type { PinTemplateProps } from "./types";

/* ═══════════════════════════════════════════════════════════
   TEMPLATES 1-35 — Structurally Unique Archetypes
   1000×1500px, px-only. NO fontFamily (Shell injects).
   ═══════════════════════════════════════════════════════════ */

const imgErr = (e: React.SyntheticEvent<HTMLImageElement>) => {
  const t = e.currentTarget;
  t.style.background = "linear-gradient(135deg,#e0e0e0,#bdbdbd)";
  t.style.objectFit = "contain";
  t.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='1'%3E%3Crect x='3' y='3' width='18' height='18' rx='2'/%3E%3Ccircle cx='8.5' cy='8.5' r='1.5'/%3E%3Cpolyline points='21 15 16 10 5 21'/%3E%3C/svg%3E";
};

/* ═══════════ ARCHETYPE 1: MAGAZINE COVER (1-6) ═══════════ */

export function Template1({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#111" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", width: 1000, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.4) 40%, transparent 70%)" }} />
      <div style={{ position: "absolute", top: 60, left: 80 }}>
        <span style={{ fontSize: 22, color: "#e74c3c", letterSpacing: 6, textTransform: "uppercase", fontWeight: 700 }}>FEATURED</span>
      </div>
      <div style={{ position: "absolute", bottom: 100, left: 80, right: 80 }}>
        <h1 style={{ fontSize: 88, lineHeight: 1.04, color: "#fff", fontWeight: 800, marginBottom: 40, textShadow: "0 4px 30px rgba(0,0,0,0.8)" }}>{title}</h1>
        <span style={{ fontSize: 36, color: "#fff", fontWeight: 600, borderBottom: "3px solid #e74c3c", paddingBottom: 8, textShadow: "0 2px 10px rgba(0,0,0,0.5)" }}>{cta}</span>
        <div style={{ marginTop: 50 }}>
          <span style={{ fontSize: 24, color: "rgba(255,255,255,0.45)", letterSpacing: 8 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

export function Template2({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0a0a0a" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", width: 1000, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(26,26,46,0.95) 0%, transparent 35%, transparent 55%, rgba(26,26,46,0.95) 100%)" }} />
      <div style={{ position: "absolute", top: 70, left: 80, right: 80 }}>
        <span style={{ fontSize: 20, color: "#f39c12", letterSpacing: 8, fontWeight: 700 }}>EXCLUSIVE</span>
        <h1 style={{ fontSize: 82, lineHeight: 1.06, color: "#fff", fontWeight: 800, marginTop: 24, textShadow: "0 6px 40px rgba(0,0,0,0.9)" }}>{title}</h1>
      </div>
      <div style={{ position: "absolute", bottom: 90, left: 80 }}>
        <span style={{ fontSize: 34, color: "#f39c12", fontWeight: 600, borderBottom: "3px solid #f39c12", paddingBottom: 6 }}>{cta}</span>
        <div style={{ marginTop: 40 }}>
          <span style={{ fontSize: 22, color: "rgba(255,255,255,0.35)", letterSpacing: 6 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

export function Template3({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1a0a0a" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", width: 1000, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(0,0,0,0.85) 0%, transparent 50%, rgba(0,0,0,0.85) 100%)" }} />
      <div style={{ position: "absolute", top: 80, right: 80 }}>
        <span style={{ fontSize: 20, color: "#2ecc71", letterSpacing: 6, fontWeight: 700 }}>TRENDING</span>
      </div>
      <div style={{ position: "absolute", bottom: 120, right: 80, left: 80, textAlign: "right" }}>
        <h1 style={{ fontSize: 80, lineHeight: 1.06, color: "#fff", fontWeight: 800, marginBottom: 40, textShadow: "0 4px 30px rgba(0,0,0,0.8)" }}>{title}</h1>
        <span style={{ fontSize: 34, color: "#2ecc71", fontWeight: 600, borderBottom: "3px solid #2ecc71", paddingBottom: 6 }}>{cta}</span>
        <div style={{ marginTop: 40 }}>
          <span style={{ fontSize: 22, color: "rgba(255,255,255,0.4)", letterSpacing: 6 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

export function Template4({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#000" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", width: 1000, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)" }} />
      <div style={{ position: "absolute", top: 100, left: 80, width: 550 }}>
        <div style={{ width: 60, height: 6, background: "#9b59b6", marginBottom: 30 }} />
        <span style={{ fontSize: 20, color: "#9b59b6", letterSpacing: 8, fontWeight: 700 }}>MAGAZINE</span>
        <h1 style={{ fontSize: 78, lineHeight: 1.08, color: "#fff", fontWeight: 800, marginTop: 20, textShadow: "0 4px 20px rgba(0,0,0,0.7)" }}>{title}</h1>
      </div>
      <div style={{ position: "absolute", bottom: 100, left: 80 }}>
        <span style={{ fontSize: 34, color: "#fff", fontWeight: 600, borderBottom: "3px solid #9b59b6", paddingBottom: 8 }}>{cta}</span>
        <div style={{ marginTop: 40 }}>
          <span style={{ fontSize: 22, color: "rgba(255,255,255,0.35)", letterSpacing: 8 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

export function Template5({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0a1628" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", width: 1000, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(10,22,40,0.95) 0%, rgba(10,22,40,0.5) 35%, transparent 65%)" }} />
      <div style={{ position: "absolute", top: 60, left: 80, right: 80, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 20, color: "#00b4d8", letterSpacing: 6, fontWeight: 700 }}>DISCOVER</span>
        <span style={{ fontSize: 20, color: "rgba(255,255,255,0.3)", letterSpacing: 4 }}>{siteName}</span>
      </div>
      <div style={{ position: "absolute", bottom: 100, left: 80, right: 80, textAlign: "center" }}>
        <h1 style={{ fontSize: 84, lineHeight: 1.05, color: "#fff", fontWeight: 800, marginBottom: 50, textShadow: "0 6px 40px rgba(0,0,0,0.9)" }}>{title}</h1>
        <span style={{ fontSize: 36, color: "#00b4d8", fontWeight: 600, borderBottom: "3px solid #00b4d8", paddingBottom: 8 }}>{cta}</span>
      </div>
    </div>
  );
}

export function Template6({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1a1a1a" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", width: 1000, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 0%, transparent 50%, rgba(0,0,0,0.95) 75%, rgba(0,0,0,0.98) 100%)" }} />
      <div style={{ position: "absolute", top: 50, left: 80 }}>
        <div style={{ display: "inline-block", fontSize: 18, padding: "10px 28px", background: "#e63946", color: "#fff", fontWeight: 700, letterSpacing: 4 }}>HOT</div>
      </div>
      <div style={{ position: "absolute", bottom: 80, left: 80, right: 80 }}>
        <h1 style={{ fontSize: 90, lineHeight: 1.02, color: "#fff", fontWeight: 800, marginBottom: 30, textShadow: "0 4px 30px rgba(0,0,0,0.8)" }}>{title}</h1>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 32, color: "#e63946", fontWeight: 600, borderBottom: "3px solid #e63946", paddingBottom: 6 }}>{cta}</span>
          <span style={{ fontSize: 22, color: "rgba(255,255,255,0.35)", letterSpacing: 6 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

/* ═══════════ 7: HORIZONTAL SPLIT — Forest + Cream ═══════════ */
export function Template7({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1b4332" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", top: 0, left: 0, width: 1000, height: 825, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", top: 825, left: 0, width: 1000, height: 675, background: "#1b4332", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "0 80px" }}>
        <span style={{ fontSize: 20, color: "#b7e4c7", letterSpacing: 10, fontWeight: 700, marginBottom: 24 }}>EDITORIAL</span>
        <h1 style={{ fontSize: 72, lineHeight: 1.08, color: "#b7e4c7", fontWeight: 900, textAlign: "center" }}>{title}</h1>
        <div style={{ marginTop: 36, background: "#b7e4c7", padding: "16px 64px" }}>
          <span style={{ fontSize: 30, color: "#1b4332", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 18, color: "rgba(183,228,199,0.5)", letterSpacing: 8, marginTop: 24 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* ═══════════ 8: VERTICAL SPLIT — Plum + Pink ═══════════ */
export function Template8({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#4a1942" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", top: 0, left: 0, width: 500, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", top: 0, right: 0, width: 500, height: 1500, background: "#4a1942", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 50px" }}>
        <span style={{ fontSize: 20, color: "#f5c6ec", letterSpacing: 10, fontWeight: 700, marginBottom: 30 }}>SPOTLIGHT</span>
        <h1 style={{ fontSize: 64, lineHeight: 1.08, color: "#f5c6ec", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 40, background: "#f5c6ec", padding: "16px 48px", alignSelf: "flex-start" }}>
          <span style={{ fontSize: 28, color: "#4a1942", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 16, color: "rgba(245,198,236,0.5)", letterSpacing: 8, marginTop: 30 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* ═══════════ 9: FLOATING CARD — Crimson + Blush ═══════════ */
export function Template9({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#7f1d1d" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", width: 1000, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.35)" }} />
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 760, background: "rgba(127,29,29,0.92)", padding: "70px 60px", textAlign: "center" }}>
        <span style={{ fontSize: 20, color: "#fecaca", letterSpacing: 10, fontWeight: 700 }}>MUST READ</span>
        <h1 style={{ fontSize: 68, lineHeight: 1.08, color: "#fecaca", fontWeight: 900, marginTop: 24 }}>{title}</h1>
        <div style={{ marginTop: 36, background: "#fecaca", padding: "16px 64px", display: "inline-block" }}>
          <span style={{ fontSize: 30, color: "#7f1d1d", fontWeight: 700 }}>{cta}</span>
        </div>
        <div style={{ marginTop: 20 }}>
          <span style={{ fontSize: 16, color: "rgba(254,202,202,0.5)", letterSpacing: 8 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

/* ═══════════ 10: FRAME IN FRAME — Navy + Gold ═══════════ */
export function Template10({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1e3a5f" }}>
      <div style={{ position: "absolute", top: 80, left: 100, right: 100, bottom: 500, border: "12px solid #ffd166", display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
        <img src={image} onError={imgErr} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 480, background: "#162d4a", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 80px" }}>
        <span style={{ fontSize: 20, color: "#ffd166", letterSpacing: 10, fontWeight: 700, marginBottom: 20 }}>CURATED</span>
        <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#ffd166", fontWeight: 900, textAlign: "center" }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#ffd166", padding: "14px 60px" }}>
          <span style={{ fontSize: 28, color: "#1e3a5f", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 16, color: "rgba(255,209,102,0.5)", letterSpacing: 8, marginTop: 20 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* ═══════════ ARCHETYPE 2: SPLIT DIAGONAL (11-20) ═══════════ */

export function Template11({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1a1a2e" }}>
      <div style={{ position: "absolute", inset: 0, clipPath: "polygon(0 0, 100% 0, 100% 65%, 0 85%)" }}>
        <img src={image} onError={imgErr} style={{ width: 1000, height: 1500, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", top: 60, left: 80 }}>
        <span style={{ fontSize: 20, color: "#e74c3c", letterSpacing: 6, fontWeight: 700 }}>GUIDE</span>
      </div>
      <div style={{ position: "absolute", bottom: 160, left: 80, right: 80 }}>
        <h1 style={{ fontSize: 82, lineHeight: 1.06, color: "#fff", fontWeight: 800, textShadow: "0 4px 30px rgba(0,0,0,0.8)" }}>{title}</h1>
      </div>
      <div style={{ position: "absolute", bottom: 80, left: 80, display: "flex", alignItems: "center", gap: 40 }}>
        <div style={{ fontSize: 34, padding: "18px 48px", background: "#e74c3c", color: "#fff", fontWeight: 700 }}>{cta}</div>
        <span style={{ fontSize: 22, color: "rgba(255,255,255,0.4)", letterSpacing: 6 }}>{siteName}</span>
      </div>
      <div style={{ position: "absolute", right: 60, top: 500, width: 120, height: 120, border: "3px solid rgba(231,76,60,0.4)", transform: "rotate(45deg)" }} />
    </div>
  );
}

export function Template12({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#2c3e50" }}>
      <div style={{ position: "absolute", inset: 0, clipPath: "polygon(0 0, 100% 0, 0 70%)" }}>
        <img src={image} onError={imgErr} style={{ width: 1000, height: 1500, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", top: 500, left: 0, right: 0, bottom: 0 }}>
        <div style={{ position: "absolute", top: 0, left: 80, width: 100, height: 4, background: "#3498db" }} />
      </div>
      <div style={{ position: "absolute", bottom: 200, left: 80, right: 80 }}>
        <h1 style={{ fontSize: 78, lineHeight: 1.08, color: "#fff", fontWeight: 800, textShadow: "0 4px 20px rgba(0,0,0,0.6)" }}>{title}</h1>
      </div>
      <div style={{ position: "absolute", bottom: 80, left: 80, display: "flex", alignItems: "center", gap: 40 }}>
        <div style={{ fontSize: 32, padding: "18px 48px", border: "3px solid #3498db", color: "#3498db", fontWeight: 700 }}>{cta}</div>
        <span style={{ fontSize: 22, color: "rgba(255,255,255,0.4)", letterSpacing: 4 }}>{siteName}</span>
      </div>
    </div>
  );
}

export function Template13({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0f3460" }}>
      <div style={{ position: "absolute", inset: 0, clipPath: "polygon(40% 0, 100% 0, 100% 100%, 0 100%)" }}>
        <img src={image} onError={imgErr} style={{ width: 1000, height: 1500, objectFit: "cover" }} alt="" />
        <div style={{ position: "absolute", inset: 0, background: "rgba(15,52,96,0.3)" }} />
      </div>
      <div style={{ position: "absolute", top: 120, left: 80, width: 500 }}>
        <span style={{ fontSize: 20, color: "#e94560", letterSpacing: 6, fontWeight: 700 }}>DISCOVER</span>
        <h1 style={{ fontSize: 76, lineHeight: 1.08, color: "#fff", fontWeight: 800, marginTop: 20, textShadow: "0 4px 20px rgba(0,0,0,0.5)" }}>{title}</h1>
      </div>
      <div style={{ position: "absolute", bottom: 120, left: 80 }}>
        <div style={{ fontSize: 32, padding: "18px 48px", background: "#e94560", color: "#fff", fontWeight: 700 }}>{cta}</div>
        <div style={{ marginTop: 30 }}>
          <span style={{ fontSize: 22, color: "rgba(255,255,255,0.4)", letterSpacing: 6 }}>{siteName}</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 350, top: 0, width: 4, height: 1500, background: "rgba(233,69,96,0.2)" }} />
    </div>
  );
}

export function Template14({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#16213e" }}>
      <div style={{ position: "absolute", inset: 0, clipPath: "polygon(0 30%, 100% 0, 100% 100%, 0 100%)" }}>
        <img src={image} onError={imgErr} style={{ width: 1000, height: 1500, objectFit: "cover" }} alt="" />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(22,33,62,0.9) 0%, transparent 50%)" }} />
      </div>
      <div style={{ position: "absolute", top: 80, left: 80, right: 80 }}>
        <h1 style={{ fontSize: 84, lineHeight: 1.04, color: "#fff", fontWeight: 800, textShadow: "0 6px 40px rgba(0,0,0,0.7)" }}>{title}</h1>
      </div>
      <div style={{ position: "absolute", bottom: 100, right: 80, textAlign: "right" }}>
        <div style={{ fontSize: 32, padding: "18px 48px", background: "#00b4d8", color: "#fff", fontWeight: 700, display: "inline-block" }}>{cta}</div>
        <div style={{ marginTop: 30 }}>
          <span style={{ fontSize: 22, color: "rgba(255,255,255,0.4)", letterSpacing: 6 }}>{siteName}</span>
        </div>
      </div>
      <div style={{ position: "absolute", top: 250, right: 100, width: 80, height: 80, border: "3px solid rgba(0,180,216,0.3)", borderRadius: 80 }} />
    </div>
  );
}

export function Template15({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#2d132c" }}>
      <div style={{ position: "absolute", inset: 0, clipPath: "polygon(0 0, 60% 0, 100% 100%, 0 100%)" }}>
        <img src={image} onError={imgErr} style={{ width: 1000, height: 1500, objectFit: "cover" }} alt="" />
        <div style={{ position: "absolute", inset: 0, background: "rgba(45,19,44,0.35)" }} />
      </div>
      <div style={{ position: "absolute", top: 100, right: 60, width: 400, textAlign: "right" }}>
        <span style={{ fontSize: 20, color: "#ee5a24", letterSpacing: 6, fontWeight: 700 }}>EXPLORE</span>
      </div>
      <div style={{ position: "absolute", bottom: 200, left: 80, right: 80 }}>
        <h1 style={{ fontSize: 80, lineHeight: 1.06, color: "#fff", fontWeight: 800, textShadow: "0 4px 30px rgba(0,0,0,0.8)" }}>{title}</h1>
      </div>
      <div style={{ position: "absolute", bottom: 80, left: 80, display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ fontSize: 32, padding: "18px 48px", background: "#ee5a24", color: "#fff", fontWeight: 700 }}>{cta}</div>
        <span style={{ fontSize: 20, color: "rgba(255,255,255,0.4)", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  );
}

export function Template16({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1b2838" }}>
      <div style={{ position: "absolute", inset: 0, clipPath: "polygon(0 0, 100% 20%, 100% 100%, 0 80%)" }}>
        <img src={image} onError={imgErr} style={{ width: 1000, height: 1500, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", top: 50, left: 80, right: 80 }}>
        <span style={{ fontSize: 20, color: "#f1c40f", letterSpacing: 6, fontWeight: 700 }}>ARTICLE</span>
      </div>
      <div style={{ position: "absolute", bottom: 60, left: 80, right: 80 }}>
        <h1 style={{ fontSize: 76, lineHeight: 1.08, color: "#fff", fontWeight: 800, textShadow: "0 4px 30px rgba(0,0,0,0.8)" }}>{title}</h1>
        <div style={{ marginTop: 30, display: "flex", alignItems: "center", gap: 30 }}>
          <div style={{ fontSize: 30, padding: "16px 44px", background: "#f1c40f", color: "#1b2838", fontWeight: 700 }}>{cta}</div>
          <span style={{ fontSize: 20, color: "rgba(255,255,255,0.4)", letterSpacing: 4 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

export function Template17({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#3a0ca3" }}>
      <div style={{ position: "absolute", inset: 0, clipPath: "polygon(100% 0, 100% 100%, 0 100%, 30% 0)" }}>
        <img src={image} onError={imgErr} style={{ width: 1000, height: 1500, objectFit: "cover" }} alt="" />
        <div style={{ position: "absolute", inset: 0, background: "rgba(58,12,163,0.25)" }} />
      </div>
      <div style={{ position: "absolute", top: 100, left: 80, width: 420 }}>
        <span style={{ fontSize: 20, color: "#f72585", letterSpacing: 6, fontWeight: 700 }}>TIPS</span>
        <h1 style={{ fontSize: 76, lineHeight: 1.08, color: "#fff", fontWeight: 800, marginTop: 20, textShadow: "0 4px 20px rgba(0,0,0,0.5)" }}>{title}</h1>
        <div style={{ marginTop: 40 }}>
          <div style={{ fontSize: 30, padding: "16px 44px", background: "#f72585", color: "#fff", fontWeight: 700, display: "inline-block" }}>{cta}</div>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 80, left: 80 }}>
        <span style={{ fontSize: 22, color: "rgba(255,255,255,0.4)", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  );
}

export function Template18({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1a3c34" }}>
      <div style={{ position: "absolute", inset: 0, clipPath: "polygon(0 0, 75% 0, 25% 100%, 0 100%)" }}>
        <img src={image} onError={imgErr} style={{ width: 1000, height: 1500, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", top: 120, right: 60, width: 520, textAlign: "right" }}>
        <span style={{ fontSize: 20, color: "#2dd4bf", letterSpacing: 6, fontWeight: 700 }}>HOW TO</span>
        <h1 style={{ fontSize: 74, lineHeight: 1.1, color: "#fff", fontWeight: 800, marginTop: 20, textShadow: "0 4px 20px rgba(0,0,0,0.5)" }}>{title}</h1>
      </div>
      <div style={{ position: "absolute", bottom: 120, right: 60 }}>
        <div style={{ fontSize: 30, padding: "16px 44px", border: "3px solid #2dd4bf", color: "#2dd4bf", fontWeight: 700 }}>{cta}</div>
        <div style={{ marginTop: 30, textAlign: "right" }}>
          <span style={{ fontSize: 22, color: "rgba(255,255,255,0.4)", letterSpacing: 4 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

export function Template19({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#4a1942" }}>
      <div style={{ position: "absolute", inset: 0, clipPath: "polygon(0 0, 100% 0, 100% 55%, 0 75%)" }}>
        <img src={image} onError={imgErr} style={{ width: 1000, height: 1500, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", bottom: 80, left: 80, right: 80 }}>
        <div style={{ width: 60, height: 4, background: "#ff9ff3", marginBottom: 20 }} />
        <h1 style={{ fontSize: 78, lineHeight: 1.08, color: "#fff", fontWeight: 800, marginBottom: 40, textShadow: "0 4px 20px rgba(0,0,0,0.5)" }}>{title}</h1>
        <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
          <div style={{ fontSize: 30, padding: "16px 44px", background: "#ff9ff3", color: "#4a1942", fontWeight: 700 }}>{cta}</div>
          <span style={{ fontSize: 20, color: "rgba(255,255,255,0.4)", letterSpacing: 6 }}>{siteName}</span>
        </div>
      </div>
      <div style={{ position: "absolute", right: 80, top: 600, width: 60, height: 60, background: "rgba(255,159,243,0.15)", transform: "rotate(45deg)" }} />
    </div>
  );
}

export function Template20({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#212529" }}>
      <div style={{ position: "absolute", inset: 0, clipPath: "polygon(50% 0, 100% 0, 100% 100%, 0 100%)" }}>
        <img src={image} onError={imgErr} style={{ width: 1000, height: 1500, objectFit: "cover" }} alt="" />
        <div style={{ position: "absolute", inset: 0, background: "rgba(33,37,41,0.4)" }} />
      </div>
      <div style={{ position: "absolute", top: 200, left: 80, width: 480 }}>
        <span style={{ fontSize: 20, color: "#ffd166", letterSpacing: 6, fontWeight: 700 }}>CHECKLIST</span>
        <h1 style={{ fontSize: 78, lineHeight: 1.06, color: "#fff", fontWeight: 800, marginTop: 20, textShadow: "0 4px 20px rgba(0,0,0,0.6)" }}>{title}</h1>
      </div>
      <div style={{ position: "absolute", bottom: 100, left: 80 }}>
        <div style={{ fontSize: 30, padding: "16px 44px", background: "#ffd166", color: "#212529", fontWeight: 700 }}>{cta}</div>
        <div style={{ marginTop: 30 }}>
          <span style={{ fontSize: 22, color: "rgba(255,255,255,0.4)", letterSpacing: 6 }}>{siteName}</span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 460, top: 100, width: 3, height: 300, background: "rgba(255,209,102,0.2)" }} />
    </div>
  );
}

/* ═══════════ TEMPLATES 21-30: 10 UNIQUE ARCHETYPES ═══════════ */

/* 21: E — STACKED BLOCKS — Purple + Lavender */
export function Template21({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#5b2c6f" }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: 1000, height: 120, background: "#7d3c98", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 22, color: "#d7bde2", letterSpacing: 12, fontWeight: 700 }}>INSPIRATION</span>
      </div>
      <div style={{ position: "absolute", top: 120, left: 0, width: 1000, height: 700 }}>
        <img src={image} onError={imgErr} style={{ width: 1000, height: 700, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", top: 820, left: 0, width: 1000, height: 680, background: "#5b2c6f", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 80px" }}>
        <h1 style={{ fontSize: 68, lineHeight: 1.08, color: "#d7bde2", fontWeight: 900, textAlign: "center" }}>{title}</h1>
        <div style={{ marginTop: 36, background: "#d7bde2", padding: "16px 64px" }}>
          <span style={{ fontSize: 30, color: "#5b2c6f", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 16, color: "rgba(215,189,226,0.5)", letterSpacing: 8, marginTop: 24 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 22: F — SIDE BANNER — Navy + Powder Blue */
export function Template22({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#154360" }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: 140, height: 1500, background: "#1a5276", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 20, color: "#85c1e9", letterSpacing: 10, fontWeight: 700, transform: "rotate(-90deg)", whiteSpace: "nowrap" }}>DISCOVER</span>
      </div>
      <img src={image} onError={imgErr} style={{ position: "absolute", top: 0, left: 140, width: 860, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", bottom: 0, left: 140, width: 860, height: 480, background: "linear-gradient(to top, rgba(21,67,96,0.95), transparent)" }} />
      <div style={{ position: "absolute", bottom: 80, left: 200, right: 60 }}>
        <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#85c1e9", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#85c1e9", padding: "14px 56px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#154360", fontWeight: 700 }}>{cta}</span>
        </div>
        <div style={{ marginTop: 20 }}>
          <span style={{ fontSize: 16, color: "rgba(133,193,233,0.5)", letterSpacing: 8 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

/* 23: G — POLAROID STACK — Deep Purple + Yellow */
export function Template23({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#6c3483" }}>
      <div style={{ position: "absolute", top: 120, left: 160, width: 700, height: 820, background: "#fff", padding: "30px 30px 160px", transform: "rotate(-3deg)", boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}>
        <img src={image} onError={imgErr} style={{ width: 640, height: 580, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", bottom: 200, left: 0, width: 1000, textAlign: "center", padding: "0 100px" }}>
        <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#f9e79f", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#f9e79f", padding: "14px 60px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#6c3483", fontWeight: 700 }}>{cta}</span>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 60, left: 0, width: 1000, textAlign: "center" }}>
        <span style={{ fontSize: 16, color: "rgba(249,231,159,0.5)", letterSpacing: 8 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 24: H — WINDOW CUTOUT — Emerald + Mint */
export function Template24({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0e6655" }}>
      <div style={{ position: "absolute", top: 200, left: 200, width: 600, height: 600, borderRadius: 600, overflow: "hidden", boxShadow: "inset 0 0 60px rgba(0,0,0,0.3)" }}>
        <img src={image} onError={imgErr} style={{ width: 600, height: 600, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", top: 185, left: 185, width: 630, height: 630, borderRadius: 630, border: "4px solid rgba(163,228,215,0.3)" }} />
      <div style={{ position: "absolute", top: 60, left: 0, width: 1000, textAlign: "center" }}>
        <span style={{ fontSize: 22, color: "#a3e4d7", letterSpacing: 12, fontWeight: 700 }}>ESSENTIAL</span>
      </div>
      <div style={{ position: "absolute", bottom: 180, left: 0, width: 1000, textAlign: "center", padding: "0 80px" }}>
        <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#a3e4d7", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#a3e4d7", padding: "14px 60px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#0e6655", fontWeight: 700 }}>{cta}</span>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 60, left: 0, width: 1000, textAlign: "center" }}>
        <span style={{ fontSize: 16, color: "rgba(163,228,215,0.5)", letterSpacing: 8 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 25: I — ASYMMETRIC OFFSET — Dark Purple + Orchid */
export function Template25({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1a1a2e" }}>
      <div style={{ position: "absolute", top: 80, right: 60, width: 650, height: 800, overflow: "hidden" }}>
        <img src={image} onError={imgErr} style={{ width: 650, height: 800, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", top: 560, left: 60, width: 500, background: "rgba(26,26,46,0.92)", padding: "50px 40px" }}>
        <span style={{ fontSize: 20, color: "#c39bd3", letterSpacing: 10, fontWeight: 700 }}>HIGHLIGHTS</span>
        <h1 style={{ fontSize: 62, lineHeight: 1.08, color: "#c39bd3", fontWeight: 900, marginTop: 20 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#c39bd3", padding: "14px 50px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#1a1a2e", fontWeight: 700 }}>{cta}</span>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 60, left: 60 }}>
        <span style={{ fontSize: 16, color: "rgba(195,155,211,0.5)", letterSpacing: 8 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 26: J — GRADIENT WASH — Rust + Khaki */
export function Template26({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#6e2c00" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", width: 1000, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(110,44,0,0.95) 0%, rgba(110,44,0,0.6) 40%, rgba(110,44,0,0.2) 70%, transparent 100%)" }} />
      <div style={{ position: "absolute", bottom: 100, left: 80, right: 80 }}>
        <span style={{ fontSize: 20, color: "#f0e68c", letterSpacing: 10, fontWeight: 700 }}>ARTISAN</span>
        <h1 style={{ fontSize: 70, lineHeight: 1.08, color: "#f0e68c", fontWeight: 900, marginTop: 20 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#f0e68c", padding: "14px 60px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#6e2c00", fontWeight: 700 }}>{cta}</span>
        </div>
        <div style={{ marginTop: 20 }}>
          <span style={{ fontSize: 16, color: "rgba(240,230,140,0.5)", letterSpacing: 8 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

/* 27: A — HORIZONTAL SPLIT — Teal + Ice */
export function Template27({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1a5276" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", top: 0, left: 0, width: 1000, height: 850, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", top: 850, left: 0, width: 1000, height: 650, background: "#1a5276", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "0 80px" }}>
        <span style={{ fontSize: 20, color: "#aed6f1", letterSpacing: 10, fontWeight: 700, marginBottom: 20 }}>COLLECTION</span>
        <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#aed6f1", fontWeight: 900, textAlign: "center" }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#aed6f1", padding: "14px 60px" }}>
          <span style={{ fontSize: 28, color: "#1a5276", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 16, color: "rgba(174,214,241,0.5)", letterSpacing: 8, marginTop: 20 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 28: B — VERTICAL SPLIT — Maroon + Peach */
export function Template28({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#78281f" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", top: 0, right: 0, width: 500, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", top: 0, left: 0, width: 500, height: 1500, background: "#78281f", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 50px" }}>
        <span style={{ fontSize: 20, color: "#f5b7b1", letterSpacing: 10, fontWeight: 700, marginBottom: 30 }}>PREMIUM</span>
        <h1 style={{ fontSize: 64, lineHeight: 1.08, color: "#f5b7b1", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 40, background: "#f5b7b1", padding: "16px 48px", alignSelf: "flex-start" }}>
          <span style={{ fontSize: 28, color: "#78281f", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 16, color: "rgba(245,183,177,0.5)", letterSpacing: 8, marginTop: 30 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 29: C — FLOATING CARD — Forest + Mint */
export function Template29({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1d8348" }}>
      <img src={image} onError={imgErr} style={{ position: "absolute", width: 1000, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.3)" }} />
      <div style={{ position: "absolute", bottom: 120, left: 80, right: 80, background: "rgba(29,131,72,0.9)", padding: "50px 50px", textAlign: "center" }}>
        <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#eafaf1", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#eafaf1", padding: "14px 56px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#1d8348", fontWeight: 700 }}>{cta}</span>
        </div>
        <div style={{ marginTop: 18 }}>
          <span style={{ fontSize: 16, color: "rgba(234,250,241,0.5)", letterSpacing: 8 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

/* 30: D — FRAME IN FRAME — Slate + Silver */
export function Template30({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#2e4053" }}>
      <div style={{ position: "absolute", top: 80, left: 80, right: 80, bottom: 500, border: "14px solid #d5dbdb", padding: 16 }}>
        <img src={image} onError={imgErr} style={{ width: "100%", height: "100%", objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 480, background: "#2e4053", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 80px" }}>
        <span style={{ fontSize: 20, color: "#d5dbdb", letterSpacing: 10, fontWeight: 700, marginBottom: 20 }}>SELECTED</span>
        <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#d5dbdb", fontWeight: 900, textAlign: "center" }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#d5dbdb", padding: "14px 60px" }}>
          <span style={{ fontSize: 28, color: "#2e4053", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 16, color: "rgba(213,219,219,0.5)", letterSpacing: 8, marginTop: 20 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* ═══════════ TEMPLATES 31-35: BOLD TYPOGRAPHY ═══════════ */

/* 31: E — STACKED BLOCKS — Deep Navy + Lavender */
export function Template31({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0a2647" }}>
      <div style={{ position: "absolute", top: 0, left: 0, width: 1000, height: 100, background: "#0d2f5e", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 20, color: "#e8daef", letterSpacing: 12, fontWeight: 700 }}>FEATURED</span>
      </div>
      <div style={{ position: "absolute", top: 100, left: 0, width: 1000, height: 720 }}>
        <img src={image} onError={imgErr} style={{ width: 1000, height: 720, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", top: 820, left: 0, width: 1000, height: 680, background: "#0a2647", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 80px" }}>
        <h1 style={{ fontSize: 68, lineHeight: 1.08, color: "#e8daef", fontWeight: 900, textAlign: "center" }}>{title}</h1>
        <div style={{ marginTop: 36, background: "#e8daef", padding: "16px 64px" }}>
          <span style={{ fontSize: 30, color: "#0a2647", fontWeight: 700 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 16, color: "rgba(232,218,239,0.5)", letterSpacing: 8, marginTop: 24 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 32: F — SIDE BANNER — Crimson + Cream */
export function Template32({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#7b241c" }}>
      <div style={{ position: "absolute", top: 0, right: 0, width: 140, height: 1500, background: "#922b21", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 18, color: "#fdebd0", letterSpacing: 10, fontWeight: 700, transform: "rotate(90deg)", whiteSpace: "nowrap" }}>HANDCRAFTED</span>
      </div>
      <img src={image} onError={imgErr} style={{ position: "absolute", top: 0, left: 0, width: 860, height: 1500, objectFit: "cover" }} alt="" />
      <div style={{ position: "absolute", bottom: 0, left: 0, width: 860, height: 500, background: "linear-gradient(to top, rgba(123,36,28,0.95), transparent)" }} />
      <div style={{ position: "absolute", bottom: 80, left: 60, right: 200 }}>
        <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#fdebd0", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#fdebd0", padding: "14px 56px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#7b241c", fontWeight: 700 }}>{cta}</span>
        </div>
        <div style={{ marginTop: 20 }}>
          <span style={{ fontSize: 16, color: "rgba(253,235,208,0.5)", letterSpacing: 8 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}

/* 33: G — POLAROID STACK — Charcoal + Lime */
export function Template33({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1b2631" }}>
      <div style={{ position: "absolute", top: 100, left: 180, width: 680, height: 800, background: "#fff", padding: "30px 30px 150px", transform: "rotate(2deg)", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
        <img src={image} onError={imgErr} style={{ width: 620, height: 570, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", bottom: 220, left: 0, width: 1000, textAlign: "center", padding: "0 100px" }}>
        <span style={{ fontSize: 20, color: "#abebc6", letterSpacing: 10, fontWeight: 700, marginBottom: 16, display: "block" }}>GUIDE</span>
        <h1 style={{ fontSize: 64, lineHeight: 1.08, color: "#abebc6", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#abebc6", padding: "14px 60px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#1b2631", fontWeight: 700 }}>{cta}</span>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 60, left: 0, width: 1000, textAlign: "center" }}>
        <span style={{ fontSize: 16, color: "rgba(171,235,198,0.5)", letterSpacing: 8 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 34: H — WINDOW CUTOUT — Amethyst + Gold */
export function Template34({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#4a235a" }}>
      <div style={{ position: "absolute", top: 180, left: 200, width: 600, height: 600, borderRadius: "300px 300px 20px 20px", overflow: "hidden", boxShadow: "inset 0 0 50px rgba(0,0,0,0.3)" }}>
        <img src={image} onError={imgErr} style={{ width: 600, height: 600, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", top: 165, left: 185, width: 630, height: 630, borderRadius: "315px 315px 25px 25px", border: "4px solid rgba(244,208,63,0.3)" }} />
      <div style={{ position: "absolute", top: 60, left: 0, width: 1000, textAlign: "center" }}>
        <span style={{ fontSize: 22, color: "#f4d03f", letterSpacing: 12, fontWeight: 700 }}>TRENDING</span>
      </div>
      <div style={{ position: "absolute", bottom: 180, left: 0, width: 1000, textAlign: "center", padding: "0 80px" }}>
        <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#f4d03f", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#f4d03f", padding: "14px 60px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#4a235a", fontWeight: 700 }}>{cta}</span>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 60, left: 0, width: 1000, textAlign: "center" }}>
        <span style={{ fontSize: 16, color: "rgba(244,208,63,0.5)", letterSpacing: 8 }}>{siteName}</span>
      </div>
    </div>
  );
}

/* 35: I — ASYMMETRIC OFFSET — Forest + Gold */
export function Template35({ title, image, cta, siteName }: PinTemplateProps) {
  return (
    <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0b5345" }}>
      <div style={{ position: "absolute", top: 60, left: 60, width: 620, height: 780, overflow: "hidden" }}>
        <img src={image} onError={imgErr} style={{ width: 620, height: 780, objectFit: "cover" }} alt="" />
      </div>
      <div style={{ position: "absolute", top: 520, right: 60, width: 440, background: "rgba(11,83,69,0.92)", padding: "50px 40px" }}>
        <h1 style={{ fontSize: 62, lineHeight: 1.08, color: "#f7dc6f", fontWeight: 900 }}>{title}</h1>
        <div style={{ marginTop: 30, background: "#f7dc6f", padding: "14px 50px", display: "inline-block" }}>
          <span style={{ fontSize: 28, color: "#0b5345", fontWeight: 700 }}>{cta}</span>
        </div>
        <div style={{ marginTop: 20 }}>
          <span style={{ fontSize: 16, color: "rgba(247,220,111,0.5)", letterSpacing: 8 }}>{siteName}</span>
        </div>
      </div>
    </div>
  );
}
