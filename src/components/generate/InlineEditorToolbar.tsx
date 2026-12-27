import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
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
  Type,
  Check,
  Minus,
  Plus,
} from "lucide-react";
import { PinData, ColorPalette } from "./types";
import { FONT_FAMILIES } from "@/components/template-builder/types";

interface InlineEditorToolbarProps {
  pin: PinData;
  onUpdate: (updatedPin: PinData) => void;
  palettes: ColorPalette[];
  templates: { id: string; name: string }[];
  onClose: () => void;
}

export const InlineEditorToolbar = ({
  pin,
  onUpdate,
  palettes,
  templates,
  onClose,
}: InlineEditorToolbarProps) => {
  const [selectedFont, setSelectedFont] = useState("Inter");
  const [fontSize, setFontSize] = useState(72);

  const [alignment, setAlignment] = useState<"left" | "center" | "right">("center");

  const updateTextStyles = (updates: { fontFamily?: string; fontSize?: number; textAlign?: "left" | "center" | "right" }) => {
    const updatedElements = pin.templateElements?.map(el => {
      if (el.type === "text" && (el.name?.toLowerCase().includes("title") || el.name?.toLowerCase().includes("headline"))) {
        return {
          ...el,
          styles: {
            ...el.styles,
            ...(updates.fontFamily && { fontFamily: updates.fontFamily }),
            ...(updates.fontSize && { fontSize: updates.fontSize }),
            ...(updates.textAlign && { textAlign: updates.textAlign }),
          },
        };
      }
      return el;
    }) || [];

    onUpdate({ ...pin, templateElements: updatedElements });
  };

  const handleFontChange = (font: string) => {
    setSelectedFont(font);
    updateTextStyles({ fontFamily: font });
  };

  const handleFontSizeChange = (delta: number) => {
    const newSize = Math.max(24, Math.min(120, fontSize + delta));
    setFontSize(newSize);
    updateTextStyles({ fontSize: newSize });
  };

  const handleAlignmentChange = (align: "left" | "center" | "right") => {
    setAlignment(align);
    updateTextStyles({ textAlign: align });
  };

  const templateDisplayName = pin.templateId?.replace("premium-", "").replace(/-/g, " ") || "Template";

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-background border rounded-xl shadow-2xl p-2 flex items-center gap-1 animate-in fade-in slide-in-from-top-2 duration-200">
      {/* Font Family */}
      <Select value={selectedFont} onValueChange={handleFontChange}>
        <SelectTrigger className="w-32 h-8 text-xs">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {FONT_FAMILIES.map((font) => (
            <SelectItem key={font} value={font} style={{ fontFamily: font }}>
              {font}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Separator orientation="vertical" className="h-6" />

      {/* Font Size Controls */}
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={() => handleFontSizeChange(-4)}
        >
          <Minus className="h-3 w-3" />
        </Button>
        <span className="text-xs w-8 text-center font-medium">{fontSize}</span>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={() => handleFontSizeChange(4)}
        >
          <Plus className="h-3 w-3" />
        </Button>
      </div>

      <Separator orientation="vertical" className="h-6" />

      {/* Alignment Controls */}
      <div className="flex items-center bg-muted rounded-md p-0.5">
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

      <Separator orientation="vertical" className="h-6" />

      {/* Color Palette */}
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="sm" className="gap-1.5">
            <div 
              className="w-4 h-4 rounded-full border"
              style={{ backgroundColor: pin.palette.text }}
            />
            <span className="text-xs">{pin.palette.name}</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-48 p-2">
          <div className="grid grid-cols-4 gap-1">
            {palettes.map((palette) => (
              <button
                key={palette.name}
                onClick={() => onUpdate({ ...pin, palette })}
                className={`p-2 rounded-lg border-2 transition-all ${
                  pin.palette.name === palette.name
                    ? "border-primary"
                    : "border-transparent hover:border-border"
                }`}
                style={{ backgroundColor: palette.bg }}
                title={palette.name}
              >
                <div className="flex gap-0.5 justify-center">
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: palette.text }}
                  />
                  <div
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: palette.accent }}
                  />
                </div>
                {pin.palette.name === palette.name && (
                  <Check className="h-2 w-2 mx-auto mt-1" style={{ color: palette.text }} />
                )}
              </button>
            ))}
          </div>
        </PopoverContent>
      </Popover>

      {/* Template Selection */}
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="sm" className="gap-1.5">
            <Type className="h-4 w-4" />
            <span className="text-xs">{templateDisplayName}</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-40 p-1">
          <div className="space-y-0.5">
            {templates.map((t) => (
              <button
                key={t.id}
                onClick={() => onUpdate({ ...pin, templateId: t.id })}
                className={`w-full text-left px-2 py-1.5 rounded text-sm transition-colors ${
                  pin.templateId === t.id
                    ? "bg-primary/10 text-primary"
                    : "hover:bg-muted"
                }`}
              >
                {t.name}
                {pin.templateId === t.id && (
                  <Check className="h-3 w-3 float-right mt-0.5" />
                )}
              </button>
            ))}
          </div>
        </PopoverContent>
      </Popover>

      <Separator orientation="vertical" className="h-6" />

      {/* Close */}
      <Button
        variant="ghost"
        size="sm"
        onClick={onClose}
        className="text-muted-foreground"
      >
        Done
      </Button>
    </div>
  );
};
