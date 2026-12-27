import { useState, useEffect } from "react";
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
  MousePointer2,
} from "lucide-react";
import { PinData } from "./types";
import { CanvasElement, FONT_FAMILIES } from "@/components/template-builder/types";

interface EditorToolbarProps {
  selectedPin: PinData | null;
  selectedElementId: string | null;
  onUpdateElement: (pinId: string, elementId: string, updates: Partial<CanvasElement["styles"]>) => void;
  onClose: () => void;
  onSaveDesign?: () => void;
  onPickImage?: () => void;
  hasGeneratedPins: boolean;
}

export const EditorToolbar = ({
  selectedPin,
  selectedElementId,
  onUpdateElement,
  onClose,
  onSaveDesign,
  onPickImage,
  hasGeneratedPins,
}: EditorToolbarProps) => {
  // Find selected element
  const selectedElement = selectedPin?.templateElements?.find(el => el.id === selectedElementId);
  const isTextElement = selectedElement?.type === "text";
  const isImageElement = selectedElement?.type === "image";

  // Local state for controls
  const [fontFamily, setFontFamily] = useState(selectedElement?.styles?.fontFamily || "Inter");
  const [fontSize, setFontSize] = useState(selectedElement?.styles?.fontSize || 48);
  const [alignment, setAlignment] = useState<"left" | "center" | "right">(
    (selectedElement?.styles?.textAlign as "left" | "center" | "right") || "center"
  );
  const [isBold, setIsBold] = useState(
    selectedElement?.styles?.fontWeight === "bold" || 
    (typeof selectedElement?.styles?.fontWeight === "number" && selectedElement.styles.fontWeight >= 700)
  );
  const [isItalic, setIsItalic] = useState(
    (selectedElement?.styles as { fontStyle?: string })?.fontStyle === "italic"
  );
  const [isUppercase, setIsUppercase] = useState(selectedElement?.styles?.textTransform === "uppercase");

  // Sync local state when element changes
  useEffect(() => {
    if (selectedElement && isTextElement) {
      setFontFamily(selectedElement.styles?.fontFamily || "Inter");
      setFontSize(selectedElement.styles?.fontSize || 48);
      setAlignment((selectedElement.styles?.textAlign as "left" | "center" | "right") || "center");
      setIsBold(
        selectedElement.styles?.fontWeight === "bold" || 
        (typeof selectedElement.styles?.fontWeight === "number" && selectedElement.styles.fontWeight >= 700)
      );
      setIsItalic(
        (selectedElement.styles as { fontStyle?: string })?.fontStyle === "italic"
      );
      setIsUppercase(selectedElement.styles?.textTransform === "uppercase");
    }
  }, [selectedElementId, selectedElement, isTextElement]);

  const updateStyle = (updates: Partial<CanvasElement["styles"]>) => {
    if (selectedPin && selectedElementId) {
      onUpdateElement(selectedPin.id, selectedElementId, updates);
    }
  };

  const handleFontChange = (font: string) => {
    setFontFamily(font);
    updateStyle({ fontFamily: font });
  };

  const handleFontSizeChange = (delta: number) => {
    const newSize = Math.max(12, Math.min(200, fontSize + delta));
    setFontSize(newSize);
    updateStyle({ fontSize: newSize });
  };

  const handleAlignmentChange = (align: "left" | "center" | "right") => {
    setAlignment(align);
    updateStyle({ textAlign: align });
  };

  const handleBoldToggle = () => {
    const newBold = !isBold;
    setIsBold(newBold);
    updateStyle({ fontWeight: newBold ? "bold" : "normal" });
  };

  const handleItalicToggle = () => {
    const newItalic = !isItalic;
    setIsItalic(newItalic);
    updateStyle({ fontStyle: newItalic ? "italic" : "normal" } as any);
  };

  const handleUppercaseToggle = () => {
    const newUppercase = !isUppercase;
    setIsUppercase(newUppercase);
    updateStyle({ textTransform: newUppercase ? "uppercase" : "none" });
  };

  // Only show when an element is selected
  if (!hasGeneratedPins || !selectedElement) return null;

  return (
    <div className="sticky top-[4.5rem] z-20 bg-card/95 backdrop-blur-sm border-b shadow-lg">
      <div className="flex items-center justify-between px-4 py-2">
        {/* Left side - Context-aware editing controls */}
        <div className="flex items-center gap-1">
          {/* Current selection indicator */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 border border-primary/30 rounded-lg">
            <MousePointer2 className="h-3.5 w-3.5 text-primary" />
            <span className="text-xs font-medium text-primary">
              Editing: {selectedElement.name || selectedElement.type}
            </span>
          </div>

          <Separator orientation="vertical" className="h-6 mx-2" />

          {/* Text Controls - Only show when text element is selected */}
          {isTextElement && selectedElement && (
            <>
              {/* Font Family */}
              <Select value={fontFamily} onValueChange={handleFontChange}>
                <SelectTrigger className="w-28 h-8 text-xs border-0 bg-muted/50">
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
                  className="h-8 w-8"
                  onClick={() => handleFontSizeChange(-4)}
                >
                  <Minus className="h-3 w-3" />
                </Button>
                <span className="text-xs w-8 text-center font-medium">{fontSize}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => handleFontSizeChange(4)}
                >
                  <Plus className="h-3 w-3" />
                </Button>
              </div>

              <Separator orientation="vertical" className="h-6 mx-1" />

              {/* Bold/Italic */}
              <div className="flex items-center bg-muted/50 rounded-md">
                <Button
                  variant={isBold ? "secondary" : "ghost"}
                  size="icon"
                  className="h-8 w-8"
                  onClick={handleBoldToggle}
                >
                  <Bold className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant={isItalic ? "secondary" : "ghost"}
                  size="icon"
                  className="h-8 w-8"
                  onClick={handleItalicToggle}
                >
                  <Italic className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant={isUppercase ? "secondary" : "ghost"}
                  size="icon"
                  className="h-8 w-8"
                  onClick={handleUppercaseToggle}
                  title="Toggle uppercase"
                >
                  <CaseSensitive className="h-3.5 w-3.5" />
                </Button>
              </div>

              <Separator orientation="vertical" className="h-6 mx-1" />

              {/* Alignment Controls */}
              <div className="flex items-center bg-muted/50 rounded-md">
                <Button
                  variant={alignment === "left" ? "secondary" : "ghost"}
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => handleAlignmentChange("left")}
                >
                  <AlignLeft className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant={alignment === "center" ? "secondary" : "ghost"}
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => handleAlignmentChange("center")}
                >
                  <AlignCenter className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant={alignment === "right" ? "secondary" : "ghost"}
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => handleAlignmentChange("right")}
                >
                  <AlignRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            </>
          )}

          {/* Image Controls - Only show when image element is selected */}
          {isImageElement && selectedElement && (
            <>
              <Button variant="outline" size="sm" className="gap-1.5" onClick={onPickImage}>
                <Upload className="h-3.5 w-3.5" />
                Pick Image
              </Button>
              <Button variant="outline" size="sm" className="gap-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                AI Image
              </Button>
            </>
          )}

          {/* No element selected message */}
          {!selectedElement && (
            <span className="text-xs text-muted-foreground px-2">
              Click an element on any pin to edit
            </span>
          )}
        </div>

        {/* Right side - Close */}
        <div className="flex items-center gap-2">
          {selectedElement && (
            <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
              Editing: {selectedElement.name || selectedElement.type}
            </span>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};
