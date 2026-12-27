import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ColorPickerInput } from "./ColorPickerInput";
import { ThemeSettings, THEME_PRESETS } from "./types";
import { Check, RefreshCw, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface ColorSettingsPanelProps {
  selectedTheme: ThemeSettings;
  onThemeChange: (theme: ThemeSettings) => void;
  onApplyToAll?: () => void;
  hasGeneratedPins?: boolean;
}

export const ColorSettingsPanel = ({
  selectedTheme,
  onThemeChange,
  onApplyToAll,
  hasGeneratedPins = false,
}: ColorSettingsPanelProps) => {
  const updateTheme = (updates: Partial<ThemeSettings>) => {
    onThemeChange({ ...selectedTheme, ...updates });
  };

  return (
    <div className="space-y-4">
      {/* Quick Color Swatches Row */}
      <div className="space-y-2">
        <Label className="text-xs font-medium text-muted-foreground">Quick Colors</Label>
        <div className="flex gap-2 flex-wrap">
          {THEME_PRESETS.map((theme) => (
            <button
              key={theme.name}
              onClick={() => onThemeChange(theme)}
              className={cn(
                "w-8 h-8 rounded-lg border-2 transition-all duration-200 relative",
                "hover:scale-110 hover:shadow-md active:scale-95",
                selectedTheme.name === theme.name
                  ? "border-primary ring-2 ring-primary/30"
                  : "border-border/40 hover:border-primary/50"
              )}
              style={{ 
                background: `linear-gradient(135deg, ${theme.titleColor} 0%, ${theme.accentColor} 50%, ${theme.footerBgColor} 100%)`
              }}
              title={theme.name}
            >
              {selectedTheme.name === theme.name && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-md">
                  <Check className="h-3.5 w-3.5 text-white" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Options */}
      <div className="space-y-2">
        <div className="flex items-center justify-between p-2.5 rounded-lg border border-border/50 bg-muted/30">
          <div className="flex items-center gap-2">
            <Checkbox id="use-all-colors" />
            <Label htmlFor="use-all-colors" className="text-xs font-medium cursor-pointer">
              Use all colors
            </Label>
          </div>
        </div>

        <div className="flex items-center justify-between p-2.5 rounded-lg border border-border/50 bg-muted/30">
          <div className="flex items-center gap-2">
            <Checkbox id="fix-contrast" />
            <Label htmlFor="fix-contrast" className="text-xs font-medium cursor-pointer">
              Fix low contrast text
            </Label>
          </div>
          <Button variant="ghost" size="sm" className="h-6 text-[10px] text-primary">
            <Zap className="h-3 w-3 mr-1" />
            FIX NOW
          </Button>
        </div>
      </div>

      {/* Apply to All Button */}
      {hasGeneratedPins && onApplyToAll && (
        <Button
          variant="default"
          size="sm"
          onClick={onApplyToAll}
          className="w-full gap-2 bg-primary hover:bg-primary/90"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Apply Colors to All Pins
        </Button>
      )}

      {/* Individual Color Pickers */}
      <div className="space-y-3 pt-2">
        <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Customize Colors
        </Label>
        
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
  );
};
