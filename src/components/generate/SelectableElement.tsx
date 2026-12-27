import { useState, useRef } from "react";
import { CanvasElement } from "@/components/template-builder/types";
import { TemplateElement } from "./TemplateElement";
import { cn } from "@/lib/utils";

interface SelectableElementProps {
  element: CanvasElement;
  scale: number;
  isSelected: boolean;
  isHovered: boolean;
  onSelect: (element: CanvasElement) => void;
  onHover: (element: CanvasElement | null) => void;
  onDoubleClick?: (element: CanvasElement) => void;
}

export const SelectableElement = ({
  element,
  scale,
  isSelected,
  isHovered,
  onSelect,
  onHover,
  onDoubleClick,
}: SelectableElementProps) => {
  const elementRef = useRef<HTMLDivElement>(null);
  
  // Only text and image elements should be selectable
  const isSelectable = element.type === "text" || element.type === "image";
  
  // Don't render selection UI for background rectangles
  const isBackground = element.name === "Background" || 
                       element.name === "Dark Overlay" ||
                       element.name === "Gradient Overlay" ||
                       element.name === "Top Gradient" ||
                       element.name === "Bottom Panel" ||
                       element.name === "Center Overlay" ||
                       element.name?.includes("Overlay") ||
                       element.name?.includes("Half");

  const handleClick = (e: React.MouseEvent) => {
    if (!isSelectable || isBackground) return;
    e.stopPropagation();
    onSelect(element);
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    if (!isSelectable || isBackground) return;
    e.stopPropagation();
    onDoubleClick?.(element);
  };

  const handleMouseEnter = () => {
    if (!isSelectable || isBackground) return;
    onHover(element);
  };

  const handleMouseLeave = () => {
    onHover(null);
  };

  // Selection handle positions (corners)
  const handleSize = 8 * scale;
  const handleOffset = -handleSize / 2;

  return (
    <div
      ref={elementRef}
      className={cn(
        "absolute transition-all duration-100",
        isSelectable && !isBackground && "cursor-pointer"
      )}
      style={{
        left: element.x * scale,
        top: element.y * scale,
        width: element.width * scale,
        height: element.height * scale,
        zIndex: element.zIndex + (isSelected ? 100 : isHovered ? 50 : 0),
      }}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Render the actual element at relative position 0,0 */}
      <div
        style={{
          position: "absolute",
          left: -element.x * scale,
          top: -element.y * scale,
          width: element.width * scale + element.x * scale,
          height: element.height * scale + element.y * scale,
          pointerEvents: "none",
        }}
      >
        <TemplateElement element={element} scale={scale} />
      </div>

      {/* Selection border */}
      {isSelected && isSelectable && !isBackground && (
        <>
          {/* Cyan/Teal selection border - matches competitor */}
          <div
            className="absolute inset-0 border-2 border-cyan-500 pointer-events-none"
            style={{ borderRadius: 2 }}
          />

          {/* Corner handles - cyan/teal color scheme */}
          {/* Top-left */}
          <div
            className="absolute bg-white border-2 border-cyan-500 rounded-sm shadow-sm"
            style={{
              width: handleSize,
              height: handleSize,
              left: handleOffset,
              top: handleOffset,
            }}
          />
          {/* Top-right */}
          <div
            className="absolute bg-white border-2 border-cyan-500 rounded-sm shadow-sm"
            style={{
              width: handleSize,
              height: handleSize,
              right: handleOffset,
              top: handleOffset,
            }}
          />
          {/* Bottom-left */}
          <div
            className="absolute bg-white border-2 border-cyan-500 rounded-sm shadow-sm"
            style={{
              width: handleSize,
              height: handleSize,
              left: handleOffset,
              bottom: handleOffset,
            }}
          />
          {/* Bottom-right */}
          <div
            className="absolute bg-white border-2 border-cyan-500 rounded-sm shadow-sm"
            style={{
              width: handleSize,
              height: handleSize,
              right: handleOffset,
              bottom: handleOffset,
            }}
          />

          {/* Edge handles (center of each edge) */}
          {/* Top center */}
          <div
            className="absolute bg-white border-2 border-cyan-500 rounded-sm shadow-sm"
            style={{
              width: handleSize,
              height: handleSize,
              left: '50%',
              top: handleOffset,
              transform: 'translateX(-50%)',
            }}
          />
          {/* Bottom center */}
          <div
            className="absolute bg-white border-2 border-cyan-500 rounded-sm shadow-sm"
            style={{
              width: handleSize,
              height: handleSize,
              left: '50%',
              bottom: handleOffset,
              transform: 'translateX(-50%)',
            }}
          />
          {/* Left center */}
          <div
            className="absolute bg-white border-2 border-cyan-500 rounded-sm shadow-sm"
            style={{
              width: handleSize,
              height: handleSize,
              left: handleOffset,
              top: '50%',
              transform: 'translateY(-50%)',
            }}
          />
          {/* Right center */}
          <div
            className="absolute bg-white border-2 border-cyan-500 rounded-sm shadow-sm"
            style={{
              width: handleSize,
              height: handleSize,
              right: handleOffset,
              top: '50%',
              transform: 'translateY(-50%)',
            }}
          />

          {/* Element type indicator - cyan themed */}
          <div
            className="absolute -top-6 left-0 px-2 py-0.5 bg-cyan-500 text-white text-[10px] font-medium rounded whitespace-nowrap shadow-sm"
            style={{ fontSize: Math.max(10 * scale * 3, 8) }}
          >
            {element.type === "text" ? "Text" : "Image"}
          </div>
        </>
      )}

      {/* Hover border - subtle cyan hint */}
      {isHovered && !isSelected && isSelectable && !isBackground && (
        <div
          className="absolute inset-0 border-2 border-cyan-400/50 pointer-events-none"
          style={{ borderRadius: 2 }}
        />
      )}
    </div>
  );
};
