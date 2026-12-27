import { useState } from "react";
import { CanvasElement, CanvasSize } from "@/components/template-builder/types";
import { SelectableElement } from "./SelectableElement";
import { TemplateElement } from "./TemplateElement";

interface InteractivePinRendererProps {
  elements: CanvasElement[];
  canvasSize: CanvasSize;
  scale?: number;
  selectedElementId?: string | null;
  onElementSelect?: (element: CanvasElement | null) => void;
  onElementDoubleClick?: (element: CanvasElement) => void;
  className?: string;
  interactive?: boolean;
}

export const InteractivePinRenderer = ({
  elements,
  canvasSize,
  scale = 0.2,
  selectedElementId,
  onElementSelect,
  onElementDoubleClick,
  className = "",
  interactive = true,
}: InteractivePinRendererProps) => {
  const [hoveredElement, setHoveredElement] = useState<CanvasElement | null>(null);
  
  const scaledWidth = canvasSize.width * scale;
  const scaledHeight = canvasSize.height * scale;

  // Sort elements by zIndex for proper layering
  const sortedElements = [...elements].sort((a, b) => a.zIndex - b.zIndex);

  const handleCanvasClick = (e: React.MouseEvent) => {
    // Only deselect if clicking on the canvas background
    if (e.target === e.currentTarget) {
      onElementSelect?.(null);
    }
  };

  if (!interactive) {
    // Non-interactive mode - just render elements
    return (
      <div
        className={`relative overflow-hidden ${className}`}
        style={{
          width: scaledWidth,
          height: scaledHeight,
        }}
      >
        {sortedElements.map((element) => (
          <TemplateElement key={element.id} element={element} scale={scale} />
        ))}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        width: scaledWidth,
        height: scaledHeight,
      }}
      onClick={handleCanvasClick}
    >
      {sortedElements.map((element) => {
        // For non-interactive elements (backgrounds, overlays), render normally
        const isInteractive = element.type === "text" || element.type === "image";
        const isBackground = element.name === "Background" || 
                             element.name?.includes("Overlay") ||
                             element.name?.includes("Half") ||
                             element.name?.includes("Gradient");

        if (!isInteractive || isBackground) {
          return <TemplateElement key={element.id} element={element} scale={scale} />;
        }

        return (
          <SelectableElement
            key={element.id}
            element={element}
            scale={scale}
            isSelected={selectedElementId === element.id}
            isHovered={hoveredElement?.id === element.id}
            onSelect={(el) => onElementSelect?.(el)}
            onHover={setHoveredElement}
            onDoubleClick={onElementDoubleClick}
          />
        );
      })}
    </div>
  );
};
