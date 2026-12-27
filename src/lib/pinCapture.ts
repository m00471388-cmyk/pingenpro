import html2canvas from "html2canvas";
import { createRoot } from "react-dom/client";
import { createElement } from "react";
import { templates } from "@/components/generate/AllTemplates/index";
import { pinTemplateRegistry } from "@/components/pin/templates/index";
import type { PinTemplateProps } from "@/components/generate/AllTemplates/types";
import { bakeComputedStyles } from "./bakeComputedStyles";

interface PinCaptureData {
  templateVariant: number;
  title: string;
  siteName: string;
  siteUrl: string;
  imageUrl: string;
  ctaText?: string;
  items?: string[];
}

/**
 * Wait for all images inside a container to fully load.
 */
function waitForImages(container: HTMLElement, timeout = 4000): Promise<void> {
  const imgs = container.querySelectorAll("img");
  if (imgs.length === 0) return Promise.resolve();

  return Promise.race([
    Promise.all(
      Array.from(imgs).map(
        (img) =>
          new Promise<void>((resolve) => {
            if (img.complete && img.naturalWidth > 0) return resolve();
            img.onload = () => resolve();
            img.onerror = () => resolve();
          })
      )
    ).then(() => {}),
    new Promise<void>((resolve) => setTimeout(resolve, timeout)),
  ]);
}

/**
 * Replace <img> elements using object-fit with background-image divs
 * so html2canvas renders them correctly.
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

/**
 * Render a pin in a hidden off-screen div in the main document,
 * so vw/clamp units resolve the same as in the preview.
 * Then capture at the real 1000x1500 size for pixel-perfect export.
 */
export async function captureFullSizePin(pin: PinCaptureData): Promise<Blob> {
  const RENDER_WIDTH = 1000;
  const RENDER_HEIGHT = 1500;

  const TemplateComponent = pinTemplateRegistry[pin.templateVariant] || templates[pin.templateVariant];
  if (!TemplateComponent) {
    throw new Error(`Template variant ${pin.templateVariant} not found`);
  }

  // Create a hidden off-screen container in the MAIN document
  const offscreen = document.createElement("div");
  offscreen.style.cssText = `
    position: fixed;
    left: -9999px;
    top: 0;
    width: ${RENDER_WIDTH}px;
    height: ${RENDER_HEIGHT}px;
    overflow: hidden;
    z-index: -1;
    pointer-events: none;
  `;
  document.body.appendChild(offscreen);

  // Inner wrapper with pin-canvas-inner class (CSS overrides apply)
  const wrapper = document.createElement("div");
  wrapper.className = "pin-canvas-inner";
  wrapper.style.cssText = `width:${RENDER_WIDTH}px;height:${RENDER_HEIGHT}px;overflow:hidden;background:white;`;
  offscreen.appendChild(wrapper);

  const root = createRoot(wrapper);

  try {
    const isPinRegistry = !!pinTemplateRegistry[pin.templateVariant];
    const props = isPinRegistry
      ? {
          title: pin.title || "Untitled Pin",
          siteName: pin.siteName || "",
          siteUrl: pin.siteUrl || "",
          image: pin.imageUrl || "",
          cta: pin.ctaText || "Read More",
          items: pin.items,
        }
      : {
          title: pin.title || "Untitled Pin",
          siteName: pin.siteName || "",
          siteURL: pin.siteUrl || "",
          image: pin.imageUrl || "",
          cta: pin.ctaText || "Read More",
          items: pin.items,
        };

    root.render(createElement(TemplateComponent as any, props));

    // Wait for render to commit
    await new Promise((r) => setTimeout(r, 800));

    // Wait for fonts
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }

    // Wait for images
    await waitForImages(wrapper, 4000);

    // Extra settle time for styles/fonts to apply
    await new Promise((r) => setTimeout(r, 400));

    // Fix object-fit images for html2canvas
    fixObjectFitImages(wrapper);

    // Copy all stylesheets into the container so html2canvas can resolve them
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

    // Capture at 1x = exact 1000x1500, or 2x for higher res
    const canvas = await html2canvas(wrapper, {
      width: RENDER_WIDTH,
      height: RENDER_HEIGHT,
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: null,
      windowWidth: RENDER_WIDTH,
      windowHeight: RENDER_HEIGHT,
      logging: false,
    onclone: (clonedDoc) => {
        bakeComputedStyles(clonedDoc);
      },
    });

    return new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (blob) resolve(blob);
          else reject(new Error("Failed to create blob from canvas"));
        },
        "image/png",
        0.95
      );
    });
  } finally {
    root.unmount();
    document.body.removeChild(offscreen);
  }
}

/**
 * Capture a pin and return as base64 data URL.
 */
export async function captureFullSizePinAsDataUrl(pin: PinCaptureData): Promise<string> {
  const blob = await captureFullSizePin(pin);
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}
