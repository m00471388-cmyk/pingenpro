import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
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
  ImageOff,
  X,
} from "lucide-react";
import { InlineStockImages } from "./InlineStockImages";
import { ThemeSettings, THEME_PRESETS, PinDesignSettings, FeedItem } from "./types";

interface ElementVisibility {
  showLogo: boolean;
  showSubtitle: boolean;
  showWebsite: boolean;
  showReadMore: boolean;
}

interface AdvancedSettingsSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  // Theme settings
  selectedTheme: ThemeSettings;
  onThemeChange: (theme: ThemeSettings) => void;
  // Design settings
  designSettings: PinDesignSettings;
  onDesignSettingsChange: (settings: PinDesignSettings) => void;
  // Element visibility
  elementVisibility: ElementVisibility;
  onElementVisibilityChange: (visibility: ElementVisibility) => void;
  // Feed items for detected images
  feedItems: FeedItem[];
  // Stock image handler
  onSelectStockImage?: (imageUrl: string) => void;
  // Apply to all
  onApplyThemeToAll?: () => void;
  hasGeneratedPins?: boolean;
}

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

export const AdvancedSettingsSheet = ({
  open,
  onOpenChange,
  selectedTheme,
  onThemeChange,
  designSettings,
  onDesignSettingsChange,
  elementVisibility,
  onElementVisibilityChange,
  feedItems,
  onSelectStockImage,
  onApplyThemeToAll,
  hasGeneratedPins,
}: AdvancedSettingsSheetProps) => {
  const detectedImages = feedItems.filter((f) => f.image);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[340px] sm:w-[400px] p-0">
        <SheetHeader className="px-4 py-3 border-b">
          <div className="flex items-center justify-between">
            <SheetTitle className="text-lg">Edit Settings</SheetTitle>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => onOpenChange(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </SheetHeader>

        <ScrollArea className="h-[calc(100vh-80px)]">
          <Accordion
            type="multiple"
            defaultValue={["design", "elements"]}
            className="px-4 py-2"
          >
            {/* Design Settings */}
            <AccordionItem value="design" className="border-b-0">
              <AccordionTrigger className="py-3 hover:no-underline">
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
                      <span className="text-[10px] text-muted-foreground">
                        Width: {designSettings.imageBorderWidth}px
                      </span>
                      <Slider
                        value={[designSettings.imageBorderWidth]}
                        onValueChange={([val]) =>
                          onDesignSettingsChange({
                            ...designSettings,
                            imageBorderWidth: val,
                          })
                        }
                        min={0}
                        max={10}
                        step={1}
                        className="w-full"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <span className="text-[10px] text-muted-foreground">
                        Color
                      </span>
                      <Input
                        type="color"
                        value={designSettings.imageBorderColor}
                        onChange={(e) =>
                          onDesignSettingsChange({
                            ...designSettings,
                            imageBorderColor: e.target.value,
                          })
                        }
                        className="h-8 p-1 cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                {/* Text Backgrounds */}
                <div className="space-y-2">
                  <Label className="text-xs font-medium">Text Backgrounds</Label>
                  <div className="space-y-2 p-3 rounded-lg bg-muted/50 border">
                    <div className="flex items-center justify-between py-1">
                      <span className="text-xs font-medium">Title Background</span>
                      <Switch
                        checked={designSettings.titleBgEnabled}
                        onCheckedChange={(checked) =>
                          onDesignSettingsChange({
                            ...designSettings,
                            titleBgEnabled: checked,
                          })
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between py-1">
                      <span className="text-xs font-medium">Subtitle Background</span>
                      <Switch
                        checked={designSettings.subtitleBgEnabled}
                        onCheckedChange={(checked) =>
                          onDesignSettingsChange({
                            ...designSettings,
                            subtitleBgEnabled: checked,
                          })
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between py-1">
                      <span className="text-xs font-medium">Website Background</span>
                      <Switch
                        checked={designSettings.websiteBgEnabled}
                        onCheckedChange={(checked) =>
                          onDesignSettingsChange({
                            ...designSettings,
                            websiteBgEnabled: checked,
                          })
                        }
                      />
                    </div>

                    {(designSettings.titleBgEnabled ||
                      designSettings.subtitleBgEnabled ||
                      designSettings.websiteBgEnabled) && (
                      <div className="pt-3 border-t space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <span className="text-[10px] text-muted-foreground">
                              Color
                            </span>
                            <Input
                              type="color"
                              value={designSettings.textBgColor}
                              onChange={(e) =>
                                onDesignSettingsChange({
                                  ...designSettings,
                                  textBgColor: e.target.value,
                                })
                              }
                              className="h-8 p-1 cursor-pointer"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <span className="text-[10px] text-muted-foreground">
                              Opacity: {Math.round(designSettings.textBgOpacity * 100)}%
                            </span>
                            <Slider
                              value={[designSettings.textBgOpacity * 100]}
                              onValueChange={([val]) =>
                                onDesignSettingsChange({
                                  ...designSettings,
                                  textBgOpacity: val / 100,
                                })
                              }
                              min={0}
                              max={100}
                              step={5}
                              className="w-full"
                            />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <span className="text-[10px] text-muted-foreground">
                              Padding: {designSettings.textBgPadding}px
                            </span>
                            <Slider
                              value={[designSettings.textBgPadding]}
                              onValueChange={([val]) =>
                                onDesignSettingsChange({
                                  ...designSettings,
                                  textBgPadding: val,
                                })
                              }
                              min={4}
                              max={24}
                              step={2}
                              className="w-full"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <span className="text-[10px] text-muted-foreground">
                              Radius: {designSettings.textBgRadius}px
                            </span>
                            <Slider
                              value={[designSettings.textBgRadius]}
                              onValueChange={([val]) =>
                                onDesignSettingsChange({
                                  ...designSettings,
                                  textBgRadius: val,
                                })
                              }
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

                {/* Apply to All */}
                {hasGeneratedPins && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={onApplyThemeToAll}
                  >
                    Apply Theme to All Pins
                  </Button>
                )}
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
                  Toggle which elements appear on pins
                </p>
                <div className="space-y-2">
                  {[
                    { key: "showLogo", label: "Show Logo" },
                    { key: "showSubtitle", label: "Show Subtitle" },
                    { key: "showWebsite", label: "Show Website" },
                    { key: "showReadMore", label: 'Show "Read More"' },
                  ].map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between p-2.5 rounded-lg bg-muted/50 border"
                    >
                      <Label className="text-xs font-medium">{item.label}</Label>
                      <Switch
                        checked={elementVisibility[item.key as keyof ElementVisibility]}
                        onCheckedChange={(checked) =>
                          onElementVisibilityChange({
                            ...elementVisibility,
                            [item.key]: checked,
                          })
                        }
                      />
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>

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
                    No images detected from content.
                  </p>
                )}
              </AccordionContent>
            </AccordionItem>

            {/* Stock Images */}
            <AccordionItem value="stock" className="border-b-0">
              <AccordionTrigger className="py-3 hover:no-underline">
                <span className="flex items-center gap-2 text-sm font-medium">
                  <ImagePlus className="h-4 w-4 text-primary" />
                  Stock Images
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-4">
                <InlineStockImages
                  initialQuery={
                    feedItems[0]?.title?.split(" ").slice(0, 2).join(" ") || ""
                  }
                  onImageSelect={onSelectStockImage}
                />
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
};
