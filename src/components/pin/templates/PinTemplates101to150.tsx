import React from "react";
import type { PinTemplateProps } from "./types";

const imgErr = (e: React.SyntheticEvent<HTMLImageElement>) => {
  (e.target as HTMLImageElement).style.opacity = "0";
};

/* ─── 101 ─── Retro Poster: Midnight Blue + Coral */
export const Template101: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1e3a5f" }}>
    <div style={{ position: "absolute", inset: 0, background: "repeating-conic-gradient(rgba(255,255,255,0.03) 0deg 10deg, transparent 10deg 20deg)" }} />
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontSize: 20, color: "#ff6b6b", letterSpacing: 10, fontWeight: 700 }}>FEATURED</span>
      <div style={{ width: 580, height: 580, borderRadius: 580, overflow: "hidden", border: "10px solid #ff6b6b", marginTop: 24, boxShadow: "0 10px 40px rgba(0,0,0,0.25)" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: 580, height: 580, objectFit: "cover" }} />
      </div>
      <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#ff6b6b", fontWeight: 900, textAlign: "center", padding: "0 80px", marginTop: 28 }}>{title}</h1>
      <div style={{ marginTop: 24, background: "#ff6b6b", padding: "14px 60px", transform: "rotate(-1deg)" }}>
        <span style={{ fontSize: 28, color: "#1e3a5f", fontWeight: 700 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 16, color: "#ff6b6b", letterSpacing: 8, marginTop: 20 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 102 ─── Retro Poster: Charcoal + Gold */
export const Template102: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#2d3436" }}>
    <div style={{ position: "absolute", inset: 0, background: "repeating-conic-gradient(rgba(255,255,255,0.03) 0deg 12deg, transparent 12deg 24deg)" }} />
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontSize: 20, color: "#fdcb6e", letterSpacing: 10, fontWeight: 700 }}>EXCLUSIVE</span>
      <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#fdcb6e", fontWeight: 900, textAlign: "center", padding: "0 80px", marginTop: 20 }}>{title}</h1>
      <div style={{ width: 580, height: 580, borderRadius: 40, overflow: "hidden", border: "10px solid #fdcb6e", marginTop: 30, boxShadow: "0 10px 40px rgba(0,0,0,0.3)" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: 580, height: 580, objectFit: "cover" }} />
      </div>
      <div style={{ marginTop: 28, background: "#fdcb6e", padding: "14px 60px", transform: "rotate(1deg)" }}>
        <span style={{ fontSize: 28, color: "#2d3436", fontWeight: 700 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 16, color: "#fdcb6e", letterSpacing: 8, marginTop: 20 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 103 ─── Retro Poster: Deep Blue + Amber */
export const Template103: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#0a3d62" }}>
    <div style={{ position: "absolute", inset: 0, background: "repeating-conic-gradient(rgba(255,255,255,0.03) 0deg 14deg, transparent 14deg 28deg)" }} />
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontSize: 20, color: "#f6b93b", letterSpacing: 10, fontWeight: 700 }}>CLASSIC</span>
      <div style={{ width: 580, height: 580, borderRadius: "290px 290px 20px 20px", overflow: "hidden", border: "10px solid #f6b93b", marginTop: 24, boxShadow: "0 10px 40px rgba(0,0,0,0.25)" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: 580, height: 580, objectFit: "cover" }} />
      </div>
      <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#f6b93b", fontWeight: 900, textAlign: "center", padding: "0 80px", marginTop: 28 }}>{title}</h1>
      <div style={{ marginTop: 24, background: "#f6b93b", padding: "14px 60px", transform: "rotate(-2deg)" }}>
        <span style={{ fontSize: 28, color: "#0a3d62", fontWeight: 700 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 16, color: "#f6b93b", letterSpacing: 8, marginTop: 20 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 104 ─── Diagonal split */
export const Template104: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#4a0e4e" }}>
    <div style={{ position: "absolute", top: 0, right: 0, width: 1000, height: 1500, clipPath: "polygon(35% 0, 100% 0, 100% 100%, 0% 100%)" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 1000, height: 1500, objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 0, left: 0, width: 1000, height: 1500, clipPath: "polygon(0 0, 40% 0, 5% 100%, 0 100%)", background: "linear-gradient(180deg, #4a0e4e 0%, #2c003e 100%)" }} />
    <div style={{ position: "absolute", top: 200, left: 60, width: 380 }}>
      <div style={{ color: "#e056a0", marginBottom: 20 }}>{siteName}</div>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 40, width: 0, height: 0, borderLeft: "30px solid transparent", borderRight: "30px solid transparent", borderBottom: "30px solid #e056a0" }} />
      <div style={{ marginTop: 30, padding: "16px 44px", background: "#e056a0", color: "#fff", display: "inline-block" }}>{cta}</div>
    </div>
  </div>
);

/* ─── 105 ─── Retro Poster: Indigo + Honey */
export const Template105: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "#1b1b2f" }}>
    <div style={{ position: "absolute", inset: 0, background: "repeating-conic-gradient(rgba(255,255,255,0.03) 0deg 9deg, transparent 9deg 18deg)" }} />
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontSize: 20, color: "#e2c044", letterSpacing: 10, fontWeight: 700 }}>SPOTLIGHT</span>
      <div style={{ width: 560, height: 560, clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)", overflow: "hidden", marginTop: 24 }}>
        <img src={image} onError={imgErr} alt="" style={{ width: 560, height: 560, objectFit: "cover" }} />
      </div>
      <h1 style={{ fontSize: 66, lineHeight: 1.08, color: "#e2c044", fontWeight: 900, textAlign: "center", padding: "0 80px", marginTop: 28 }}>{title}</h1>
      <div style={{ marginTop: 24, background: "#e2c044", padding: "14px 60px" }}>
        <span style={{ fontSize: 28, color: "#1b1b2f", fontWeight: 700 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 16, color: "#e2c044", letterSpacing: 8, marginTop: 20 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 106 ─── Image bottom 65%, text top, accent sidebar strip */
export const Template106: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#2c3e50" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 8, height: 1500, background: "#e74c3c" }} />
    <div style={{ position: "absolute", top: 80, left: 70, width: 800 }}>
      <div style={{ color: "#e74c3c", marginBottom: 20 }}>{siteName}</div>
      <h1 style={{ color: "#ecf0f1", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 30, padding: "16px 44px", background: "#e74c3c", color: "#fff", display: "inline-block", borderRadius: 6 }}>{cta}</div>
    </div>
    <img src={image} onError={imgErr} alt="" style={{ position: "absolute", bottom: 0, left: 0, width: 1000, height: 975, objectFit: "cover" }} />
  </div>
);

/* ─── 107 ─── Circle image top-left + text right */
export const Template107: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#1e272e" }}>
    <div style={{ position: "absolute", top: 150, left: 60, width: 500, height: 500, borderRadius: "50%", overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 500, height: 500, objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 140, left: 50, width: 520, height: 520, borderRadius: "50%", border: "3px dashed rgba(255,255,255,0.2)" }} />
    <div style={{ position: "absolute", top: 250, left: 600, width: 350 }}>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
    </div>
    <div style={{ position: "absolute", bottom: 350, left: 0, width: 1000, textAlign: "center" }}>
      <div style={{ padding: "18px 55px", background: "#00d2d3", color: "#1e272e", display: "inline-block", borderRadius: 50 }}>{cta}</div>
    </div>
    <div style={{ position: "absolute", bottom: 60, left: 0, width: 1000, textAlign: "center", color: "rgba(255,255,255,0.4)" }}>{siteName}</div>
  </div>
);

/* ─── 108 ─── 3 horizontal strips */
export const Template108: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#2f3542" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: 1000, height: 400, background: "#ff6348", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "0 80px" }}>
      <h1 style={{ color: "#fff", margin: 0, textAlign: "center" }}>{title}</h1>
      <div style={{ marginTop: 10, color: "rgba(255,255,255,0.7)" }}>{siteName}</div>
    </div>
    <div style={{ position: "absolute", top: 400, left: 0, width: 1000, height: 8, background: "#ffa502" }} />
    <img src={image} onError={imgErr} alt="" style={{ position: "absolute", top: 408, left: 0, width: 1000, height: 700, objectFit: "cover" }} />
    <div style={{ position: "absolute", top: 1108, left: 0, width: 1000, height: 8, background: "#ffa502" }} />
    <div style={{ position: "absolute", bottom: 0, left: 0, width: 1000, height: 384, background: "#2f3542", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <div style={{ padding: "20px 70px", background: "#ffa502", color: "#2f3542", borderRadius: 8 }}>{cta}</div>
    </div>
  </div>
);

/* ─── 109 ─── Polaroid-style centered card */
export const Template109: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#485460" }}>
    <div style={{ position: "absolute", top: 200, left: 170, width: 660, background: "#fff", padding: "30px 30px 120px", transform: "rotate(-2deg)", boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 600, height: 500, objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 175, left: 430, width: 140, height: 40, background: "rgba(255,255,255,0.3)", transform: "rotate(-2deg)" }} />
    <div style={{ position: "absolute", top: 920, left: 0, width: 1000, textAlign: "center", padding: "0 100px" }}>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 40, padding: "16px 50px", border: "3px solid #fff", color: "#fff", display: "inline-block", borderRadius: 50 }}>{cta}</div>
    </div>
    <div style={{ position: "absolute", bottom: 50, left: 0, width: 1000, textAlign: "center", color: "rgba(255,255,255,0.4)" }}>{siteName}</div>
  </div>
);

/* ─── 110 ─── Right 40% vertical panel + left image */
export const Template110: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#2d3436" }}>
    <img src={image} onError={imgErr} alt="" style={{ position: "absolute", left: 0, top: 0, width: 600, height: 1500, objectFit: "cover" }} />
    <div style={{ position: "absolute", right: 0, top: 0, width: 400, height: 1500, background: "#6c5ce7", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "60px 40px" }}>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 30, padding: "16px 40px", background: "#fff", color: "#6c5ce7", display: "inline-block", textAlign: "center", borderRadius: 6 }}>{cta}</div>
      <div style={{ marginTop: 20, color: "rgba(255,255,255,0.6)" }}>{siteName}</div>
      <div style={{ marginTop: 10, width: 100, height: 3, background: "rgba(255,255,255,0.4)" }} />
    </div>
  </div>
);

/* ─── 111 ─── Diamond-shaped image center */
export const Template111: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#1a1a2e" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: 0, height: 0, borderTop: "120px solid #16213e", borderRight: "120px solid transparent" }} />
    <div style={{ position: "absolute", top: 0, right: 0, width: 0, height: 0, borderTop: "120px solid #16213e", borderLeft: "120px solid transparent" }} />
    <div style={{ position: "absolute", top: 100, left: 0, width: 1000, textAlign: "center", padding: "0 80px" }}>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
    </div>
    <div style={{ position: "absolute", top: 450, left: 250, width: 500, height: 500, transform: "rotate(45deg)", overflow: "hidden", borderRadius: 20 }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 710, height: 710, objectFit: "cover", transform: "rotate(-45deg) translate(-105px, -105px)" }} />
    </div>
    <div style={{ position: "absolute", bottom: 250, left: 0, width: 1000, textAlign: "center" }}>
      <div style={{ padding: "18px 60px", background: "#0f3460", color: "#e94560", display: "inline-block", borderRadius: 8, border: "2px solid #e94560" }}>{cta}</div>
    </div>
    <div style={{ position: "absolute", bottom: 60, left: 0, width: 1000, textAlign: "center", color: "rgba(255,255,255,0.4)" }}>{siteName}</div>
  </div>
);

/* ─── 112 ─── Image top banner + large text below */
export const Template112: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#0b0b0b" }}>
    <img src={image} onError={imgErr} alt="" style={{ width: 1000, height: 550, objectFit: "cover" }} />
    <div style={{ position: "absolute", top: 500, left: 0, width: 1000, height: 100, background: "linear-gradient(to bottom, transparent, #0b0b0b)" }} />
    <div style={{ position: "absolute", top: 620, left: 60, right: 60 }}>
      <h1 style={{ color: "#f5c518", margin: 0, lineHeight: "1.1" }}>{title}</h1>
      <div style={{ marginTop: 50, padding: "18px 50px", background: "#f5c518", color: "#0b0b0b", display: "inline-block", borderRadius: 4 }}>{cta}</div>
    </div>
    <div style={{ position: "absolute", bottom: 50, right: 60, color: "rgba(255,255,255,0.3)" }}>{siteName}</div>
  </div>
);

/* ─── 113 ─── Offset overlapping image + text card with shadow */
export const Template113: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#2c3a47" }}>
    <div style={{ position: "absolute", top: 120, left: 250, width: 700, height: 800, borderRadius: 16, overflow: "hidden", boxShadow: "20px 20px 60px rgba(0,0,0,0.5)" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 700, height: 800, objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 700, left: 50, width: 550, background: "#fff", borderRadius: 16, padding: "50px 40px", boxShadow: "10px 10px 40px rgba(0,0,0,0.3)" }}>
      <h1 style={{ color: "#2c3a47", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 30, padding: "14px 40px", background: "#e55039", color: "#fff", display: "inline-block", borderRadius: 50 }}>{cta}</div>
      <div style={{ marginTop: 20, color: "#999" }}>{siteName}</div>
    </div>
  </div>
);

/* ─── 114 ─── Split vertical 50/50 */
export const Template114: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", display: "flex" }}>
    <div style={{ width: 500, height: 1500, background: "#1B3C59", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "60px 40px" }}>
      <div style={{ width: 60, height: 3, background: "#F39C12", marginBottom: 20 }} />
      <div style={{ width: 200, height: 2, background: "rgba(255,255,255,0.15)", marginBottom: 20 }} />
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 30, padding: "14px 36px", border: "2px solid #F39C12", color: "#F39C12", display: "inline-block", textAlign: "center" }}>{cta}</div>
      <div style={{ marginTop: 20, color: "rgba(255,255,255,0.4)" }}>{siteName}</div>
    </div>
    <img src={image} onError={imgErr} alt="" style={{ width: 500, height: 1500, objectFit: "cover" }} />
  </div>
);

/* ─── 115 ─── Full image + floating frosted pill */
export const Template115: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#222" }}>
    <img src={image} onError={imgErr} alt="" style={{ width: 1000, height: 1500, objectFit: "cover", position: "absolute", top: 0, left: 0 }} />
    <div style={{ position: "absolute", top: 0, left: 0, width: 1000, height: 1500, background: "rgba(0,0,0,0.25)" }} />
    <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 750, background: "rgba(255,255,255,0.15)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", borderRadius: 30, padding: "60px 50px", textAlign: "center" }}>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 35, padding: "16px 50px", background: "#fff", color: "#333", display: "inline-block", borderRadius: 50 }}>{cta}</div>
      <div style={{ marginTop: 20, color: "rgba(255,255,255,0.7)" }}>{siteName}</div>
    </div>
  </div>
);

/* ─── 116 ─── Staggered blocks */
export const Template116: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#1c2833" }}>
    <div style={{ position: "absolute", top: 0, right: 0, width: 700, height: 750, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 700, height: 750, objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 750, left: 0, width: 700, height: 750, background: "#d4ac0d", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 60px" }}>
      <h1 style={{ color: "#1c2833", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 30, padding: "16px 50px", background: "#1c2833", color: "#d4ac0d", display: "inline-block", borderRadius: 6, alignSelf: "flex-start" }}>{cta}</div>
    </div>
    <div style={{ position: "absolute", top: 700, right: 650, width: 100, height: 100, background: "#d4ac0d" }} />
    <div style={{ position: "absolute", bottom: 40, right: 40, color: "rgba(255,255,255,0.3)" }}>{siteName}</div>
  </div>
);

/* ─── 117 ─── Tall narrow image center + text wraps */
export const Template117: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#2c2c54" }}>
    <div style={{ position: "absolute", left: 295, top: 0, width: 3, height: 1500, background: "rgba(255,255,255,0.08)" }} />
    <div style={{ position: "absolute", left: 702, top: 0, width: 3, height: 1500, background: "rgba(255,255,255,0.08)" }} />
    <div style={{ position: "absolute", top: 150, left: 300, width: 400, height: 1200, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 400, height: 1200, objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 300, left: 40, width: 220 }}>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
    </div>
    <div style={{ position: "absolute", bottom: 300, right: 40, width: 250, textAlign: "right" }}>
      <div style={{ padding: "16px 40px", background: "#706fd3", color: "#fff", display: "inline-block", borderRadius: 50 }}>{cta}</div>
      <div style={{ marginTop: 20, color: "rgba(255,255,255,0.4)" }}>{siteName}</div>
    </div>
  </div>
);

/* ─── 118 ─── Bottom-heavy image + thin top header */
export const Template118: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#3d3d3d" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: 1000, height: 400, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "0 80px" }}>
      <h1 style={{ color: "#fff", margin: 0, textAlign: "center" }}>{title}</h1>
      <div style={{ marginTop: 20, color: "rgba(255,255,255,0.5)" }}>{siteName}</div>
    </div>
    <div style={{ position: "absolute", top: 385, left: 100, width: 800, height: 2, background: "rgba(255,255,255,0.2)" }} />
    <div style={{ position: "absolute", top: 395, left: 200, width: 600, height: 2, background: "rgba(255,255,255,0.1)" }} />
    <img src={image} onError={imgErr} alt="" style={{ position: "absolute", bottom: 0, left: 0, width: 1000, height: 1100, objectFit: "cover" }} />
    <div style={{ position: "absolute", bottom: 40, left: 0, width: 1000, textAlign: "center" }}>
      <div style={{ padding: "18px 60px", background: "rgba(0,0,0,0.6)", color: "#fff", display: "inline-block", borderRadius: 50 }}>{cta}</div>
    </div>
  </div>
);

/* ─── 119 ─── Hexagon image center */
export const Template119: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#0d1b2a" }}>
    <div style={{ position: "absolute", top: 320, left: 225, width: 550, height: 550, clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)", overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 550, height: 550, objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 310, left: 215, width: 570, height: 570, clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)", background: "transparent", border: "3px solid #1b998b" }} />
    <div style={{ position: "absolute", top: 950, left: 0, width: 1000, textAlign: "center", padding: "0 80px" }}>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 40, padding: "18px 60px", background: "#1b998b", color: "#fff", display: "inline-block", borderRadius: 6 }}>{cta}</div>
    </div>
    <div style={{ position: "absolute", bottom: 50, left: 0, width: 1000, textAlign: "center", color: "rgba(255,255,255,0.3)" }}>{siteName}</div>
  </div>
);

/* ─── 120 ─── L-shape layout */
export const Template120: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#1a1a1a" }}>
    <img src={image} onError={imgErr} alt="" style={{ position: "absolute", top: 0, left: 0, width: 1000, height: 700, objectFit: "cover" }} />
    <div style={{ position: "absolute", top: 700, right: 0, width: 450, height: 800, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 450, height: 800, objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, width: 550, height: 800, background: "#c0392b", display: "flex", flexDirection: "column", justifyContent: "center", padding: "60px" }}>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 30, padding: "16px 44px", background: "#fff", color: "#c0392b", display: "inline-block", borderRadius: 4, alignSelf: "flex-start" }}>{cta}</div>
      <div style={{ marginTop: 20, color: "rgba(255,255,255,0.6)" }}>{siteName}</div>
    </div>
    <div style={{ position: "absolute", top: 700, left: 550, width: 50, height: 50, background: "#e74c3c" }} />
  </div>
);

/* ─── 121 ─── Magazine spread */
export const Template121: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", display: "flex" }}>
    <div style={{ width: 500, height: 1500, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 500, height: 1500, objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", left: 498, top: 0, width: 4, height: 1500, background: "rgba(0,0,0,0.15)" }} />
    <div style={{ width: 500, height: 1500, background: "#fdf6ec", display: "flex", flexDirection: "column", justifyContent: "center", padding: "60px 45px" }}>
      <div style={{ color: "#8B4513", marginBottom: 20, letterSpacing: 4 }}>{siteName}</div>
      <div style={{ width: 60, height: 3, background: "#8B4513", marginBottom: 30 }} />
      <h1 style={{ color: "#2c1810", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 40, padding: "14px 40px", background: "#8B4513", color: "#fdf6ec", display: "inline-block", borderRadius: 4, alignSelf: "flex-start" }}>{cta}</div>
    </div>
  </div>
);

/* ─── 122 ─── Stamp/postage style */
export const Template122: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#344952" }}>
    <div style={{ position: "absolute", top: 200, left: 200, width: 600, height: 600, border: "8px dashed rgba(255,255,255,0.3)", padding: 20 }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 880, left: 0, width: 1000, textAlign: "center", padding: "0 100px" }}>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 40, padding: "16px 50px", background: "#e17055", color: "#fff", display: "inline-block", borderRadius: 50 }}>{cta}</div>
    </div>
    <div style={{ position: "absolute", bottom: 50, left: 0, width: 1000, textAlign: "center", color: "rgba(255,255,255,0.4)" }}>{siteName}</div>
  </div>
);

/* ─── 123 ─── Image middle band, color blocks top/bottom */
export const Template123: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: 1000, height: 500, background: "#2d132c", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "0 80px" }}>
      <h1 style={{ color: "#fff", margin: 0, textAlign: "center" }}>{title}</h1>
    </div>
    <img src={image} onError={imgErr} alt="" style={{ position: "absolute", top: 500, left: 0, width: 1000, height: 550, objectFit: "cover" }} />
    <div style={{ position: "absolute", bottom: 0, left: 0, width: 1000, height: 450, background: "#ee4540", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
      <div style={{ padding: "18px 60px", background: "#fff", color: "#ee4540", borderRadius: 8, display: "inline-block" }}>{cta}</div>
      <div style={{ marginTop: 20, color: "rgba(255,255,255,0.6)" }}>{siteName}</div>
    </div>
  </div>
);

/* ─── 124 ─── Tilted image card + straight text */
export const Template124: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#263238" }}>
    <div style={{ position: "absolute", top: 120, left: 150, width: 700, height: 650, transform: "rotate(3deg)", borderRadius: 16, overflow: "hidden", boxShadow: "0 20px 50px rgba(0,0,0,0.4)" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 700, height: 650, objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 850, left: 80, right: 80, textAlign: "center" }}>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 40, padding: "18px 50px", background: "#26de81", color: "#263238", display: "inline-block", borderRadius: 50 }}>{cta}</div>
    </div>
    <div style={{ position: "absolute", bottom: 40, left: 0, width: 1000, textAlign: "center", color: "rgba(255,255,255,0.4)" }}>{siteName}</div>
  </div>
);

/* ─── 125 ─── Circular image bottom + text top */
export const Template125: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#3c1642" }}>
    <div style={{ position: "absolute", top: 120, left: 0, width: 1000, textAlign: "center", padding: "0 80px" }}>
      <div style={{ color: "#e2b93d", marginBottom: 20 }}>{siteName}</div>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 30, padding: "16px 50px", background: "#e2b93d", color: "#3c1642", display: "inline-block", borderRadius: 50 }}>{cta}</div>
    </div>
    <div style={{ position: "absolute", top: 780, left: 200, width: 600, height: 30, borderRadius: "0 0 300px 300px", border: "3px solid rgba(255,255,255,0.15)", borderTop: "none" }} />
    <div style={{ position: "absolute", bottom: 150, left: 200, width: 600, height: 600, borderRadius: "50%", overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 600, height: 600, objectFit: "cover" }} />
    </div>
  </div>
);

/* ─── 126 ─── Filmstrip layout */
export const Template126: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#1a1a1a" }}>
    {[...Array(10)].map((_, i) => (
      <React.Fragment key={i}>
        <div style={{ position: "absolute", top: 200 + i * 100, left: 30, width: 30, height: 20, borderRadius: 4, background: "#333" }} />
        <div style={{ position: "absolute", top: 200 + i * 100, right: 30, width: 30, height: 20, borderRadius: 4, background: "#333" }} />
      </React.Fragment>
    ))}
    <div style={{ position: "absolute", top: 60, left: 0, width: 1000, textAlign: "center", color: "rgba(255,255,255,0.4)" }}>{siteName}</div>
    {[0, 1, 2].map(i => (
      <div key={i} style={{ position: "absolute", top: 200 + i * 340, left: 100, width: 800, height: 300, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: 800, height: 300, objectFit: "cover" }} />
      </div>
    ))}
    <div style={{ position: "absolute", bottom: 200, left: 0, width: 1000, textAlign: "center", padding: "0 100px" }}>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 30, padding: "16px 50px", border: "2px solid #e74c3c", color: "#e74c3c", display: "inline-block", borderRadius: 4 }}>{cta}</div>
    </div>
  </div>
);

/* ─── 127 ─── Full bleed + giant text overlay */
export const Template127: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#111" }}>
    <img src={image} onError={imgErr} alt="" style={{ width: 1000, height: 1500, objectFit: "cover", position: "absolute", top: 0, left: 0 }} />
    <div style={{ position: "absolute", top: 0, left: 0, width: 1000, height: 1500, background: "rgba(0,0,0,0.4)" }} />
    <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 900, textAlign: "center" }}>
      <h1 style={{ color: "#fff", margin: 0, textShadow: "0 4px 30px rgba(0,0,0,0.8)" }}>{title}</h1>
    </div>
    <div style={{ position: "absolute", bottom: 120, left: 0, width: 1000, textAlign: "center" }}>
      <div style={{ padding: "20px 70px", background: "#ff6b6b", color: "#fff", display: "inline-block", borderRadius: 50, boxShadow: "0 8px 30px rgba(255,107,107,0.4)" }}>{cta}</div>
    </div>
    <div style={{ position: "absolute", top: 50, left: 0, width: 1000, textAlign: "center", color: "rgba(255,255,255,0.6)" }}>{siteName}</div>
  </div>
);

/* ─── 128 ─── Asymmetric grid (2 image panels) */
export const Template128: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#212121" }}>
    <div style={{ position: "absolute", top: 60, left: 60, width: 580, height: 900, overflow: "hidden", borderRadius: 8 }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 580, height: 900, objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 300, right: 60, width: 300, height: 400, overflow: "hidden", borderRadius: 8 }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 300, height: 400, objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 60, left: 655, width: 2, height: 900, background: "rgba(255,255,255,0.1)" }} />
    <div style={{ position: "absolute", top: 1050, left: 60, right: 60, textAlign: "center" }}>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 30, padding: "16px 50px", background: "#00b894", color: "#fff", display: "inline-block", borderRadius: 6 }}>{cta}</div>
      <div style={{ marginTop: 20, color: "rgba(255,255,255,0.4)" }}>{siteName}</div>
    </div>
  </div>
);

/* ─── 129 ─── Vertical split 3 columns */
export const Template129: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", display: "flex" }}>
    <div style={{ width: 250, height: 1500, background: "#2c3e50", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ transform: "rotate(-90deg)", whiteSpace: "nowrap", color: "#fff" }}>
        <h1 style={{ margin: 0 }}>{title}</h1>
      </div>
    </div>
    <div style={{ width: 500, height: 1500, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 500, height: 1500, objectFit: "cover" }} />
    </div>
    <div style={{ width: 250, height: 1500, background: "#e67e22", display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center", padding: "60px 20px" }}>
      <div style={{ padding: "16px 30px", background: "#2c3e50", color: "#fff", borderRadius: 6, textAlign: "center" }}>{cta}</div>
      <div style={{ marginTop: 20, color: "rgba(255,255,255,0.7)", textAlign: "center" }}>{siteName}</div>
    </div>
  </div>
);

/* ─── 130 ─── Rounded rectangle window, offset right */
export const Template130: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#1a1a2e" }}>
    <div style={{ position: "absolute", top: 40, left: 40, width: 60, height: 60, borderTop: "4px solid #eaf2ef", borderLeft: "4px solid #eaf2ef" }} />
    <div style={{ position: "absolute", bottom: 40, right: 40, width: 60, height: 60, borderBottom: "4px solid #eaf2ef", borderRight: "4px solid #eaf2ef" }} />
    <div style={{ position: "absolute", top: 200, left: 50, width: 500 }}>
      <div style={{ color: "#a29bfe", marginBottom: 20 }}>{siteName}</div>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 30, padding: "16px 44px", background: "#a29bfe", color: "#1a1a2e", display: "inline-block", borderRadius: 50 }}>{cta}</div>
    </div>
    <div style={{ position: "absolute", top: 350, right: 50, width: 650, height: 750, borderRadius: 30, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 650, height: 750, objectFit: "cover" }} />
    </div>
  </div>
);

/* ─── 131 ─── Wave bottom edge on image */
export const Template131: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#2d3436" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: 1000, height: 850 }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 1000, height: 850, objectFit: "cover" }} />
    </div>
    <svg style={{ position: "absolute", top: 750, left: 0 }} width="1000" height="150" viewBox="0 0 1000 150">
      <path d="M0,0 C250,150 750,0 1000,100 L1000,150 L0,150 Z" fill="#2d3436" />
    </svg>
    <div style={{ position: "absolute", top: 900, left: 0, width: 1000, textAlign: "center", padding: "0 80px" }}>
      <h1 style={{ color: "#dfe6e9", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 40, padding: "18px 60px", background: "#74b9ff", color: "#2d3436", display: "inline-block", borderRadius: 50 }}>{cta}</div>
      <div style={{ marginTop: 20, color: "rgba(255,255,255,0.4)" }}>{siteName}</div>
    </div>
  </div>
);

/* ─── 132 ─── Bordered showcase (thick frame) */
export const Template132: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#1e3799" }}>
    <div style={{ position: "absolute", top: 180, left: 150, width: 700, height: 700, border: "15px solid rgba(255,255,255,0.3)", borderRadius: 10 }}>
      <div style={{ position: "absolute", top: -5, left: -5, right: -5, bottom: -5, border: "3px solid rgba(255,255,255,0.15)", borderRadius: 14 }} />
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 2 }} />
    </div>
    <div style={{ position: "absolute", top: 960, left: 0, width: 1000, textAlign: "center", padding: "0 100px" }}>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 35, padding: "16px 50px", background: "#f39c12", color: "#1e3799", display: "inline-block", borderRadius: 6 }}>{cta}</div>
    </div>
    <div style={{ position: "absolute", bottom: 50, left: 0, width: 1000, textAlign: "center", color: "rgba(255,255,255,0.4)" }}>{siteName}</div>
  </div>
);

/* ─── 133 ─── Diagonal bands */
export const Template133: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#2f3640" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: 1000, height: 1500, clipPath: "polygon(0 20%, 100% 0%, 100% 60%, 0 80%)", overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 1000, height: 1500, objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 0, left: 0, width: 1000, height: 300, background: "linear-gradient(135deg, #e84118 0%, #e84118 100%)", clipPath: "polygon(0 0, 100% 0, 100% 15%, 0 35%)" }} />
    <div style={{ position: "absolute", top: 80, left: 80 }}>
      <div style={{ color: "rgba(255,255,255,0.8)" }}>{siteName}</div>
    </div>
    <div style={{ position: "absolute", bottom: 150, left: 80, right: 80 }}>
      <h1 style={{ color: "#fff", margin: 0, textShadow: "0 2px 20px rgba(0,0,0,0.6)" }}>{title}</h1>
      <div style={{ marginTop: 30, padding: "16px 50px", background: "#e84118", color: "#fff", display: "inline-block", borderRadius: 4 }}>{cta}</div>
    </div>
  </div>
);

/* ─── 134 ─── Minimal centered (small image) */
export const Template134: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#1b1b1b" }}>
    <div style={{ position: "absolute", top: 400, left: 300, width: 400, height: 400, borderRadius: 12, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 400, height: 400, objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 860, left: 0, width: 1000, textAlign: "center", padding: "0 150px" }}>
      <h1 style={{ color: "#e0e0e0", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 40, color: "#888", textDecoration: "underline", textUnderlineOffset: 8 }}>{cta}</div>
    </div>
    <div style={{ position: "absolute", top: 80, left: 0, width: 1000, textAlign: "center", color: "#555" }}>{siteName}</div>
  </div>
);

/* ─── 135 ─── Shield/badge shape image */
export const Template135: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#1a1a2e" }}>
    <div style={{ position: "absolute", top: 150, left: 250, width: 500, height: 600, clipPath: "polygon(0 0, 100% 0, 100% 70%, 50% 100%, 0 70%)", overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 500, height: 600, objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 830, left: 0, width: 1000, textAlign: "center", padding: "0 80px" }}>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
    </div>
    <div style={{ position: "absolute", bottom: 250, left: 200, width: 600, height: 70, background: "#c0392b", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
      <div style={{ position: "absolute", left: -20, top: 0, width: 0, height: 0, borderTop: "35px solid transparent", borderBottom: "35px solid transparent", borderRight: "20px solid #c0392b" }} />
      <div style={{ position: "absolute", right: -20, top: 0, width: 0, height: 0, borderTop: "35px solid transparent", borderBottom: "35px solid transparent", borderLeft: "20px solid #c0392b" }} />
      {cta}
    </div>
    <div style={{ position: "absolute", bottom: 60, left: 0, width: 1000, textAlign: "center", color: "rgba(255,255,255,0.4)" }}>{siteName}</div>
  </div>
);

/* ─── 136 ─── Side-by-side circles */
export const Template136: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#34495e" }}>
    <div style={{ position: "absolute", top: 300, left: 80, width: 380, height: 380, borderRadius: "50%", overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 380, height: 380, objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 300, right: 80, width: 380, height: 380, borderRadius: "50%", overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 380, height: 380, objectFit: "cover", objectPosition: "right" }} />
    </div>
    <div style={{ position: "absolute", top: 488, left: 460, width: 80, height: 3, background: "#1abc9c" }} />
    <div style={{ position: "absolute", top: 80, left: 0, width: 1000, textAlign: "center", color: "#1abc9c" }}>{siteName}</div>
    <div style={{ position: "absolute", top: 780, left: 0, width: 1000, textAlign: "center", padding: "0 80px" }}>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 40, padding: "18px 60px", background: "#1abc9c", color: "#34495e", display: "inline-block", borderRadius: 50 }}>{cta}</div>
    </div>
  </div>
);

/* ─── 137 ─── Full image + bottom card dock */
export const Template137: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#222" }}>
    <img src={image} onError={imgErr} alt="" style={{ width: 1000, height: 1500, objectFit: "cover", position: "absolute", top: 0, left: 0 }} />
    <div style={{ position: "absolute", bottom: 0, left: 0, width: 1000, height: 350, background: "#fff", borderRadius: "30px 30px 0 0", padding: "50px 60px", boxShadow: "0 -10px 40px rgba(0,0,0,0.2)" }}>
      <h1 style={{ color: "#222", margin: 0 }}>{title}</h1>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 30 }}>
        <div style={{ padding: "16px 50px", background: "#e17055", color: "#fff", borderRadius: 50 }}>{cta}</div>
        <div style={{ color: "#999" }}>{siteName}</div>
      </div>
    </div>
  </div>
);

/* ─── 138 ─── Cross layout */
export const Template138: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#1a1a2e" }}>
    <div style={{ position: "absolute", top: 200, left: 300, width: 400, height: 1100, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 400, height: 1100, objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 550, left: 0, width: 1000, height: 400, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 1000, height: 400, objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 50, left: 50, width: 220, color: "#fff" }}>
      <div style={{ color: "#e94560" }}>{siteName}</div>
    </div>
    <div style={{ position: "absolute", top: 50, right: 50, width: 220, textAlign: "right" }}>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
    </div>
    <div style={{ position: "absolute", bottom: 80, left: 50 }}>
      <div style={{ padding: "16px 44px", background: "#e94560", color: "#fff", borderRadius: 6 }}>{cta}</div>
    </div>
  </div>
);

/* ─── 139 ─── Oversized title + tiny corner image */
export const Template139: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#0d0d0d" }}>
    <div style={{ position: "absolute", top: 200, left: 60, right: 300 }}>
      <h1 style={{ color: "#f1f1f1", margin: 0, lineHeight: "1.0" }}>{title}</h1>
      <div style={{ marginTop: 40, padding: "14px 40px", border: "2px solid #f1c40f", color: "#f1c40f", display: "inline-block" }}>{cta}</div>
      <div style={{ marginTop: 30, color: "#555" }}>{siteName}</div>
    </div>
    <div style={{ position: "absolute", bottom: 80, right: 80, width: 280, height: 280, borderRadius: 12, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 280, height: 280, objectFit: "cover" }} />
    </div>
  </div>
);

/* ─── 140 ─── Arch doorway image */
export const Template140: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#2c3e50" }}>
    <div style={{ position: "absolute", top: 250, left: 180, width: 25, height: 950, background: "#bdc3c7" }} />
    <div style={{ position: "absolute", top: 250, right: 180, width: 25, height: 950, background: "#bdc3c7" }} />
    <div style={{ position: "absolute", top: 250, left: 230, width: 540, height: 950, borderRadius: "270px 270px 0 0", overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 540, height: 950, objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 60, left: 0, width: 1000, textAlign: "center", padding: "0 100px" }}>
      <h1 style={{ color: "#ecf0f1", margin: 0 }}>{title}</h1>
    </div>
    <div style={{ position: "absolute", bottom: 60, left: 0, width: 1000, textAlign: "center" }}>
      <div style={{ padding: "16px 50px", background: "#e74c3c", color: "#fff", display: "inline-block", borderRadius: 50 }}>{cta}</div>
      <div style={{ marginTop: 15, color: "rgba(255,255,255,0.4)" }}>{siteName}</div>
    </div>
  </div>
);

/* ─── 141 ─── Floating rotated square image */
export const Template141: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#2d2d2d" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: 1000, height: 1500, backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
    <div style={{ position: "absolute", top: 250, left: 225, width: 550, height: 550, transform: "rotate(8deg)", borderRadius: 16, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 550, height: 550, objectFit: "cover", transform: "rotate(-8deg) scale(1.15)" }} />
    </div>
    <div style={{ position: "absolute", top: 900, left: 0, width: 1000, textAlign: "center", padding: "0 80px" }}>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 35, padding: "16px 50px", background: "#e74c3c", color: "#fff", display: "inline-block", borderRadius: 50 }}>{cta}</div>
    </div>
    <div style={{ position: "absolute", bottom: 50, left: 0, width: 1000, textAlign: "center", color: "rgba(255,255,255,0.3)" }}>{siteName}</div>
  </div>
);

/* ─── 142 ─── Panoramic strip (letterbox) */
export const Template142: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#1c1c1c" }}>
    <div style={{ position: "absolute", top: 540, left: 50, right: 50, height: 2, background: "rgba(255,255,255,0.1)" }} />
    <div style={{ position: "absolute", top: 570, left: 50, width: 900, height: 380, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 900, height: 380, objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 960, left: 50, right: 50, height: 2, background: "rgba(255,255,255,0.1)" }} />
    <div style={{ position: "absolute", top: 150, left: 0, width: 1000, textAlign: "center", padding: "0 100px" }}>
      <div style={{ color: "#e67e22", marginBottom: 20 }}>{siteName}</div>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
    </div>
    <div style={{ position: "absolute", bottom: 200, left: 0, width: 1000, textAlign: "center" }}>
      <div style={{ padding: "18px 60px", background: "#e67e22", color: "#1c1c1c", display: "inline-block", borderRadius: 50 }}>{cta}</div>
    </div>
  </div>
);

/* ─── 143 ─── Collage (4 quadrants) */
export const Template143: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#1a1a1a" }}>
    {[
      { top: 80, left: 40, w: 450, h: 420 },
      { top: 80, left: 510, w: 450, h: 420 },
      { top: 520, left: 40, w: 450, h: 420 },
      { top: 520, left: 510, w: 450, h: 420 },
    ].map((pos, i) => (
      <div key={i} style={{ position: "absolute", top: pos.top, left: pos.left, width: pos.w, height: pos.h, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: pos.w, height: pos.h, objectFit: "cover", objectPosition: `${i * 25}% ${i * 15}%` }} />
      </div>
    ))}
    <div style={{ position: "absolute", top: 350, left: 250, width: 500, background: "rgba(0,0,0,0.75)", padding: "40px 30px", textAlign: "center", borderRadius: 8 }}>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
    </div>
    <div style={{ position: "absolute", bottom: 200, left: 0, width: 1000, textAlign: "center" }}>
      <div style={{ padding: "18px 60px", background: "#e84393", color: "#fff", display: "inline-block", borderRadius: 50 }}>{cta}</div>
    </div>
    <div style={{ position: "absolute", bottom: 60, left: 0, width: 1000, textAlign: "center", color: "rgba(255,255,255,0.4)" }}>{siteName}</div>
  </div>
);

/* ─── 144 ─── Torn paper edge image */
export const Template144: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#f5f0e8" }}>
    <img src={image} onError={imgErr} alt="" style={{ width: 1000, height: 750, objectFit: "cover" }} />
    <svg style={{ position: "absolute", top: 700, left: 0 }} width="1000" height="100" viewBox="0 0 1000 100">
      <path d="M0,0 L50,30 L100,5 L150,40 L200,10 L250,35 L300,8 L350,42 L400,15 L450,38 L500,5 L550,30 L600,12 L650,40 L700,8 L750,35 L800,15 L850,42 L900,10 L950,38 L1000,0 L1000,100 L0,100 Z" fill="#f5f0e8" />
    </svg>
    <div style={{ position: "absolute", top: 830, left: 0, width: 1000, textAlign: "center", padding: "0 80px" }}>
      <h1 style={{ color: "#3d3d3d", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 40, padding: "16px 50px", background: "#c0392b", color: "#fff", display: "inline-block", borderRadius: 6 }}>{cta}</div>
      <div style={{ marginTop: 20, color: "#999" }}>{siteName}</div>
    </div>
  </div>
);

/* ─── 145 ─── Spotlight circle (vignette) */
export const Template145: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#0a0a0a" }}>
    <div style={{ position: "absolute", top: 200, left: 200, width: 600, height: 600, borderRadius: "50%", overflow: "hidden", boxShadow: "0 0 120px 40px rgba(255,200,50,0.15)" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 600, height: 600, objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 150, left: 150, width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,200,50,0.1) 0%, transparent 70%)" }} />
    <div style={{ position: "absolute", top: 900, left: 0, width: 1000, textAlign: "center", padding: "0 80px" }}>
      <h1 style={{ color: "#f5f5f5", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 40, padding: "18px 60px", background: "#d4a017", color: "#0a0a0a", display: "inline-block", borderRadius: 50 }}>{cta}</div>
    </div>
    <div style={{ position: "absolute", bottom: 50, left: 0, width: 1000, textAlign: "center", color: "rgba(255,255,255,0.3)" }}>{siteName}</div>
  </div>
);

/* ─── 146 ─── Book cover layout */
export const Template146: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#1a1a1a" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: 50, height: 1500, background: "#8e44ad" }} />
    <div style={{ position: "absolute", top: 100, left: 120, width: 780, height: 800, border: "6px solid rgba(255,255,255,0.2)", borderRadius: 4, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 980, left: 120, width: 780, textAlign: "center" }}>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 30, padding: "14px 44px", background: "#8e44ad", color: "#fff", display: "inline-block", borderRadius: 4 }}>{cta}</div>
      <div style={{ marginTop: 20, color: "rgba(255,255,255,0.4)" }}>{siteName}</div>
    </div>
  </div>
);

/* ─── 147 ─── Mondrian-inspired offset grid */
export const Template147: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#f7f3e9" }}>
    <div style={{ position: "absolute", top: 60, left: 60, width: 550, height: 750, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 550, height: 750, objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 60, right: 60, width: 320, height: 350, background: "#e74c3c" }} />
    <div style={{ position: "absolute", top: 430, right: 60, width: 320, height: 380, background: "#2c3e50", display: "flex", flexDirection: "column", justifyContent: "center", padding: "30px" }}>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
    </div>
    <div style={{ position: "absolute", bottom: 60, left: 60, width: 550, height: 550, background: "#f1c40f", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
      <div style={{ padding: "18px 50px", background: "#2c3e50", color: "#fff", borderRadius: 6 }}>{cta}</div>
      <div style={{ marginTop: 20, color: "#2c3e50" }}>{siteName}</div>
    </div>
    <div style={{ position: "absolute", bottom: 60, right: 60, width: 320, height: 550, background: "#3498db" }} />
  </div>
);

/* ─── 148 ─── Ribbon-wrapped image */
export const Template148: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#2c2c54" }}>
    <div style={{ position: "absolute", top: 250, left: 200, width: 600, height: 600, borderRadius: 16, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: 600, height: 600, objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 250, right: 180, width: 200, height: 50, background: "#e74c3c", transform: "rotate(-45deg)", transformOrigin: "right top" }} />
    <div style={{ position: "absolute", top: 80, left: 0, width: 1000, textAlign: "center", color: "rgba(255,255,255,0.5)" }}>{siteName}</div>
    <div style={{ position: "absolute", top: 940, left: 0, width: 1000, textAlign: "center", padding: "0 80px" }}>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 40, padding: "18px 60px", background: "#e74c3c", color: "#fff", display: "inline-block", borderRadius: 50 }}>{cta}</div>
    </div>
  </div>
);

/* ─── 149 ─── Venetian blind strips */
export const Template149: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "#1a2634" }}>
    {[0, 1, 2, 3, 4].map(i => (
      <div key={i} style={{ position: "absolute", top: 200 + i * 190, left: 0, width: 1000, height: 160, overflow: "hidden" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: 1000, height: 800, objectFit: "cover", marginTop: -(i * 160) }} />
      </div>
    ))}
    <div style={{ position: "absolute", top: 60, left: 0, width: 1000, textAlign: "center", color: "#3498db" }}>{siteName}</div>
    <div style={{ position: "absolute", bottom: 200, left: 0, width: 1000, textAlign: "center", padding: "0 80px" }}>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 30, padding: "16px 50px", background: "#3498db", color: "#fff", display: "inline-block", borderRadius: 50 }}>{cta}</div>
    </div>
  </div>
);

/* ─── 150 ─── Gradient mesh bg + bordered image */
export const Template150: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", background: "linear-gradient(135deg, #0c2461 0%, #6a0572 50%, #e94560 100%)" }}>
    <div style={{ position: "absolute", top: 250, left: 175, width: 650, height: 650, padding: 15, background: "#fff", borderRadius: 12 }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 6 }} />
    </div>
    <div style={{ position: "absolute", top: 980, left: 0, width: 1000, textAlign: "center", padding: "0 80px" }}>
      <h1 style={{ color: "#fff", margin: 0 }}>{title}</h1>
      <div style={{ marginTop: 40, padding: "18px 60px", background: "rgba(255,255,255,0.2)", color: "#fff", display: "inline-block", borderRadius: 50, backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)" }}>{cta}</div>
    </div>
    <div style={{ position: "absolute", bottom: 50, left: 0, width: 1000, textAlign: "center", color: "rgba(255,255,255,0.5)" }}>{siteName}</div>
  </div>
);
