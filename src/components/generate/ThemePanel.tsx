import { ThemeSettings, THEME_PRESETS } from "./types";
import { ColorPickerInput } from "./ColorPickerInput";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Check, Palette, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

interface ThemePanelProps {
  selectedTheme: ThemeSettings;
  onThemeChange: (theme: ThemeSettings) => void;
  onApplyToAll?: () => void;
  hasGeneratedPins?: boolean;
}

export const ThemePanel = ({ 
  selectedTheme, 
  onThemeChange, 
  onApplyToAll,
  hasGeneratedPins = false,
}: ThemePanelProps) => {
  const updateTheme = (updates: Partial<ThemeSettings>) => {
    onThemeChange({ ...selectedTheme, ...updates });
  };

  return (
    <div className="space-y-4">
      {/* Theme Presets - Horizontal scrollable pills */}
      <div className="space-y-2">
        <Label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
          <Palette className="h-3 w-3" />
          Theme Presets
        </Label>
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-thin">
          {THEME_PRESETS.map((theme) => (
            <button
              key={theme.name}
              onClick={() => onThemeChange(theme)}
              className={cn(
                "flex-shrink-0 px-3 py-2 rounded-lg border-2 flex items-center gap-2 transition-all duration-200",
                "hover:shadow-md hover:scale-[1.02] active:scale-[0.98]",
                selectedTheme.name === theme.name
                  ? "border-primary shadow-md bg-primary/5"
                  : "border-border/50 hover:border-primary/30 bg-background"
              )}
            >
              {/* Color preview strips */}
              <div className="flex rounded overflow-hidden shadow-sm">
                <div 
                  className="w-2.5 h-6" 
                  style={{ backgroundColor: theme.titleColor }} 
                />
                <div 
                  className="w-2.5 h-6" 
                  style={{ backgroundColor: theme.accentColor }} 
                />
                <div 
                  className="w-2.5 h-6" 
                  style={{ backgroundColor: theme.footerBgColor }} 
                />
              </div>
              <span className="text-xs font-medium whitespace-nowrap">{theme.name}</span>
              {selectedTheme.name === theme.name && (
                <Check className="h-3 w-3 text-primary" />
              )}
            </button>
          ))}
        </div>
        
        {/* Apply to All Button */}
        {hasGeneratedPins && onApplyToAll && (
          <Button
            variant="outline"
            size="sm"
            onClick={onApplyToAll}
            className="w-full mt-3 gap-2 text-xs"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Apply to All Pins
          </Button>
        )}
      </div>

      <Separator className="my-3" />

      {/* Font Colors */}
      <div className="space-y-3">
        <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Font Colors
        </Label>
        <div className="space-y-3">
          <ColorPickerInput
            label="Title Color"
            value={selectedTheme.titleColor}
            onChange={(color) => updateTheme({ titleColor: color })}
          />
          <ColorPickerInput
            label="Subtitle Color"
            value={selectedTheme.subtitleColor}
            onChange={(color) => updateTheme({ subtitleColor: color })}
          />
        </div>
      </div>

      <Separator className="my-3" />

      {/* Accent Colors */}
      <div className="space-y-3">
        <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Accent Colors
        </Label>
        <div className="space-y-3">
          <ColorPickerInput
            label="Accent Color"
            value={selectedTheme.accentColor}
            onChange={(color) => updateTheme({ accentColor: color })}
          />
          <ColorPickerInput
            label="Footer Background"
            value={selectedTheme.footerBgColor}
            onChange={(color) => updateTheme({ footerBgColor: color })}
          />
          <ColorPickerInput
            label="Website Text"
            value={selectedTheme.websiteColor}
            onChange={(color) => updateTheme({ websiteColor: color })}
          />
        </div>
      </div>

      <Separator className="my-3" />

      {/* Background Mode */}
      <div className="space-y-3">
        <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Background
        </Label>
        <RadioGroup 
          value={selectedTheme.backgroundMode} 
          onValueChange={(value: "template-default" | "custom") => 
            updateTheme({ backgroundMode: value })
          }
          className="space-y-2"
        >
          <div className="flex items-center space-x-3 p-2.5 rounded-lg border border-border/50 hover:border-primary/30 transition-colors">
            <RadioGroupItem value="template-default" id="bg-default" />
            <Label htmlFor="bg-default" className="text-sm font-medium cursor-pointer flex-1">
              Use Template Default
            </Label>
          </div>
          <div className={cn(
            "flex items-center space-x-3 p-2.5 rounded-lg border transition-colors",
            selectedTheme.backgroundMode === "custom" 
              ? "border-primary/50 bg-primary/5" 
              : "border-border/50 hover:border-primary/30"
          )}>
            <RadioGroupItem value="custom" id="bg-custom" />
            <Label htmlFor="bg-custom" className="text-sm font-medium cursor-pointer">
              Custom Color
            </Label>
            {selectedTheme.backgroundMode === "custom" && (
              <div className="flex-1 flex justify-end">
                <div className="flex items-center gap-2">
                  <button
                    className="w-6 h-6 rounded border shadow-sm"
                    style={{ backgroundColor: selectedTheme.customBgColor }}
                  />
                </div>
              </div>
            )}
          </div>
        </RadioGroup>
        
        {selectedTheme.backgroundMode === "custom" && (
          <ColorPickerInput
            label="Background Color"
            value={selectedTheme.customBgColor}
            onChange={(color) => updateTheme({ customBgColor: color })}
          />
        )}
      </div>
    </div>
  );
};
