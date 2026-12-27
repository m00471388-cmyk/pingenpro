import { useState, useRef, useEffect, useCallback } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Type,
  Image,
  MousePointer,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Plus,
  Minus,
  X,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";

type EditableField = "title" | "cta" | "siteName" | "image" | null;

interface InlinePinEditorProps {
  title: string;
  cta: string;
  siteName: string;
  imageUrl: string;
  onUpdate: (updates: { title?: string; cta?: string; siteName?: string; imageUrl?: string }) => void;
  onClose: () => void;
}

export const InlinePinEditor = ({
  title,
  cta,
  siteName,
  imageUrl,
  onUpdate,
  onClose,
}: InlinePinEditorProps) => {
  const [activeField, setActiveField] = useState<EditableField>(null);
  const [editTitle, setEditTitle] = useState(title);
  const [editCta, setEditCta] = useState(cta);
  const [editSiteName, setEditSiteName] = useState(siteName);
  const [editImageUrl, setEditImageUrl] = useState(imageUrl);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSave = useCallback(() => {
    onUpdate({
      title: editTitle,
      cta: editCta,
      siteName: editSiteName,
      imageUrl: editImageUrl,
    });
    setActiveField(null);
  }, [editTitle, editCta, editSiteName, editImageUrl, onUpdate]);

  const handleFieldClick = (e: React.MouseEvent, field: EditableField) => {
    e.stopPropagation();
    setActiveField(field);
  };

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-20"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Semi-transparent overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />

      {/* Close / Save bar */}
      <div className="absolute top-1 right-1 z-30 flex gap-1">
        <Button
          size="icon"
          variant="secondary"
          className="h-6 w-6 rounded-full shadow-md"
          onClick={(e) => { e.stopPropagation(); handleSave(); onClose(); }}
        >
          <Check className="h-3 w-3" />
        </Button>
        <Button
          size="icon"
          variant="secondary"
          className="h-6 w-6 rounded-full shadow-md"
          onClick={(e) => { e.stopPropagation(); onClose(); }}
        >
          <X className="h-3 w-3" />
        </Button>
      </div>

      {/* Editable fields overlay */}
      <div className="absolute inset-0 z-25 flex flex-col justify-between p-3 pointer-events-none">
        {/* Title area - top/center */}
        <div className="pointer-events-auto mt-auto mb-2">
          <div
            className={cn(
              "rounded-md p-1.5 cursor-pointer transition-all border-2",
              activeField === "title"
                ? "border-primary bg-white/95 shadow-lg"
                : "border-transparent hover:border-primary/50 hover:bg-white/30"
            )}
            onClick={(e) => handleFieldClick(e, "title")}
          >
            {activeField === "title" ? (
              <textarea
                autoFocus
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onBlur={handleSave}
                className="w-full bg-transparent text-xs font-bold text-foreground resize-none outline-none min-h-[40px]"
                rows={3}
                onClick={(e) => e.stopPropagation()}
              />
            ) : (
              <p className="text-xs font-bold text-white drop-shadow-md line-clamp-3">
                ✏️ {editTitle || "Click to edit title"}
              </p>
            )}
          </div>
        </div>

        {/* Bottom controls: site name + CTA */}
        <div className="pointer-events-auto space-y-1.5">
          {/* Site name */}
          <div
            className={cn(
              "rounded-md p-1 cursor-pointer transition-all border",
              activeField === "siteName"
                ? "border-primary bg-white/95 shadow-lg"
                : "border-transparent hover:border-primary/50 hover:bg-white/30"
            )}
            onClick={(e) => handleFieldClick(e, "siteName")}
          >
            {activeField === "siteName" ? (
              <Input
                autoFocus
                value={editSiteName}
                onChange={(e) => setEditSiteName(e.target.value)}
                onBlur={handleSave}
                className="h-6 text-[10px] border-0 p-1 bg-transparent"
                placeholder="Site name"
                onClick={(e) => e.stopPropagation()}
              />
            ) : (
              <p className="text-[10px] text-white/80 drop-shadow-md">
                ✏️ {editSiteName || "Click to edit site name"}
              </p>
            )}
          </div>

          {/* CTA */}
          <div
            className={cn(
              "rounded-md p-1 cursor-pointer transition-all border",
              activeField === "cta"
                ? "border-primary bg-white/95 shadow-lg"
                : "border-transparent hover:border-primary/50 hover:bg-white/30"
            )}
            onClick={(e) => handleFieldClick(e, "cta")}
          >
            {activeField === "cta" ? (
              <Input
                autoFocus
                value={editCta}
                onChange={(e) => setEditCta(e.target.value)}
                onBlur={handleSave}
                className="h-6 text-[10px] border-0 p-1 bg-transparent"
                placeholder="CTA text"
                onClick={(e) => e.stopPropagation()}
              />
            ) : (
              <p className="text-[10px] text-white font-medium bg-white/20 rounded px-2 py-0.5 inline-block drop-shadow-md">
                ✏️ {editCta || "Read More"}
              </p>
            )}
          </div>

          {/* Image URL */}
          <div
            className={cn(
              "rounded-md p-1 cursor-pointer transition-all border",
              activeField === "image"
                ? "border-primary bg-white/95 shadow-lg"
                : "border-transparent hover:border-primary/50 hover:bg-white/30"
            )}
            onClick={(e) => handleFieldClick(e, "image")}
          >
            {activeField === "image" ? (
              <Input
                autoFocus
                value={editImageUrl}
                onChange={(e) => setEditImageUrl(e.target.value)}
                onBlur={handleSave}
                className="h-6 text-[10px] border-0 p-1 bg-transparent"
                placeholder="Image URL"
                onClick={(e) => e.stopPropagation()}
              />
            ) : (
              <p className="text-[10px] text-white/70 flex items-center gap-1 drop-shadow-md">
                <Image className="h-2.5 w-2.5" /> Change image
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
