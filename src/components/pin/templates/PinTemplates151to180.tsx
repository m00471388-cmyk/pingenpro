import React from "react";
import type { PinTemplateProps } from "./types";

const imgErr = (e: React.SyntheticEvent<HTMLImageElement>) => {
  (e.target as HTMLImageElement).style.opacity = "0";
};

/* ─── 151 ─── Gradient: Purple→Pink, centered circle image, bold title below */
export const Template151: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)" }}>
    <div style={{ position: "absolute", top: 40, left: 50, background: "rgba(0,0,0,0.35)", borderRadius: 20, padding: "6px 18px" }}>
      <span style={{ fontSize: 18, color: "#fff", fontWeight: 700 }}>TRENDING</span>
    </div>
    <div style={{ position: "absolute", top: 40, right: 50, width: 28, height: 28, borderRadius: 28, background: "#ff4757" }} />
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 520, height: 520, borderRadius: 30, overflow: "hidden", border: "8px solid rgba(255,255,255,0.85)", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <h1 style={{ fontSize: 72, lineHeight: 1.06, color: "#fff", fontWeight: 900, textAlign: "center", padding: "0 60px", marginTop: 40, textShadow: "0 4px 20px rgba(0,0,0,0.3)" }}>{title}</h1>
      <div style={{ marginTop: 32, background: "#fff", borderRadius: 8, padding: "16px 56px" }}>
        <span style={{ fontSize: 26, color: "#764ba2", fontWeight: 800, letterSpacing: 3 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", letterSpacing: 8, marginTop: 24 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 152 ─── Gradient: Sunset Orange→Red, horizontal split, image top */
export const Template152: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #ff6a00 0%, #ee0979 100%)" }}>
    <div style={{ width: 1000, height: 780, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", top: 0, left: 0, width: 1000, height: 780, background: "linear-gradient(180deg, transparent 50%, #ee0979 100%)" }} />
    </div>
    <div style={{ padding: "40px 70px 0", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <span style={{ fontSize: 18, color: "#ffeaa7", letterSpacing: 10, fontWeight: 700 }}>SPOTLIGHT</span>
      <h1 style={{ fontSize: 70, lineHeight: 1.06, color: "#fff", fontWeight: 900, textAlign: "center", marginTop: 24 }}>{title}</h1>
      <div style={{ marginTop: 36, background: "#ffeaa7", borderRadius: 50, padding: "16px 56px" }}>
        <span style={{ fontSize: 26, color: "#ee0979", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 15, color: "rgba(255,255,255,0.7)", letterSpacing: 8, marginTop: 28 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 153 ─── Gradient: Teal→Emerald, vertical split, image right */
export const Template153: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(135deg, #0d9488 0%, #065f46 100%)" }}>
    <div style={{ position: "absolute", top: 0, right: 0, width: 480, height: 1500, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, #065f46 0%, transparent 40%)" }} />
    </div>
    <div style={{ position: "absolute", top: 0, left: 0, width: 560, height: 1500, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 60px" }}>
      <span style={{ fontSize: 18, color: "#6ee7b7", letterSpacing: 8, fontWeight: 700 }}>CURATED</span>
      <h1 style={{ fontSize: 68, lineHeight: 1.06, color: "#fff", fontWeight: 900, marginTop: 24 }}>{title}</h1>
      <div style={{ marginTop: 40, background: "#6ee7b7", borderRadius: 6, padding: "16px 44px", alignSelf: "flex-start" }}>
        <span style={{ fontSize: 24, color: "#065f46", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", letterSpacing: 6, marginTop: 30 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 154 ─── Gradient: Navy→Cyan, floating card over full image */
export const Template154: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden" }}>
    <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0 }} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(15,23,42,0.2) 0%, rgba(15,23,42,0.85) 60%)" }} />
    <div style={{ position: "absolute", bottom: 60, left: 50, right: 50, background: "linear-gradient(135deg, rgba(6,182,212,0.9), rgba(59,130,246,0.9))", borderRadius: 24, padding: "50px 50px 40px", backdropFilter: "blur(10px)" }}>
      <span style={{ fontSize: 16, color: "#e0f2fe", letterSpacing: 8, fontWeight: 700 }}>DISCOVER</span>
      <h1 style={{ fontSize: 60, lineHeight: 1.08, color: "#fff", fontWeight: 900, marginTop: 16 }}>{title}</h1>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 30 }}>
        <div style={{ background: "#fff", borderRadius: 8, padding: "14px 40px" }}>
          <span style={{ fontSize: 22, color: "#0e7490", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 155 ─── Gradient: Rose→Fuchsia, diamond clip image, stacked */
export const Template155: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(160deg, #be185d 0%, #a855f7 50%, #6366f1 100%)" }}>
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 30% 70%, rgba(255,255,255,0.08) 0%, transparent 60%)" }} />
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontSize: 18, color: "#fce7f3", letterSpacing: 10, fontWeight: 700 }}>EDITOR'S PICK</span>
      <div style={{ width: 480, height: 480, transform: "rotate(45deg)", overflow: "hidden", border: "8px solid rgba(255,255,255,0.7)", marginTop: 40, borderRadius: 24, boxShadow: "0 20px 50px rgba(0,0,0,0.3)" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: 680, height: 680, objectFit: "cover", transform: "rotate(-45deg) scale(1.42)", transformOrigin: "center" }} />
      </div>
      <h1 style={{ fontSize: 66, lineHeight: 1.06, color: "#fff", fontWeight: 900, textAlign: "center", padding: "0 80px", marginTop: 50 }}>{title}</h1>
      <div style={{ marginTop: 30, border: "3px solid #fff", borderRadius: 50, padding: "14px 56px" }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 700 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", letterSpacing: 8, marginTop: 24 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 156 ─── Gradient: Gold→Amber, polaroid-style tilted card */
export const Template156: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(145deg, #f59e0b 0%, #d97706 40%, #92400e 100%)" }}>
    <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(45deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 2px, transparent 2px, transparent 20px)" }} />
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "#fff", padding: "24px 24px 80px", transform: "rotate(-3deg)", boxShadow: "0 20px 60px rgba(0,0,0,0.35)", borderRadius: 4 }}>
        <img src={image} onError={imgErr} alt="" style={{ width: 520, height: 520, objectFit: "cover" }} />
      </div>
      <h1 style={{ fontSize: 64, lineHeight: 1.06, color: "#fff", fontWeight: 900, textAlign: "center", padding: "0 80px", marginTop: 50, textShadow: "0 4px 12px rgba(0,0,0,0.3)" }}>{title}</h1>
      <div style={{ marginTop: 28, background: "#fef3c7", borderRadius: 6, padding: "14px 50px" }}>
        <span style={{ fontSize: 24, color: "#92400e", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", letterSpacing: 6, marginTop: 20 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 157 ─── Gradient: Indigo→Violet, arch window cutout */
export const Template157: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #312e81 0%, #5b21b6 50%, #7c3aed 100%)" }}>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <span style={{ fontSize: 18, color: "#c4b5fd", letterSpacing: 10, fontWeight: 700, marginTop: 60 }}>MUST READ</span>
      <div style={{ width: 540, height: 640, borderRadius: "270px 270px 30px 30px", overflow: "hidden", marginTop: 30, border: "8px solid rgba(255,255,255,0.5)", boxShadow: "inset 0 0 40px rgba(0,0,0,0.2), 0 20px 60px rgba(0,0,0,0.3)" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <h1 style={{ fontSize: 62, lineHeight: 1.06, color: "#fff", fontWeight: 900, textAlign: "center", padding: "0 80px", marginTop: 40 }}>{title}</h1>
      <div style={{ marginTop: 30, background: "#c4b5fd", borderRadius: 8, padding: "16px 56px" }}>
        <span style={{ fontSize: 24, color: "#312e81", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", letterSpacing: 8, marginTop: 20 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 158 ─── Gradient: Coral→Peach, side banner with rotated text */
export const Template158: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(135deg, #f97316 0%, #fb923c 50%, #fed7aa 100%)" }}>
    <div style={{ position: "absolute", top: 0, left: 0, width: 120, height: 1500, background: "linear-gradient(180deg, #c2410c, #ea580c)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontSize: 18, color: "#fff", letterSpacing: 10, fontWeight: 700, writingMode: "vertical-rl", transform: "rotate(180deg)" }}>FEATURED POST</span>
    </div>
    <div style={{ position: "absolute", top: 80, left: 180, right: 60, bottom: 80, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 580, height: 580, borderRadius: 20, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.25)" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <h1 style={{ fontSize: 62, lineHeight: 1.06, color: "#7c2d12", fontWeight: 900, textAlign: "center", marginTop: 40 }}>{title}</h1>
      <div style={{ marginTop: 32, background: "#7c2d12", borderRadius: 50, padding: "16px 50px" }}>
        <span style={{ fontSize: 24, color: "#fed7aa", fontWeight: 700 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "#9a3412", letterSpacing: 6, marginTop: 24 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 159 ─── Gradient: Slate→Steel, asymmetric offset image */
export const Template159: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(145deg, #1e293b 0%, #334155 50%, #475569 100%)" }}>
    <div style={{ position: "absolute", top: 80, right: -60, width: 640, height: 640, borderRadius: 30, overflow: "hidden", transform: "rotate(3deg)", boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", bottom: 120, left: 60, right: 60 }}>
      <span style={{ fontSize: 16, color: "#94a3b8", letterSpacing: 10, fontWeight: 700 }}>LATEST</span>
      <h1 style={{ fontSize: 72, lineHeight: 1.04, color: "#f1f5f9", fontWeight: 900, marginTop: 16 }}>{title}</h1>
      <div style={{ display: "flex", alignItems: "center", gap: 30, marginTop: 36 }}>
        <div style={{ background: "#f1f5f9", borderRadius: 8, padding: "16px 44px" }}>
          <span style={{ fontSize: 24, color: "#1e293b", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 14, color: "#94a3b8", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 160 ─── Gradient: Lime→Green, three stacked blocks */
export const Template160: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #065f46 0%, #047857 40%, #10b981 100%)" }}>
    <div style={{ height: 80, background: "#022c22", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontSize: 20, color: "#6ee7b7", letterSpacing: 12, fontWeight: 700 }}>TOP PICK</span>
    </div>
    <div style={{ height: 620, overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ padding: "50px 70px", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <h1 style={{ fontSize: 66, lineHeight: 1.06, color: "#fff", fontWeight: 900, textAlign: "center" }}>{title}</h1>
      <div style={{ marginTop: 36, background: "#ecfdf5", borderRadius: 8, padding: "16px 56px" }}>
        <span style={{ fontSize: 24, color: "#065f46", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", letterSpacing: 8, marginTop: 24 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 161 ─── Gradient: Magenta→Purple, circle image with glow ring */
export const Template161: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(160deg, #db2777 0%, #9333ea 100%)" }}>
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 35%, rgba(255,255,255,0.12) 0%, transparent 50%)" }} />
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 500, height: 500, borderRadius: 500, overflow: "hidden", border: "10px solid rgba(255,255,255,0.6)", boxShadow: "0 0 60px rgba(219,39,119,0.5), 0 0 120px rgba(147,51,234,0.3)" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <h1 style={{ fontSize: 68, lineHeight: 1.06, color: "#fff", fontWeight: 900, textAlign: "center", padding: "0 70px", marginTop: 44 }}>{title}</h1>
      <div style={{ marginTop: 32, background: "rgba(255,255,255,0.2)", backdropFilter: "blur(10px)", border: "2px solid rgba(255,255,255,0.5)", borderRadius: 50, padding: "16px 56px" }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 700 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", letterSpacing: 8, marginTop: 22 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 162 ─── Gradient: Blue→Purple diagonal, image bottom-left offset */
export const Template162: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(135deg, #1d4ed8 0%, #7c3aed 100%)" }}>
    <div style={{ position: "absolute", top: 60, left: 60, right: 60 }}>
      <span style={{ fontSize: 16, color: "#a5b4fc", letterSpacing: 10, fontWeight: 700 }}>NEW POST</span>
      <h1 style={{ fontSize: 74, lineHeight: 1.04, color: "#fff", fontWeight: 900, marginTop: 16 }}>{title}</h1>
      <div style={{ marginTop: 32, background: "#fff", borderRadius: 8, padding: "14px 44px", display: "inline-block" }}>
        <span style={{ fontSize: 24, color: "#4338ca", fontWeight: 800 }}>{cta}</span>
      </div>
    </div>
    <div style={{ position: "absolute", bottom: -40, left: -40, width: 700, height: 700, borderRadius: 40, overflow: "hidden", transform: "rotate(-5deg)", boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <span style={{ position: "absolute", bottom: 40, right: 60, fontSize: 14, color: "rgba(255,255,255,0.5)", letterSpacing: 6 }}>{siteName}</span>
  </div>
);

/* ─── 163 ─── Gradient: Warm Pink→Peach, hexagonal image mask */
export const Template163: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #e11d48 0%, #f43f5e 40%, #fda4af 100%)" }}>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontSize: 18, color: "#fff3f3", letterSpacing: 10, fontWeight: 700 }}>HOT TOPIC</span>
      <div style={{ width: 500, height: 500, clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)", overflow: "hidden", marginTop: 30 }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <h1 style={{ fontSize: 64, lineHeight: 1.06, color: "#fff", fontWeight: 900, textAlign: "center", padding: "0 80px", marginTop: 44 }}>{title}</h1>
      <div style={{ marginTop: 30, background: "#fff", borderRadius: 6, padding: "16px 56px" }}>
        <span style={{ fontSize: 24, color: "#be123c", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", letterSpacing: 8, marginTop: 22 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 164 ─── Gradient: Ocean Blue→Aqua, full bleed + bottom text overlay */
export const Template164: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden" }}>
    <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0 }} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 30%, rgba(3,105,161,0.95) 70%)" }} />
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "60px 70px 60px" }}>
      <div style={{ width: 60, height: 6, background: "#67e8f9", marginBottom: 20 }} />
      <h1 style={{ fontSize: 72, lineHeight: 1.04, color: "#fff", fontWeight: 900 }}>{title}</h1>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 36 }}>
        <div style={{ background: "#67e8f9", borderRadius: 6, padding: "14px 48px" }}>
          <span style={{ fontSize: 24, color: "#0c4a6e", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 165 ─── Gradient: Dark Emerald→Mint, framed rectangular image */
export const Template165: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(150deg, #064e3b 0%, #059669 100%)" }}>
    <div style={{ position: "absolute", inset: 40, border: "3px solid rgba(167,243,208,0.4)", borderRadius: 16 }} />
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontSize: 16, color: "#a7f3d0", letterSpacing: 12, fontWeight: 700 }}>HANDPICKED</span>
      <div style={{ width: 640, height: 440, borderRadius: 16, overflow: "hidden", marginTop: 30, border: "6px solid rgba(167,243,208,0.5)", boxShadow: "0 20px 50px rgba(0,0,0,0.3)" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <h1 style={{ fontSize: 64, lineHeight: 1.06, color: "#fff", fontWeight: 900, textAlign: "center", padding: "0 90px", marginTop: 40 }}>{title}</h1>
      <div style={{ marginTop: 32, background: "#a7f3d0", borderRadius: 6, padding: "14px 50px" }}>
        <span style={{ fontSize: 24, color: "#064e3b", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", letterSpacing: 8, marginTop: 22 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 166 ─── Gradient: Crimson→Dark Red, image left vertical strip */
export const Template166: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(135deg, #991b1b 0%, #dc2626 50%, #fca5a5 100%)" }}>
    <div style={{ position: "absolute", top: 60, left: 60, width: 400, height: 900, borderRadius: 20, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.4)" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", top: 100, left: 520, right: 60, display: "flex", flexDirection: "column" }}>
      <span style={{ fontSize: 16, color: "#fecaca", letterSpacing: 8, fontWeight: 700 }}>VIRAL</span>
      <h1 style={{ fontSize: 60, lineHeight: 1.06, color: "#fff", fontWeight: 900, marginTop: 20 }}>{title}</h1>
    </div>
    <div style={{ position: "absolute", bottom: 120, left: 520, right: 60, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 20 }}>
      <div style={{ background: "#fff", borderRadius: 8, padding: "16px 44px" }}>
        <span style={{ fontSize: 24, color: "#991b1b", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", letterSpacing: 6 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 167 ─── Gradient: Cobalt→Electric Blue, double border frame */
export const Template167: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #1e3a8a 0%, #2563eb 50%, #60a5fa 100%)" }}>
    <div style={{ position: "absolute", inset: 30, border: "3px solid rgba(191,219,254,0.4)" }} />
    <div style={{ position: "absolute", inset: 50, border: "1px solid rgba(191,219,254,0.2)" }} />
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 560, height: 560, borderRadius: 560, overflow: "hidden", border: "10px solid rgba(255,255,255,0.5)", boxShadow: "0 0 0 20px rgba(96,165,250,0.3), 0 20px 60px rgba(0,0,0,0.3)" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <h1 style={{ fontSize: 64, lineHeight: 1.06, color: "#fff", fontWeight: 900, textAlign: "center", padding: "0 80px", marginTop: 44 }}>{title}</h1>
      <div style={{ marginTop: 30, background: "#bfdbfe", borderRadius: 50, padding: "16px 56px" }}>
        <span style={{ fontSize: 24, color: "#1e3a8a", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", letterSpacing: 8, marginTop: 20 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 168 ─── Gradient: Warm Brown→Tan, vintage photo style */
export const Template168: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(160deg, #78350f 0%, #a16207 50%, #fbbf24 100%)" }}>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <h1 style={{ fontSize: 68, lineHeight: 1.06, color: "#fff", fontWeight: 900, textAlign: "center", padding: "60px 70px 0", textShadow: "0 4px 12px rgba(0,0,0,0.3)" }}>{title}</h1>
      <div style={{ marginTop: 30, width: 600, height: 600, border: "12px solid #fef3c7", borderRadius: 12, overflow: "hidden", boxShadow: "0 20px 50px rgba(0,0,0,0.35)" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ marginTop: 40, background: "#fef3c7", borderRadius: 6, padding: "16px 56px" }}>
        <span style={{ fontSize: 24, color: "#78350f", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", letterSpacing: 8, marginTop: 22 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 169 ─── Gradient: Purple→Blue→Teal tri-color, centered rounded square */
export const Template169: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #581c87 0%, #1d4ed8 50%, #0d9488 100%)" }}>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontSize: 18, color: "#d8b4fe", letterSpacing: 10, fontWeight: 700 }}>ESSENTIAL</span>
      <div style={{ width: 520, height: 520, borderRadius: 60, overflow: "hidden", marginTop: 30, border: "8px solid rgba(255,255,255,0.5)", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <h1 style={{ fontSize: 64, lineHeight: 1.06, color: "#fff", fontWeight: 900, textAlign: "center", padding: "0 80px", marginTop: 40 }}>{title}</h1>
      <div style={{ marginTop: 32, background: "linear-gradient(90deg, #d8b4fe, #67e8f9)", borderRadius: 8, padding: "16px 56px" }}>
        <span style={{ fontSize: 24, color: "#1e1b4b", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", letterSpacing: 8, marginTop: 22 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 170 ─── Gradient: Dusty Rose→Mauve, split diagonal */
export const Template170: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(135deg, #9f1239 0%, #be185d 100%)" }}>
    <div style={{ position: "absolute", top: 0, right: 0, width: 700, height: 900, clipPath: "polygon(30% 0, 100% 0, 100% 100%, 0% 100%)", overflow: "hidden" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "60px 70px", background: "linear-gradient(180deg, transparent, rgba(159,18,57,0.95) 30%)" }}>
      <span style={{ fontSize: 16, color: "#fecdd3", letterSpacing: 10, fontWeight: 700 }}>POPULAR</span>
      <h1 style={{ fontSize: 68, lineHeight: 1.04, color: "#fff", fontWeight: 900, marginTop: 16 }}>{title}</h1>
      <div style={{ display: "flex", alignItems: "center", gap: 30, marginTop: 30 }}>
        <div style={{ background: "#fecdd3", borderRadius: 6, padding: "14px 44px" }}>
          <span style={{ fontSize: 24, color: "#9f1239", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 171 ─── Gradient: Midnight→Purple, stamp-style border image */
export const Template171: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(145deg, #0f172a 0%, #4c1d95 100%)" }}>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontSize: 18, color: "#a78bfa", letterSpacing: 10, fontWeight: 700 }}>WEEKLY PICK</span>
      <div style={{ width: 560, height: 500, borderRadius: 10, overflow: "hidden", marginTop: 30, border: "12px dashed rgba(167,139,250,0.5)", padding: 8 }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 6 }} />
      </div>
      <h1 style={{ fontSize: 66, lineHeight: 1.06, color: "#e9d5ff", fontWeight: 900, textAlign: "center", padding: "0 80px", marginTop: 40 }}>{title}</h1>
      <div style={{ marginTop: 30, background: "#a78bfa", borderRadius: 6, padding: "16px 56px" }}>
        <span style={{ fontSize: 24, color: "#0f172a", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "rgba(167,139,250,0.5)", letterSpacing: 8, marginTop: 22 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 172 ─── Gradient: Cherry→Pink, large title top + small image grid */
export const Template172: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #881337 0%, #f472b6 100%)" }}>
    <div style={{ padding: "70px 70px 0" }}>
      <span style={{ fontSize: 16, color: "#fce7f3", letterSpacing: 10, fontWeight: 700 }}>TRENDING NOW</span>
      <h1 style={{ fontSize: 80, lineHeight: 1.02, color: "#fff", fontWeight: 900, marginTop: 20 }}>{title}</h1>
    </div>
    <div style={{ position: "absolute", bottom: 60, left: 70, right: 70 }}>
      <div style={{ width: "100%", height: 500, borderRadius: 20, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 30 }}>
        <div style={{ background: "#fce7f3", borderRadius: 8, padding: "14px 44px" }}>
          <span style={{ fontSize: 24, color: "#881337", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);

/* ─── 173 ─── Gradient: Forest→Sage, centered with botanical vibe */
export const Template173: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(160deg, #14532d 0%, #166534 50%, #4ade80 100%)" }}>
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 80%, rgba(74,222,128,0.15), transparent 60%)" }} />
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 520, height: 620, borderRadius: "260px 260px 20px 20px", overflow: "hidden", border: "8px solid rgba(187,247,208,0.5)", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <h1 style={{ fontSize: 62, lineHeight: 1.06, color: "#bbf7d0", fontWeight: 900, textAlign: "center", padding: "0 80px", marginTop: 40 }}>{title}</h1>
      <div style={{ marginTop: 28, background: "#bbf7d0", borderRadius: 50, padding: "14px 50px" }}>
        <span style={{ fontSize: 24, color: "#14532d", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "rgba(187,247,208,0.5)", letterSpacing: 8, marginTop: 20 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 174 ─── Gradient: Copper→Bronze, elegant with thin lines */
export const Template174: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(135deg, #451a03 0%, #92400e 50%, #d97706 100%)" }}>
    <div style={{ position: "absolute", top: 50, left: 50, right: 50, height: 1, background: "rgba(253,230,138,0.3)" }} />
    <div style={{ position: "absolute", bottom: 50, left: 50, right: 50, height: 1, background: "rgba(253,230,138,0.3)" }} />
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontSize: 16, color: "#fde68a", letterSpacing: 14, fontWeight: 700 }}>LUXURY PICK</span>
      <h1 style={{ fontSize: 70, lineHeight: 1.06, color: "#fef3c7", fontWeight: 900, textAlign: "center", padding: "0 80px", marginTop: 30 }}>{title}</h1>
      <div style={{ width: 600, height: 440, borderRadius: 12, overflow: "hidden", marginTop: 36, boxShadow: "0 20px 50px rgba(0,0,0,0.4)" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ marginTop: 36, background: "#fde68a", borderRadius: 4, padding: "14px 50px" }}>
        <span style={{ fontSize: 24, color: "#451a03", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "rgba(253,230,138,0.5)", letterSpacing: 8, marginTop: 22 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 175 ─── Gradient: Sky→White, clean airy top-image layout */
export const Template175: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #0284c7 0%, #38bdf8 40%, #e0f2fe 100%)" }}>
    <div style={{ padding: 50, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: 700, height: 540, borderRadius: 24, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <h1 style={{ fontSize: 66, lineHeight: 1.06, color: "#0c4a6e", fontWeight: 900, textAlign: "center", padding: "0 40px", marginTop: 40 }}>{title}</h1>
      <div style={{ marginTop: 36, background: "#0284c7", borderRadius: 50, padding: "16px 56px" }}>
        <span style={{ fontSize: 24, color: "#fff", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "#0369a1", letterSpacing: 8, marginTop: 24 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 176 ─── Gradient: Neon Green→Dark, cyberpunk style */
export const Template176: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)" }}>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 50%, rgba(16,185,129,0.08) 100%)" }} />
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontSize: 18, color: "#10b981", letterSpacing: 10, fontWeight: 700 }}>BREAKING</span>
      <div style={{ width: 540, height: 540, borderRadius: 20, overflow: "hidden", marginTop: 30, border: "4px solid #10b981", boxShadow: "0 0 40px rgba(16,185,129,0.3), 0 20px 60px rgba(0,0,0,0.5)" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <h1 style={{ fontSize: 66, lineHeight: 1.06, color: "#10b981", fontWeight: 900, textAlign: "center", padding: "0 80px", marginTop: 40 }}>{title}</h1>
      <div style={{ marginTop: 30, border: "3px solid #10b981", borderRadius: 4, padding: "14px 50px" }}>
        <span style={{ fontSize: 24, color: "#10b981", fontWeight: 700 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "rgba(16,185,129,0.5)", letterSpacing: 8, marginTop: 22 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 177 ─── Gradient: Plum→Lavender, overlapping cards effect */
export const Template177: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(145deg, #3b0764 0%, #7e22ce 50%, #d8b4fe 100%)" }}>
    <div style={{ position: "absolute", top: 200, left: 80, width: 500, height: 500, borderRadius: 20, background: "rgba(255,255,255,0.1)", transform: "rotate(-6deg)" }} />
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 560, height: 500, borderRadius: 20, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.4)", transform: "rotate(2deg)" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <h1 style={{ fontSize: 66, lineHeight: 1.06, color: "#fff", fontWeight: 900, textAlign: "center", padding: "0 70px", marginTop: 44 }}>{title}</h1>
      <div style={{ marginTop: 30, background: "#f3e8ff", borderRadius: 8, padding: "16px 56px" }}>
        <span style={{ fontSize: 24, color: "#581c87", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", letterSpacing: 8, marginTop: 22 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 178 ─── Gradient: Terracotta→Sand, earthy warm tones */
export const Template178: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(180deg, #7c2d12 0%, #c2410c 40%, #fdba74 100%)" }}>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: 1000, height: 700, overflow: "hidden", position: "relative" }}>
        <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 200, background: "linear-gradient(180deg, transparent, #c2410c)" }} />
      </div>
      <div style={{ padding: "30px 70px 0", textAlign: "center" }}>
        <span style={{ fontSize: 16, color: "#fed7aa", letterSpacing: 10, fontWeight: 700 }}>INSPIRED</span>
        <h1 style={{ fontSize: 68, lineHeight: 1.06, color: "#fff", fontWeight: 900, marginTop: 16 }}>{title}</h1>
        <div style={{ marginTop: 36, background: "#fed7aa", borderRadius: 50, padding: "14px 50px", display: "inline-block" }}>
          <span style={{ fontSize: 24, color: "#7c2d12", fontWeight: 800 }}>{cta}</span>
        </div>
        <div style={{ marginTop: 20 }}>
          <span style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", letterSpacing: 8 }}>{siteName}</span>
        </div>
      </div>
    </div>
  </div>
);

/* ─── 179 ─── Gradient: Electric Violet→Pink, bold title overlay */
export const Template179: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden" }}>
    <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0 }} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(124,58,237,0.85) 0%, rgba(236,72,153,0.85) 100%)" }} />
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontSize: 18, color: "rgba(255,255,255,0.7)", letterSpacing: 12, fontWeight: 700 }}>EXCLUSIVE</span>
      <h1 style={{ fontSize: 82, lineHeight: 1.02, color: "#fff", fontWeight: 900, textAlign: "center", padding: "0 60px", marginTop: 20, textShadow: "0 4px 20px rgba(0,0,0,0.3)" }}>{title}</h1>
      <div style={{ marginTop: 40, background: "#fff", borderRadius: 50, padding: "18px 60px" }}>
        <span style={{ fontSize: 26, color: "#7c3aed", fontWeight: 800 }}>{cta}</span>
      </div>
      <span style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", letterSpacing: 8, marginTop: 24 }}>{siteName}</span>
    </div>
  </div>
);

/* ─── 180 ─── Gradient: Deep Ocean→Turquoise, minimal bottom text */
export const Template180: React.FC<PinTemplateProps> = ({ title, image, cta, siteName }) => (
  <div style={{ width: 1000, height: 1500, position: "relative", overflow: "hidden", background: "linear-gradient(160deg, #0c4a6e 0%, #0891b2 50%, #22d3ee 100%)" }}>
    <div style={{ position: "absolute", top: 50, left: 50, right: 50, height: 800, borderRadius: 30, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>
      <img src={image} onError={imgErr} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "50px 70px 60px" }}>
      <span style={{ fontSize: 16, color: "#cffafe", letterSpacing: 10, fontWeight: 700 }}>GUIDE</span>
      <h1 style={{ fontSize: 64, lineHeight: 1.06, color: "#fff", fontWeight: 900, marginTop: 12 }}>{title}</h1>
      <div style={{ display: "flex", alignItems: "center", gap: 30, marginTop: 30 }}>
        <div style={{ background: "#cffafe", borderRadius: 8, padding: "14px 48px" }}>
          <span style={{ fontSize: 24, color: "#0c4a6e", fontWeight: 800 }}>{cta}</span>
        </div>
        <span style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", letterSpacing: 6 }}>{siteName}</span>
      </div>
    </div>
  </div>
);
