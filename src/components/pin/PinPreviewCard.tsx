import { useRef, useEffect, useState } from "react";
import { pinTemplateRegistry } from "./templates";
import type { PinTemplateProps } from "./templates/types";
import type { StyleOverrides } from "@/components/generate/types";

interface PinPreviewCardProps extends PinTemplateProps {
  templateVariant: number;
  className?: string;
  styleOverrides?: StyleOverrides;
  onRendered?: (container: HTMLDivElement) => void;
}

const FALLBACK_TEMPLATE_KEY: number | undefined = (() => {
  const keys = Object.keys(pinTemplateRegistry)
    .map((k) => Number(k))
    .filter((n) => Number.isFinite(n))
    .sort((a, b) => a - b);
  return keys[0];
})();

export default function PinPreviewCard({ templateVariant, className, onRendered, styleOverrides, ...props }: PinPreviewCardProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.26);
  const onRenderedCalled = useRef(false);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const width = entry.contentRect.width;
        if (width > 0) setScale(width / 1000);
      }
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Fire onRendered callback once after the template mounts
  useEffect(() => {
    if (!onRendered || !innerRef.current || onRenderedCalled.current) return;
    // Use a short delay to let the template fully render and compute styles
    const timer = setTimeout(() => {
      if (innerRef.current) {
        onRendered(innerRef.current);
        onRenderedCalled.current = true;
      }
    }, 150);
    return () => clearTimeout(timer);
  }, [onRendered, templateVariant]);

  // Reset the called flag when templateVariant changes
  useEffect(() => {
    onRenderedCalled.current = false;
  }, [templateVariant]);

  const Template =
    pinTemplateRegistry[templateVariant] ||
    (FALLBACK_TEMPLATE_KEY ? pinTemplateRegistry[FALLBACK_TEMPLATE_KEY] : undefined);

  if (!Template) return null;

  return (
    <div
      ref={wrapperRef}
      className={className}
      style={{ width: "100%", aspectRatio: "2/3", overflow: "hidden", position: "relative", borderRadius: 0 }}
    >
      <div
        ref={innerRef}
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          width: 1000,
          height: 1500,
          position: "absolute",
          top: 0,
          left: 0,
        }}
      >
        <Template {...props} styleOverrides={styleOverrides} />
      </div>
    </div>
  );
}

