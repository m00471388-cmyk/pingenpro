import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sparkles, Wand2, Target, Gauge } from "lucide-react";

export interface AISettings {
  enabled: boolean;
  titleLength: number;
  keepSimilar: boolean;
  seoLevel: 'low' | 'medium' | 'high';
}

interface AISettingsPanelProps {
  settings: AISettings;
  onSettingsChange: (settings: AISettings) => void;
}

export const AISettingsPanel = ({
  settings,
  onSettingsChange,
}: AISettingsPanelProps) => {
  return (
    <div className="space-y-4">
      {/* Enable AI Toggle */}
      <div className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium">AI SEO Optimization</span>
        </div>
        <Switch
          checked={settings.enabled}
          onCheckedChange={(enabled) => onSettingsChange({ ...settings, enabled })}
        />
      </div>

      {settings.enabled && (
        <div className="space-y-4 p-3 rounded-lg bg-muted/30 border">
          {/* Title Length */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-2 text-xs font-medium">
                <Target className="h-3.5 w-3.5 text-muted-foreground" />
                Target Title Length
              </Label>
              <Badge variant="secondary" className="text-xs">
                ~{settings.titleLength} chars
              </Badge>
            </div>
            <Slider
              value={[settings.titleLength]}
              onValueChange={([val]) => onSettingsChange({ ...settings, titleLength: val })}
              min={40}
              max={100}
              step={5}
              className="w-full"
            />
            <div className="flex justify-between text-[10px] text-muted-foreground">
              <span>Short (40)</span>
              <span>SEO Optimal (60)</span>
              <span>Long (100)</span>
            </div>
          </div>

          {/* Rewrite Style */}
          <div className="flex items-center justify-between p-2.5 rounded-lg bg-background border">
            <div className="flex items-center gap-2">
              <Wand2 className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-xs font-medium">Keep Original Similar</span>
            </div>
            <Switch
              checked={settings.keepSimilar}
              onCheckedChange={(keepSimilar) => onSettingsChange({ ...settings, keepSimilar })}
            />
          </div>

          {/* SEO Level */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2 text-xs font-medium">
              <Gauge className="h-3.5 w-3.5 text-muted-foreground" />
              SEO Optimization Level
            </Label>
            <Select
              value={settings.seoLevel}
              onValueChange={(seoLevel: 'low' | 'medium' | 'high') => 
                onSettingsChange({ ...settings, seoLevel })
              }
            >
              <SelectTrigger className="h-9 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    Light Touch - Minimal changes
                  </div>
                </SelectItem>
                <SelectItem value="medium">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-warning" />
                    Balanced - Optimal SEO
                  </div>
                </SelectItem>
                <SelectItem value="high">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-destructive" />
                    Maximum SEO - Aggressive optimization
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      )}
    </div>
  );
};

export default AISettingsPanel;
