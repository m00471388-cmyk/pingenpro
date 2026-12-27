import html2canvas from "html2canvas";
import { createRoot } from "react-dom/client";
import React from "react";
import { pinTemplateRegistry } from "@/components/pin/templates";
import type { PinTemplateProps } from "@/components/pin/templates/types";
import type { StyleOverrides } from "@/components/generate/types";
import { bakeComputedStyles } from "./bakeComputedStyles";

interface ExportOptions extends PinTemplateProps {
  templateVariant: number;
  scale?: number;
  styleOverrides?: StyleOverrides;
}

/**
 * Replace all <img> with object-fit:cover by background-image divs
 * so html2canvas renders them correctly (html2canvas doesn't support object-fit).
 */
function fixObjectFitImages(container: HTMLElement) {
  const images = container.querySelectorAll("img");
  images.forEach((img) => {
    const style = window.getComputedStyle(img);
    const objectFit = style.objectFit || img.style.objectFit;
    if (objectFit === "cover" || objectFit === "contain") {
      const div = document.createElement("div");
      div.style.cssText = `
        width: ${img.style.width || style.width};
        height: ${img.style.height || style.height};
        position: ${img.style.position || style.position};
        top: ${img.style.top || style.top};
        left: ${img.style.left || style.left};
        right: ${img.style.right || style.right};
        bottom: ${img.style.bottom || style.bottom};
        background-image: url("${img.src}");
        background-size: ${objectFit};
        background-position: center;
        background-repeat: no-repeat;
        border-radius: ${img.style.borderRadius || style.borderRadius};
        z-index: ${img.style.zIndex || style.zIndex};
      `;
      if (img.parentNode) {
        img.parentNode.replaceChild(div, img);
      }
    }
  });
}

export async function exportPin(options: ExportOptions): Promise<Blob> {
  const { templateVariant, scale = 2, styleOverrides, ...templateProps } = options;

  const Template = pinTemplateRegistry[templateVariant] || pinTemplateRegistry[1];

  // Create hidden off-screen host + inner wrapper (matches pinCapture.ts structure)
  const offscreen = document.createElement("div");
  offscreen.style.cssText = "position:fixed;left:-9999px;top:0;z-index:-1;";
  document.body.appendChild(offscreen);

  const wrapper = document.createElement("div");
  wrapper.className = "pin-canvas-inner";
  wrapper.style.cssText = "width:1000px;height:1500px;overflow:hidden;position:relative;";
  offscreen.appendChild(wrapper);

  // Render template into wrapper
  const root = createRoot(wrapper);
  root.render(React.createElement(Template, { ...templateProps, styleOverrides }));

  // Wait for render + fonts + images (800ms to match pinCapture settle time)
  await new Promise((r) => setTimeout(r, 800));
  await document.fonts.ready;

  // Wait for images to load
  const imgs = wrapper.querySelectorAll("img");
  await Promise.all(
    Array.from(imgs).map(
      (img) =>
        new Promise<void>((resolve) => {
          const el = img as HTMLImageElement;
          if (el.complete) return resolve();
          el.onload = () => resolve();
          el.onerror = () => resolve();
        })
    )
  );

  // Extra settle time for styles to apply
  await new Promise((r) => setTimeout(r, 400));

  // Fix object-fit images for html2canvas
  fixObjectFitImages(wrapper);

  // Copy all stylesheets into the wrapper so html2canvas can resolve them
  const styleClone = document.createElement("style");
  const allStyles: string[] = [];
  for (const sheet of Array.from(document.styleSheets)) {
    try {
      for (const rule of Array.from(sheet.cssRules)) {
        allStyles.push(rule.cssText);
      }
    } catch {
      // Cross-origin stylesheets can't be read — skip
    }
  }
  styleClone.textContent = allStyles.join("\n");
  wrapper.prepend(styleClone);

  // Capture
  const canvas = await html2canvas(wrapper, {
    width: 1000,
    height: 1500,
    scale,
    useCORS: true,
    allowTaint: true,
    backgroundColor: null,
    logging: false,
    onclone: (clonedDoc) => {
      bakeComputedStyles(clonedDoc);
    },
  });

  // Cleanup
  root.unmount();
  document.body.removeChild(offscreen);

  // Convert to blob
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error("Failed to create blob"));
      },
      "image/png",
      1.0
    );
  });
}
