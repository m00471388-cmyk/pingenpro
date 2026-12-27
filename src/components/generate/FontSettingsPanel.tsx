import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ColorPickerInput } from "./ColorPickerInput";
import { FONT_FAMILIES } from "@/components/template-builder/types";
import { RefreshCw } from "lucide-react";

interface FontSettings {
  fontFamily: string;
  fontColor: string;
  useUppercase: boolean;
  activateFontOverrides: boolean;
}

interface FontSettingsPanelProps {
  fontSettings: FontSettings;
  onFontSettingsChange: (settings: FontSettings) => void;
  onApplyToAll?: () => void;
  hasGeneratedPins?: boolean;
}

export const FontSettingsPanel = ({
  fontSettings,
  onFontSettingsChange,
  onApplyToAll,
  hasGeneratedPins = false,
}: FontSettingsPanelProps) => {
  const updateSettings = (updates: Partial<FontSettings>) => {
    onFontSettingsChange({ ...fontSettings, ...updates });
  };

  return (
    <div className="space-y-4">
      {/* Activate Font Overrides */}
      <div className="flex items-center justify-between p-2.5 rounded-lg border border-border/50 bg-muted/30">
        <div className="flex items-center gap-2">
          <Checkbox 
            id="activate-font-overrides" 
            checked={fontSettings.activateFontOverrides}
            onCheckedChange={(checked) => updateSettings({ activateFontOverrides: checked as boolean })}
          />
          <Label htmlFor="activate-font-overrides" className="text-xs font-medium cursor-pointer">
            Activate font overrides
          </Label>
        </div>
      </div>

      {/* Font Settings - Only show when activated */}
      <div className={fontSettings.activateFontOverrides ? "space-y-3" : "space-y-3 opacity-50 pointer-events-none"}>
        {/* Font Color */}
        <ColorPickerInput
          label="Font Color"
          value={fontSettings.fontColor}
          onChange={(color) => updateSettings({ fontColor: color })}
        />

        {/* Font Family */}
        <div className="space-y-1.5">
          <Label className="text-xs font-medium">Font Type</Label>
          <Select 
            value={fontSettings.fontFamily} 
            onValueChange={(font) => updateSettings({ fontFamily: font })}
          >
            <SelectTrigger className="h-9">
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
        </div>

        {/* Uppercase Toggle */}
        <div className="flex items-center justify-between p-2.5 rounded-lg border border-border/50 bg-muted/30">
          <div className="flex items-center gap-2">
            <Checkbox 
              id="use-uppercase" 
              checked={fontSettings.useUppercase}
              onCheckedChange={(checked) => updateSettings({ useUppercase: checked as boolean })}
            />
            <Label htmlFor="use-uppercase" className="text-xs font-medium cursor-pointer">
              Use UPPER CASE font
            </Label>
          </div>
        </div>
      </div>

      {/* Apply to All Button */}
      {hasGeneratedPins && onApplyToAll && (
        <Button
          variant="outline"
          size="sm"
          onClick={onApplyToAll}
          className="w-full gap-2"
          disabled={!fontSettings.activateFontOverrides}
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Apply Font to All Pins
        </Button>
      )}

      {/* Font Preview */}
      <div className="p-3 rounded-lg border border-dashed border-border/50 bg-muted/20">
        <p className="text-xs text-muted-foreground mb-2">Preview:</p>
        <p 
          className="text-lg"
          style={{ 
            fontFamily: fontSettings.fontFamily,
            color: fontSettings.fontColor,
            textTransform: fontSettings.useUppercase ? "uppercase" : "none"
          }}
        >
          Sample Text
        </p>
      </div>
    </div>
  );
};
