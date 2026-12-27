import { CanvasElement, CanvasSize } from "@/components/template-builder/types";
import { TemplateElement } from "./TemplateElement";

interface PinTemplateRendererProps {
  elements: CanvasElement[];
  canvasSize: CanvasSize;
  scale?: number;
  onClick?: () => void;
  className?: string;
}

export const PinTemplateRenderer = ({
  elements,
  canvasSize,
  scale = 0.2,
  onClick,
  className = "",
}: PinTemplateRendererProps) => {
  const scaledWidth = canvasSize.width * scale;
  const scaledHeight = canvasSize.height * scale;

  // Sort elements by zIndex for proper layering
  const sortedElements = [...elements].sort((a, b) => a.zIndex - b.zIndex);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        width: scaledWidth,
        height: scaledHeight,
      }}
      onClick={onClick}
    >
      {sortedElements.map((element) => (
        <TemplateElement key={element.id} element={element} scale={scale} />
      ))}
    </div>
  );
};
