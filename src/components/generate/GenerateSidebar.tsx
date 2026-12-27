import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Palette,
  Layers,
  ImagePlus,
  Grid3X3,
  Plus,
  RefreshCw,
  Download,
  Calendar,
  Loader2,
  Shuffle,
  ImageOff,
  Video,
  Sparkles,
} from "lucide-react";
import { InlineStockImages } from "./InlineStockImages";
import { ThemeSettings, THEME_PRESETS, PinDesignSettings } from "./types";

// Detected image item with fallback
const DetectedImageItem = ({ imageUrl }: { imageUrl: string }) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="aspect-square rounded-lg overflow-hidden bg-muted border flex items-center justify-center">
        <ImageOff className="h-4 w-4 text-muted-foreground" />
      </div>
    );
  }

  return (
    <div 
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData("text/plain", imageUrl);
        e.dataTransfer.setData("application/x-stock-image", imageUrl);
        e.dataTransfer.effectAllowed = "copy";
      }}
      className="aspect-square rounded-lg overflow-hidden bg-muted border hover:border-primary transition-colors cursor-grab active:cursor-grabbing group relative"
    >
      <img 
        src={imageUrl} 
        alt="" 
        className="w-full h-full object-cover"
        onError={() => setHasError(true)}
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
        <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 rounded-full p-1">
          <Grid3X3 className="h-3 w-3 text-white" />
        </div>
      </div>
    </div>
  );
};

interface Template {
  id: string;
  name: string;
  thumbnail?: string;
}

interface FeedItem {
  title: string;
  description: string;
  link: string;
  image?: string;
  pubDate?: string;
}

interface ElementVisibility {
  showLogo: boolean;
  showSubtitle: boolean;
  showWebsite: boolean;
  showReadMore: boolean;
}

interface GenerateSidebarProps {
  selectedTheme: ThemeSettings;
  onThemeChange: (theme: ThemeSettings) => void;
  selectedTemplate: string;
  onTemplateChange: (templateId: string) => void;
  templates: Template[];
  pinCount: number;
  onPinCountChange: (count: number) => void;
  autoGenerateAI: boolean;
  onAutoGenerateAIChange: (enabled: boolean) => void;
  feedItems?: FeedItem[];
  onGeneratePins?: () => void;
  generating?: boolean;
  brandName?: string;
  onBrandNameChange?: (name: string) => void;
  logoUrl?: string;
  onLogoUrlChange?: (url: string) => void;
  onSelectStockImage?: (imageUrl: string) => void;
  useVariety?: boolean;
  onUseVarietyChange?: (enabled: boolean) => void;
  hasGeneratedPins?: boolean;
  onApplyThemeToAll?: () => void;
  elementVisibility?: ElementVisibility;
  onElementVisibilityChange?: (visibility: ElementVisibility) => void;
  designSettings?: PinDesignSettings;
  onDesignSettingsChange?: (settings: PinDesignSettings) => void;
}

export const GenerateSidebar = ({
  selectedTheme,
  onThemeChange,
  selectedTemplate,
  onTemplateChange,
  templates,
  pinCount,
  onPinCountChange,
  autoGenerateAI,
  onAutoGenerateAIChange,
  feedItems = [],
  onGeneratePins,
  generating,
  brandName = "",
  onBrandNameChange,
  onSelectStockImage,
  useVariety = true,
  onUseVarietyChange,
  hasGeneratedPins = false,
  onApplyThemeToAll,
  elementVisibility = { showLogo: true, showSubtitle: true, showWebsite: true, showReadMore: true },
  onElementVisibilityChange,
  designSettings = { imageBorderWidth: 0, imageBorderColor: '#ffffff', titleBgEnabled: false, subtitleBgEnabled: false, websiteBgEnabled: false, textBgColor: '#000000', textBgOpacity: 0.7, textBgPadding: 8, textBgRadius: 4 },
  onDesignSettingsChange,
}: GenerateSidebarProps) => {
  const [designProfile, setDesignProfile] = useState("Default");
  const [fontSettings, setFontSettings] = useState({
    fontFamily: "Inter",
    fontColor: "#1E293B",
    useUppercase: false,
    activateFontOverrides: false,
  });
  const detectedImages = feedItems.filter(f => f.image);

  return (
    <div className="flex flex-col h-full w-80 bg-card overflow-hidden">
      {/* Fixed Header with Generate Button */}
      <div className="flex-shrink-0 p-4 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
        <div className="space-y-3">
          <Button
            onClick={onGeneratePins}
            disabled={generating || feedItems.length === 0}
            className="w-full h-11 bg-gradient-to-r from-primary to-accent hover:opacity-90 text-primary-foreground font-semibold gap-2 shadow-md"
            size="lg"
          >
            {generating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Plus className="h-4 w-4" />
                Generate Pins
              </>
            )}
          </Button>
          
          <div className="flex gap-2">
            <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/50 border">
              <span className="text-sm font-medium">~{Math.min(feedItems.length, 12) * pinCount}</span>
              <span className="text-xs text-muted-foreground">pins</span>
            </div>
            <Button
              variant="outline"
              size="icon"
              className="h-10 w-10"
              onClick={onGeneratePins}
              disabled={generating || feedItems.length === 0}
            >
              <RefreshCw className={`h-4 w-4 ${generating ? 'animate-spin' : ''}`} />
            </Button>
          </div>

          {feedItems.length > 0 && (
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1 text-xs h-8 gap-1.5">
                <Calendar className="h-3 w-3" />
                Schedule
              </Button>
              <Button variant="outline" size="sm" className="flex-1 text-xs h-8 gap-1.5">
                <Download className="h-3 w-3" />
                Download
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Scrollable Content */}
      <ScrollArea className="flex-1 h-[calc(100%-140px)]">
        <Accordion 
          type="multiple" 
          defaultValue={["templates", "stock"]} 
          className="px-3 py-2"
        >
          {/* Templates Section */}
          <AccordionItem value="templates" className="border-b-0">
            <AccordionTrigger className="py-3 hover:no-underline">
              <span className="flex items-center gap-2 text-sm font-medium">
                <Layers className="h-4 w-4 text-primary" />
                Templates
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-3 space-y-3">
              {/* Randomize Templates Toggle - Prominent Position */}
              <div className="flex items-center justify-between p-3 rounded-lg bg-primary/10 border border-primary/20">
                <div className="flex items-center gap-2">
                  <Shuffle className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">Randomize Templates</span>
                </div>
                <Switch
                  checked={useVariety}
                  onCheckedChange={onUseVarietyChange}
                />
              </div>

              {/* Pins per article - moved from Bulk Settings */}
              <div className="flex items-center justify-between p-2 rounded-lg bg-muted/30">
                <span className="text-xs font-medium">Pins per article</span>
                <div className="flex gap-1">
                  {[1, 2, 3].map((num) => (
                    <Button
                      key={num}
                      size="sm"
                      variant={pinCount === num ? "default" : "outline"}
                      className="h-6 w-6 p-0 text-xs"
                      onClick={() => onPinCountChange(num)}
                    >
                      {num}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Single article - multiple designs option */}
              {feedItems.length === 1 && (
                <div className="p-3 bg-accent/10 border border-accent/20 rounded-lg space-y-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-accent" />
                    <span className="text-xs font-medium">Single Article Mode</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground">
                    Generate multiple unique designs for your article
                  </p>
                  <div className="flex gap-1">
                    {[1, 3, 5, 10].map((num) => (
                      <Button
                        key={num}
                        size="sm"
                        variant={pinCount === num ? "default" : "outline"}
                        className="h-7 flex-1 text-xs"
                        onClick={() => onPinCountChange(num)}
                      >
                        {num}
                      </Button>
                    ))}
                  </div>
                </div>
              )}

            </AccordionContent>
          </AccordionItem>

          {/* Removed: Colors, Fonts, Brand Settings sections per user request */}

          {/* Detected Images */}
          <AccordionItem value="detected" className="border-b-0">
            <AccordionTrigger className="py-3 hover:no-underline">
              <span className="flex items-center gap-2 text-sm font-medium">
                <Grid3X3 className="h-4 w-4 text-primary" />
                Detected Images
                {detectedImages.length > 0 && (
                  <Badge variant="secondary" className="ml-auto text-[10px] h-5">
                    {detectedImages.length}
                  </Badge>
                )}
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-4">
              {detectedImages.length > 0 ? (
                <>
                  <p className="text-xs text-muted-foreground mb-2">
                    Drag images to pins to replace
                  </p>
                  <div className="grid grid-cols-3 gap-1.5">
                    {detectedImages.slice(0, 9).map((item, i) => (
                      <DetectedImageItem key={i} imageUrl={item.image!} />
                    ))}
                  </div>
                </>
              ) : (
                <p className="text-xs text-muted-foreground text-center py-4">
                  No images detected. Fetch a feed first.
                </p>
              )}
            </AccordionContent>
          </AccordionItem>

          {/* Stock Images - Inline */}
          <AccordionItem value="stock" className="border-b-0">
            <AccordionTrigger className="py-3 hover:no-underline">
              <span className="flex items-center gap-2 text-sm font-medium">
                <ImagePlus className="h-4 w-4 text-primary" />
                Stock Images
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-4">
              <InlineStockImages 
                initialQuery={feedItems[0]?.title?.split(" ").slice(0, 2).join(" ") || ""}
                onImageSelect={onSelectStockImage}
              />
            </AccordionContent>
          </AccordionItem>

          {/* Videos */}
          <AccordionItem value="videos" className="border-b-0">
            <AccordionTrigger className="py-3 hover:no-underline">
              <span className="flex items-center gap-2 text-sm font-medium">
                <Video className="h-4 w-4 text-primary" />
                Videos
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-4">
              <Button variant="outline" size="sm" className="w-full gap-2">
                <Video className="h-3.5 w-3.5" />
                Add Video Content
              </Button>
            </AccordionContent>
          </AccordionItem>

          {/* Design Settings */}
          <AccordionItem value="design" className="border-b-0">
            <AccordionTrigger className="py-3 px-3 hover:no-underline rounded-lg bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 shadow-sm">
              <span className="flex items-center gap-2 text-sm font-medium">
                <Palette className="h-4 w-4 text-primary" />
                Design Settings
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-4 space-y-4">
              {/* Image Border */}
              <div className="space-y-2">
                <Label className="text-xs font-medium">Image Border</Label>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-muted-foreground">Width: {designSettings.imageBorderWidth}px</span>
                    <Slider 
                      value={[designSettings.imageBorderWidth]} 
                      onValueChange={([val]) => onDesignSettingsChange?.({ ...designSettings, imageBorderWidth: val })} 
                      min={0} 
                      max={10} 
                      step={1}
                      className="w-full"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-muted-foreground">Color</span>
                    <Input 
                      type="color" 
                      value={designSettings.imageBorderColor} 
                      onChange={(e) => onDesignSettingsChange?.({ ...designSettings, imageBorderColor: e.target.value })}
                      className="h-8 p-1 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Text Backgrounds - Per Element */}
              <div className="space-y-2">
                <Label className="text-xs font-medium">Text Backgrounds</Label>
                <div className="space-y-2 p-3 rounded-lg bg-muted/50 border">
                  {/* Individual element toggles */}
                  <div className="flex items-center justify-between py-1">
                    <span className="text-xs font-medium">Title Background</span>
                    <Switch 
                      checked={designSettings.titleBgEnabled} 
                      onCheckedChange={(checked) => onDesignSettingsChange?.({ ...designSettings, titleBgEnabled: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between py-1">
                    <span className="text-xs font-medium">Subtitle Background</span>
                    <Switch 
                      checked={designSettings.subtitleBgEnabled} 
                      onCheckedChange={(checked) => onDesignSettingsChange?.({ ...designSettings, subtitleBgEnabled: checked })}
                    />
                  </div>
                  <div className="flex items-center justify-between py-1">
                    <span className="text-xs font-medium">Website Background</span>
                    <Switch 
                      checked={designSettings.websiteBgEnabled} 
                      onCheckedChange={(checked) => onDesignSettingsChange?.({ ...designSettings, websiteBgEnabled: checked })}
                    />
                  </div>
                  
                  {/* Show color/opacity/padding controls if any enabled */}
                  {(designSettings.titleBgEnabled || designSettings.subtitleBgEnabled || designSettings.websiteBgEnabled) && (
                    <div className="pt-3 border-t space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <span className="text-[10px] text-muted-foreground">Color</span>
                          <Input 
                            type="color" 
                            value={designSettings.textBgColor} 
                            onChange={(e) => onDesignSettingsChange?.({ ...designSettings, textBgColor: e.target.value })}
                            className="h-8 p-1 cursor-pointer"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <span className="text-[10px] text-muted-foreground">Opacity: {Math.round(designSettings.textBgOpacity * 100)}%</span>
                          <Slider 
                            value={[designSettings.textBgOpacity * 100]} 
                            onValueChange={([val]) => onDesignSettingsChange?.({ ...designSettings, textBgOpacity: val / 100 })} 
                            min={0} 
                            max={100} 
                            step={5}
                            className="w-full"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1.5">
                          <span className="text-[10px] text-muted-foreground">Padding: {designSettings.textBgPadding}px</span>
                          <Slider 
                            value={[designSettings.textBgPadding]} 
                            onValueChange={([val]) => onDesignSettingsChange?.({ ...designSettings, textBgPadding: val })} 
                            min={4} 
                            max={24} 
                            step={2}
                            className="w-full"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <span className="text-[10px] text-muted-foreground">Radius: {designSettings.textBgRadius}px</span>
                          <Slider 
                            value={[designSettings.textBgRadius]} 
                            onValueChange={([val]) => onDesignSettingsChange?.({ ...designSettings, textBgRadius: val })} 
                            min={0} 
                            max={16} 
                            step={2}
                            className="w-full"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Element Visibility */}
          <AccordionItem value="elements" className="border-b-0">
            <AccordionTrigger className="py-3 hover:no-underline">
              <span className="flex items-center gap-2 text-sm font-medium">
                <Layers className="h-4 w-4 text-primary" />
                Element Visibility
              </span>
            </AccordionTrigger>
            <AccordionContent className="pb-4 space-y-3">
              <p className="text-xs text-muted-foreground">
                Toggle which elements appear on generated pins
              </p>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-muted/50 border">
                  <Label className="text-xs font-medium">Show Logo</Label>
                  <Switch 
                    checked={elementVisibility.showLogo}
                    onCheckedChange={(checked) => onElementVisibilityChange?.({
                      ...elementVisibility,
                      showLogo: checked
                    })}
                  />
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-muted/50 border">
                  <Label className="text-xs font-medium">Show Subtitle</Label>
                  <Switch 
                    checked={elementVisibility.showSubtitle}
                    onCheckedChange={(checked) => onElementVisibilityChange?.({
                      ...elementVisibility,
                      showSubtitle: checked
                    })}
                  />
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-muted/50 border">
                  <Label className="text-xs font-medium">Show Website</Label>
                  <Switch 
                    checked={elementVisibility.showWebsite}
                    onCheckedChange={(checked) => onElementVisibilityChange?.({
                      ...elementVisibility,
                      showWebsite: checked
                    })}
                  />
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-muted/50 border">
                  <Label className="text-xs font-medium">Show "Read More"</Label>
                  <Switch 
                    checked={elementVisibility.showReadMore}
                    onCheckedChange={(checked) => onElementVisibilityChange?.({
                      ...elementVisibility,
                      showReadMore: checked
                    })}
                  />
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

        </Accordion>
      </ScrollArea>
    </div>
  );
};
