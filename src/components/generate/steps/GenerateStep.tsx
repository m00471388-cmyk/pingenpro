import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Sparkles,
  Loader2,
  ChevronDown,
  Wand2,
  Image,
  FileText,
  MessageSquare,
  Hash,
  Check,
  Globe,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { FeedItem } from "../types";
import { PinType } from "./TypeStep";
import { ThemeSettings, THEME_PRESETS } from "../types";
import { PIN_TEMPLATE_IDS } from "@/components/pin/templates";

// AI Settings interface for granular control
export interface AISettings {
  generateTitle: boolean;
  generateDescription: boolean;
  generateCTA: boolean;
  generateHashtags: boolean;
  autoStockImages: boolean;
}

export const DEFAULT_AI_SETTINGS: AISettings = {
  generateTitle: false,
  generateDescription: false,
  generateCTA: false,
  generateHashtags: false,
  autoStockImages: false,
};

type TemplateMode = "auto" | "randomize" | "manual";

interface GenerateStepProps {
  feedItems: FeedItem[];
  pinType: PinType;
  pinCount: number;
  onPinCountChange: (count: number) => void;
  useVariety: boolean;
  onUseVarietyChange: (enabled: boolean) => void;
  autoGenerateAI: boolean;
  onAutoGenerateAIChange: (enabled: boolean) => void;
  aiSettings?: AISettings;
  onAISettingsChange?: (settings: AISettings) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  // Brand settings
  brandName: string;
  onBrandNameChange: (name: string) => void;
  websiteUrl: string;
  onWebsiteUrlChange: (url: string) => void;
  // Theme settings
  selectedTheme: ThemeSettings;
  onThemeChange: (theme: ThemeSettings) => void;
  // Template mode
  templateMode: TemplateMode;
  onTemplateModeChange: (mode: TemplateMode) => void;
  // Manual template selection
  manualTemplateId: number | null;
  onManualTemplateChange: (id: number | null) => void;
}

const PIN_TYPE_NAMES: Record<PinType, string> = {
  blog: "Blog Post",
  affiliate: "Affiliate",
  product: "Product",
  quote: "Quote",
  tips: "Ideas & Tips",
  custom: "Custom Template",
};

// Show a subset of templates for manual selection
const MANUAL_TEMPLATE_PREVIEWS = PIN_TEMPLATE_IDS.slice(0, 40);

export const GenerateStep = ({
  feedItems,
  pinType,
  pinCount,
  onPinCountChange,
  useVariety,
  onUseVarietyChange,
  autoGenerateAI,
  onAutoGenerateAIChange,
  aiSettings = DEFAULT_AI_SETTINGS,
  onAISettingsChange,
  onGenerate,
  isGenerating,
  brandName,
  onBrandNameChange,
  websiteUrl,
  onWebsiteUrlChange,
  selectedTheme,
  onThemeChange,
  templateMode,
  onTemplateModeChange,
  manualTemplateId,
  onManualTemplateChange,
}: GenerateStepProps) => {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const totalPins = feedItems.length * pinCount;
  const isSingleArticle = feedItems.length === 1;

  const handleAISettingChange = (key: keyof AISettings, value: boolean) => {
    if (onAISettingsChange) {
      onAISettingsChange({ ...aiSettings, [key]: value });
    }
    const newSettings = { ...aiSettings, [key]: value };
    const hasAnyEnabled = Object.values(newSettings).some(v => v);
    if (hasAnyEnabled !== autoGenerateAI) {
      onAutoGenerateAIChange(hasAnyEnabled);
    }
  };

  const handleTemplateModeChange = (mode: TemplateMode) => {
    onTemplateModeChange(mode);
    onUseVarietyChange(mode === "randomize" || mode === "auto");
    if (mode !== "manual") onManualTemplateChange(null);
  };

  return (
    <div className="flex items-center justify-center min-h-[60vh] p-4">
      <Card className="w-full max-w-lg border-2 shadow-xl bg-card/95 backdrop-blur">
        <CardContent className="p-6 sm:p-8 space-y-5">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-2">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold">Generation Settings</h1>
            <p className="text-muted-foreground">
              Configure how your pins will be created
            </p>
          </div>

          {/* Summary */}
          <div className="p-4 rounded-lg bg-muted/50 border">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-primary">{feedItems.length}</div>
                <div className="text-xs text-muted-foreground">
                  {feedItems.length === 1 ? "Article" : "Articles"}
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">×{pinCount}</div>
                <div className="text-xs text-muted-foreground">Per Article</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-accent">{totalPins}</div>
                <div className="text-xs text-muted-foreground">Total Pins</div>
              </div>
            </div>
          </div>

          {/* Brand Settings */}
          <div className="space-y-3">
            <Label className="text-sm font-medium flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" /> Brand Settings
            </Label>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Brand Name</Label>
                <Input
                  placeholder="Your Brand"
                  value={brandName}
                  onChange={(e) => onBrandNameChange(e.target.value)}
                  className="h-9"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs text-muted-foreground">Website URL</Label>
                <Input
                  placeholder="yourblog.com"
                  value={websiteUrl}
                  onChange={(e) => onWebsiteUrlChange(e.target.value)}
                  className="h-9"
                />
              </div>
            </div>
          </div>

          {/* Color Theme */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Color Theme</Label>
            <div className="flex gap-2 flex-wrap">
              {/* Random option */}
              <button
                onClick={() => onThemeChange({ ...THEME_PRESETS[0], name: "Random" })}
                className={cn(
                  "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border-2 transition-all text-xs font-medium",
                  selectedTheme.name === "Random"
                    ? "border-primary bg-primary/10 shadow-sm"
                    : "border-border hover:border-primary/40"
                )}
              >
                <div className="flex rounded overflow-hidden">
                  <div className="w-1.5 h-5 bg-rose-500" />
                  <div className="w-1.5 h-5 bg-blue-500" />
                  <div className="w-1.5 h-5 bg-green-500" />
                  <div className="w-1.5 h-5 bg-amber-500" />
                </div>
                Random
                {selectedTheme.name === "Random" && <Check className="w-3 h-3 text-primary" />}
              </button>
              {THEME_PRESETS.map((theme) => (
                <button
                  key={theme.name}
                  onClick={() => onThemeChange(theme)}
                  className={cn(
                    "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border-2 transition-all text-xs font-medium",
                    selectedTheme.name === theme.name
                      ? "border-primary bg-primary/10 shadow-sm"
                      : "border-border hover:border-primary/40"
                  )}
                >
                  <div className="flex rounded overflow-hidden">
                    <div className="w-2.5 h-5" style={{ backgroundColor: theme.accentColor }} />
                    <div className="w-2.5 h-5" style={{ backgroundColor: theme.footerBgColor }} />
                  </div>
                  {theme.name}
                  {selectedTheme.name === theme.name && <Check className="w-3 h-3 text-primary" />}
                </button>
              ))}
            </div>
          </div>

          {/* Pins Per Article */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Pins per article</Label>
            <div className="flex gap-2">
              {(isSingleArticle ? [1, 3, 5, 10] : [1, 2, 3]).map((num) => (
                <Button
                  key={num}
                  size="sm"
                  variant={pinCount === num ? "default" : "outline"}
                  className={cn(
                    "flex-1 h-10",
                    pinCount === num && "ring-2 ring-primary ring-offset-2"
                  )}
                  onClick={() => onPinCountChange(num)}
                >
                  {num}
                </Button>
              ))}
            </div>
            {isSingleArticle && (
              <p className="text-xs text-muted-foreground">
                Single article mode: Generate multiple unique designs
              </p>
            )}
          </div>

          {/* Template Mode */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Template Mode</Label>
            <RadioGroup
              value={templateMode}
              onValueChange={(v) => handleTemplateModeChange(v as TemplateMode)}
              className="grid grid-cols-3 gap-2"
            >
              {(["auto", "randomize", "manual"] as const).map((mode) => (
                <div
                  key={mode}
                  className={cn(
                    "flex items-center space-x-2 p-3 rounded-lg border cursor-pointer transition-all",
                    templateMode === mode ? "border-primary bg-primary/10" : "border-muted hover:border-primary/30"
                  )}
                >
                  <RadioGroupItem value={mode} id={mode} />
                  <Label htmlFor={mode} className="text-sm cursor-pointer capitalize">{mode}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          {/* Manual Template Grid */}
          {templateMode === "manual" && (
            <div className="space-y-3">
              <Label className="text-sm font-medium">Choose a Template</Label>
              <div className="grid grid-cols-5 gap-2 max-h-48 overflow-y-auto p-1 rounded-lg border bg-muted/30">
                {MANUAL_TEMPLATE_PREVIEWS.map((id) => (
                  <button
                    key={id}
                    onClick={() => onManualTemplateChange(id)}
                    className={cn(
                      "relative aspect-[2/3] rounded-md border-2 flex items-center justify-center text-xs font-bold transition-all hover:scale-105",
                      manualTemplateId === id
                        ? "border-primary bg-primary/20 text-primary shadow-md"
                        : "border-border bg-background text-muted-foreground hover:border-primary/40"
                    )}
                  >
                    {id}
                    {manualTemplateId === id && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 text-primary-foreground" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">
                {manualTemplateId ? `Template #${manualTemplateId} selected for all pins` : "Pick one template to use for all pins"}
              </p>
            </div>
          )}

          {/* Advanced AI Options */}
          <Collapsible open={showAdvanced} onOpenChange={setShowAdvanced}>
            <CollapsibleTrigger asChild>
              <Button
                variant="ghost"
                className="w-full justify-between text-muted-foreground hover:text-foreground"
              >
                Advanced AI Settings
                <ChevronDown className={cn("w-4 h-4 transition-transform", showAdvanced && "rotate-180")} />
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-3 pt-2">
              {[
                { key: "generateTitle" as const, icon: FileText, color: "text-primary", label: "Generate Title with AI", desc: "Create optimized Pinterest titles" },
                { key: "generateDescription" as const, icon: MessageSquare, color: "text-accent", label: "Generate Description with AI", desc: "Write engaging pin descriptions" },
                { key: "generateCTA" as const, icon: Wand2, color: "text-primary", label: "Generate CTA Text", desc: "Auto CTA based on pin type" },
                { key: "generateHashtags" as const, icon: Hash, color: "text-muted-foreground", label: "Generate Hashtags", desc: "Add relevant Pinterest hashtags" },
                { key: "autoStockImages" as const, icon: Image, color: "text-primary", label: "Auto Stock Images", desc: "Fill missing images automatically" },
              ].map(({ key, icon: Icon, color, label, desc }) => (
                <div key={key} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border">
                  <div className="flex items-center gap-2">
                    <Icon className={cn("w-4 h-4", color)} />
                    <div>
                      <span className="text-sm font-medium">{label}</span>
                      <p className="text-[10px] text-muted-foreground">{desc}</p>
                    </div>
                  </div>
                  <Switch
                    checked={aiSettings[key]}
                    onCheckedChange={(checked) => handleAISettingChange(key, checked)}
                  />
                </div>
              ))}
            </CollapsibleContent>
          </Collapsible>

          {/* Generate Button */}
          <Button
            onClick={onGenerate}
            disabled={isGenerating || (templateMode === "manual" && !manualTemplateId)}
            className="w-full h-14 text-lg font-bold gap-3 bg-gradient-to-r from-primary to-accent hover:opacity-90 shadow-lg"
            size="lg"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Generate {totalPins} {PIN_TYPE_NAMES[pinType]} Pins
              </>
            )}
          </Button>

          {/* Info */}
          <p className="text-xs text-center text-muted-foreground">
            {templateMode === "auto" ? "Smart template selection based on pin type" :
             templateMode === "randomize" ? "Templates will be randomized for variety" :
             manualTemplateId ? `Using Template #${manualTemplateId} for all pins` : "Select a template above to continue"}
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
