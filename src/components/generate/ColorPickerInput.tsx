import { useState, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface ColorPickerInputProps {
  label: string;
  value: string;
  onChange: (color: string) => void;
  className?: string;
}

const PRESET_COLORS = [
  "#E11D48", "#DC2626", "#EA580C", "#D97706", "#CA8A04",
  "#65A30D", "#16A34A", "#0D9488", "#0891B2", "#0284C7",
  "#2563EB", "#4F46E5", "#7C3AED", "#9333EA", "#C026D3",
  "#DB2777", "#1E293B", "#334155", "#475569", "#FFFFFF",
];

export const ColorPickerInput = ({ 
  label, 
  value, 
  onChange,
  className 
}: ColorPickerInputProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState(value);
  const colorInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    
    // Validate hex color
    if (/^#[0-9A-Fa-f]{6}$/.test(newValue) || /^#[0-9A-Fa-f]{3}$/.test(newValue)) {
      onChange(newValue);
    }
  };

  const handleColorPickerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    onChange(newValue);
  };

  const handlePresetClick = (color: string) => {
    setInputValue(color);
    onChange(color);
    setIsOpen(false);
  };

  return (
    <div className={cn("space-y-1.5", className)}>
      <Label className="text-xs font-medium text-muted-foreground">{label}</Label>
      <div className="flex gap-2">
        <Popover open={isOpen} onOpenChange={setIsOpen}>
          <PopoverTrigger asChild>
            <button
              className="w-10 h-9 rounded-md border border-input shadow-sm cursor-pointer hover:ring-2 hover:ring-primary/20 transition-all"
              style={{ backgroundColor: value }}
              aria-label={`Pick ${label.toLowerCase()}`}
            />
          </PopoverTrigger>
          <PopoverContent className="w-64 p-3" align="start">
            <div className="space-y-3">
              <div className="grid grid-cols-5 gap-1.5">
                {PRESET_COLORS.map((color) => (
                  <button
                    key={color}
                    onClick={() => handlePresetClick(color)}
                    className={cn(
                      "w-8 h-8 rounded-md border shadow-sm hover:scale-110 transition-transform",
                      value === color && "ring-2 ring-primary ring-offset-2"
                    )}
                    style={{ backgroundColor: color }}
                    aria-label={`Select ${color}`}
                  />
                ))}
              </div>
              <div className="pt-2 border-t">
                <button
                  onClick={() => colorInputRef.current?.click()}
                  className="w-full h-8 rounded-md bg-gradient-to-r from-red-500 via-green-500 to-blue-500 text-white text-xs font-medium hover:opacity-90 transition-opacity"
                >
                  Custom Color
                </button>
                <input
                  ref={colorInputRef}
                  type="color"
                  value={value}
                  onChange={handleColorPickerChange}
                  className="sr-only"
                />
              </div>
            </div>
          </PopoverContent>
        </Popover>
        
        <Input
          value={inputValue}
          onChange={handleInputChange}
          placeholder="#000000"
          className="h-9 font-mono text-xs flex-1"
          maxLength={7}
        />
      </div>
    </div>
  );
};
