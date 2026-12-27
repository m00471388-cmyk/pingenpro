import { useState } from "react";
import { GripVertical } from "lucide-react";

interface DraggableImageProps {
  src: string;
  alt?: string;
  className?: string;
  onDragStart?: (imageUrl: string) => void;
}

export const DraggableImage = ({
  src,
  alt = "",
  className = "",
  onDragStart,
}: DraggableImageProps) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData("text/plain", src);
    e.dataTransfer.setData("application/x-stock-image", src);
    e.dataTransfer.effectAllowed = "copy";
    setIsDragging(true);
    onDragStart?.(src);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className={`
        relative group cursor-grab active:cursor-grabbing
        ${isDragging ? "opacity-50 scale-95" : ""}
        ${className}
      `}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = "none";
        }}
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
        <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 rounded-full p-1">
          <GripVertical className="h-4 w-4 text-white" />
        </div>
      </div>
    </div>
  );
};
