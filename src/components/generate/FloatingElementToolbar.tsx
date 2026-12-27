import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  Minus,
  Plus,
  Sparkles,
  Upload,
  CaseSensitive,
  X,
  GripVertical,
  Trash2,
} from "lucide-react";
import { CanvasElement, FONT_FAMILIES } from "@/components/template-builder/types";
import { cn } from "@/lib/utils";

interface FloatingElementToolbarProps {
  element: CanvasElement;
  position: { x: number; y: number };
  containerRect: DOMRect | null;
  onUpdateElement: (updates: Partial<CanvasElement["styles"]>) => void;
  onDeleteElement?: () => void;
  onClose: () => void;
  onPickImage?: () => void;
  onGenerateAIImage?: () => void;
}

export const FloatingElementToolbar = ({
  element,
  position,
  containerRect,
  onUpdateElement,
  onDeleteElement,
  onClose,
  onPickImage,
  onGenerateAIImage,
}: FloatingElementToolbarProps) => {
  const toolbarRef = useRef<HTMLDivElement>(null);
  const isTextElement = element.type === "text";
  const isImageElement = element.type === "image";

  // Local state for controls
  const [fontFamily, setFontFamily] = useState(element.styles?.fontFamily || "Inter");
  const [fontSize, setFontSize] = useState(element.styles?.fontSize || 48);
  const [alignment, setAlignment] = useState<"left" | "center" | "right">(
    (element.styles?.textAlign as "left" | "center" | "right") || "center"
  );
  const [isBold, setIsBold] = useState(
    element.styles?.fontWeight === "bold" || 
    (typeof element.styles?.fontWeight === "number" && element.styles.fontWeight >= 700)
  );
  const [isItalic, setIsItalic] = useState(
    (element.styles as { fontStyle?: string })?.fontStyle === "italic"
  );
  const [isUppercase, setIsUppercase] = useState(element.styles?.textTransform === "uppercase");

  // Calculate toolbar position
  const [toolbarPosition, setToolbarPosition] = useState({ top: 0, left: 0 });

  useEffect(() => {
    if (!toolbarRef.current || !containerRect) return;

    const toolbarHeight = toolbarRef.current.offsetHeight || 44;
    const toolbarWidth = toolbarRef.current.offsetWidth || 400;
    
    // Position above element if there's room, otherwise below
    let top = position.y - toolbarHeight - 8;
    if (top < 80) { // Account for navbar
      top = position.y + 40;
    }
    
    // Center horizontally on element, constrained to viewport
    let left = position.x - toolbarWidth / 2;
    left = Math.max(8, Math.min(left, window.innerWidth - toolbarWidth - 8));
    
    setToolbarPosition({ top, left });
  }, [position, containerRect]);

  // Sync local state when element changes
  useEffect(() => {
    if (isTextElement) {
      setFontFamily(element.styles?.fontFamily || "Inter");
      setFontSize(element.styles?.fontSize || 48);
      setAlignment((element.styles?.textAlign as "left" | "center" | "right") || "center");
      setIsBold(
        element.styles?.fontWeight === "bold" || 
        (typeof element.styles?.fontWeight === "number" && element.styles.fontWeight >= 700)
      );
      setIsItalic((element.styles as { fontStyle?: string })?.fontStyle === "italic");
      setIsUppercase(element.styles?.textTransform === "uppercase");
    }
  }, [element.id, element.styles, isTextElement]);

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (toolbarRef.current && !toolbarRef.current.contains(e.target as Node)) {
        // Don't close if clicking on the element itself
        const target = e.target as HTMLElement;
        if (target.closest('[data-element-id]')) return;
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  const handleFontChange = (font: string) => {
    setFontFamily(font);
    onUpdateElement({ fontFamily: font });
  };

  const handleFontSizeChange = (delta: number) => {
    const newSize = Math.max(12, Math.min(200, fontSize + delta));
    setFontSize(newSize);
    onUpdateElement({ fontSize: newSize });
  };

  const handleAlignmentChange = (align: "left" | "center" | "right") => {
    setAlignment(align);
    onUpdateElement({ textAlign: align });
  };

  const handleBoldToggle = () => {
    const newBold = !isBold;
    setIsBold(newBold);
    onUpdateElement({ fontWeight: newBold ? "bold" : "normal" });
  };

  const handleItalicToggle = () => {
    const newItalic = !isItalic;
    setIsItalic(newItalic);
    onUpdateElement({ fontStyle: newItalic ? "italic" : "normal" } as any);
  };

  const handleUppercaseToggle = () => {
    const newUppercase = !isUppercase;
    setIsUppercase(newUppercase);
    onUpdateElement({ textTransform: newUppercase ? "uppercase" : "none" });
  };

  return (
    <div
      ref={toolbarRef}
      className={cn(
        "fixed z-[100] flex items-center gap-1 px-2 py-1.5",
        "bg-popover/95 backdrop-blur-md border shadow-xl rounded-lg",
        "animate-in fade-in-0 zoom-in-95 duration-150"
      )}
      style={{
        top: toolbarPosition.top,
        left: toolbarPosition.left,
      }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Drag handle indicator */}
      <div className="flex items-center gap-1 px-1 border-r pr-2 mr-1">
        <GripVertical className="h-4 w-4 text-muted-foreground/50" />
        <span className="text-xs font-medium text-muted-foreground max-w-20 truncate">
          {element.name || element.type}
        </span>
      </div>

      {/* Text Controls */}
      {isTextElement && (
        <>
          {/* Font Family */}
          <Select value={fontFamily} onValueChange={handleFontChange}>
            <SelectTrigger className="w-24 h-7 text-xs border-0 bg-muted/50">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {FONT_FAMILIES.map((font) => (
                <SelectItem 
                  key={font} 
                  value={font} 
                  style={{ fontFamily: font }}
                  className="text-sm"
                >
                  {font}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Font Size Controls */}
          <div className="flex items-center bg-muted/50 rounded-md">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => handleFontSizeChange(-4)}
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="text-xs w-7 text-center font-medium">{fontSize}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => handleFontSizeChange(4)}
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>

          <Separator orientation="vertical" className="h-5 mx-1" />

          {/* Bold/Italic/Uppercase */}
          <div className="flex items-center">
            <Button
              variant={isBold ? "secondary" : "ghost"}
              size="icon"
              className="h-7 w-7"
              onClick={handleBoldToggle}
            >
              <Bold className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant={isItalic ? "secondary" : "ghost"}
              size="icon"
              className="h-7 w-7"
              onClick={handleItalicToggle}
            >
              <Italic className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant={isUppercase ? "secondary" : "ghost"}
              size="icon"
              className="h-7 w-7"
              onClick={handleUppercaseToggle}
              title="Toggle uppercase"
            >
              <CaseSensitive className="h-3.5 w-3.5" />
            </Button>
          </div>

          <Separator orientation="vertical" className="h-5 mx-1" />

          {/* Alignment Controls */}
          <div className="flex items-center">
            <Button
              variant={alignment === "left" ? "secondary" : "ghost"}
              size="icon"
              className="h-7 w-7"
              onClick={() => handleAlignmentChange("left")}
            >
              <AlignLeft className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant={alignment === "center" ? "secondary" : "ghost"}
              size="icon"
              className="h-7 w-7"
              onClick={() => handleAlignmentChange("center")}
            >
              <AlignCenter className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant={alignment === "right" ? "secondary" : "ghost"}
              size="icon"
              className="h-7 w-7"
              onClick={() => handleAlignmentChange("right")}
            >
              <AlignRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </>
      )}

      {/* Image Controls */}
      {isImageElement && (
        <>
          <Button variant="ghost" size="sm" className="h-7 gap-1.5 text-xs" onClick={onPickImage}>
            <Upload className="h-3.5 w-3.5" />
            Replace
          </Button>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost" 
                size="sm" 
                className="h-7 gap-1.5 text-xs"
                onClick={onGenerateAIImage}
              >
                <Sparkles className="h-3.5 w-3.5" />
                AI Image
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Generate AI image for this element</p>
            </TooltipContent>
          </Tooltip>
        </>
      )}

      <Separator orientation="vertical" className="h-5 mx-1" />

      {/* Delete */}
      {onDeleteElement && (
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-destructive hover:text-destructive hover:bg-destructive/10"
          onClick={onDeleteElement}
        >
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      )}

      {/* Close */}
      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7"
        onClick={onClose}
      >
        <X className="h-3.5 w-3.5" />
      </Button>
    </div>
  );
};
