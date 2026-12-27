import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { ColorPickerInput } from "./ColorPickerInput";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Loader2, 
  Sparkles, 
  Wand2,
  Image as ImageIcon,
  Link2,
  Type,
  AlignLeft,
  Layers,
  Palette,
  Target,
  Gauge,
  Upload,
  Download,
  Move,
  Square,
  MousePointerClick,
  Paintbrush,
  Frame,
  Eye,
  LetterText,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useSubscription } from "@/hooks/useSubscription";
import { Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { PinData, ColorPalette, StyleOverrides } from "./types";
import { PinTemplateRenderer } from "./PinTemplateRenderer";
import PinPreviewCard from "@/components/pin/PinPreviewCard";
import { CanvasElement } from "@/components/template-builder/types";
import { exportPin } from "@/lib/exportPin";
import { getTemplateFontFamily } from "@/components/pin/templates/templateFonts";

// Helper to convert rgb(r, g, b) to #RRGGBB
const rgbToHex = (rgb: string): string | undefined => {
  const match = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (!match) return undefined;
  const [, r, g, b] = match.map(Number);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase()}`;
};

// Find leaf text node element matching content
const findLeafByContent = (container: HTMLElement, content: string): HTMLElement | null => {
  if (!content) return null;
  const lower = content.toLowerCase().trim();
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
  let node: Text | null;
  while ((node = walker.nextNode() as Text | null)) {
    if (node.textContent && node.textContent.toLowerCase().trim().includes(lower)) {
      return node.parentElement;
    }
  }
  return null;
};

// Extract template default styles from the rendered DOM
const extractTemplateDefaults = (container: HTMLDivElement): Partial<StyleOverrides> => {
  const defaults: Partial<StyleOverrides> = {};

  // Title color from h1
  const h1 = container.querySelector('h1');
  if (h1) {
    defaults.titleColor = rgbToHex(window.getComputedStyle(h1).color);
    const fontFamily = window.getComputedStyle(h1).fontFamily;
    if (fontFamily) defaults.titleFontFamily = fontFamily;
  }

  // Background color from root div
  const rootDiv = container.querySelector(':scope > div') || container;
  const bgColor = rgbToHex(window.getComputedStyle(rootDiv).backgroundColor);
  if (bgColor && bgColor !== '#000000') defaults.bgColor = bgColor;

  // CTA color - look for elements with text like "Read More", "Learn More", etc.
  const allSpans = container.querySelectorAll('span, a, button, p');
  for (const el of Array.from(allSpans)) {
    const text = el.textContent?.toLowerCase().trim() || '';
    if (text.includes('read more') || text.includes('learn more') || text.includes('shop now') || text.includes('get started') || text.includes('click here') || text.includes('view') || text.includes('discover')) {
      defaults.ctaColor = rgbToHex(window.getComputedStyle(el).color);
      break;
    }
  }

  // Site name color - look for elements with domain-like text
  for (const el of Array.from(allSpans)) {
    const text = el.textContent?.toLowerCase().trim() || '';
    if (text.includes('.com') || text.includes('.net') || text.includes('.org') || text.includes('blog') || text.includes('www')) {
      defaults.siteNameColor = rgbToHex(window.getComputedStyle(el).color);
      break;
    }
  }

  return defaults;
};
interface PinEditModalProps {
  pin: PinData | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (updatedPin: PinData) => void;
  templates: { id: string; name: string; thumbnail?: string }[];
  palettes: ColorPalette[];
}

// AI Settings interface
interface AISettings {
  titleLength: number;
  keepSimilar: boolean;
  seoLevel: 'low' | 'medium' | 'high';
}

// Helper to get element role
const getElementRole = (el: CanvasElement): "title" | "subtitle" | "image" | "website" | "other" => {
  const name = el.name.toLowerCase();
  
  if (el.type === "image") {
    if (name.includes("main") || name.includes("image") || name.includes("photo")) {
      return "image";
    }
  }
  
  if (el.type === "text") {
    if (name === "website" || name.includes("url") || el.content.includes(".com")) {
      return "website";
    }
    if (name === "title" || name.includes("headline") || name.includes("header")) {
      return "title";
    }
    if (name === "subtitle" || name.includes("description") || name.includes("subhead")) {
      return "subtitle";
    }
  }
  
  return "other";
};

export const PinEditModal = ({
  pin,
  open,
  onOpenChange,
  onSave,
  templates,
  palettes,
}: PinEditModalProps) => {
  const { toast } = useToast();
  const { isPro } = useSubscription();
  const navigateTo = useNavigate();
  const [editedPin, setEditedPin] = useState<PinData | null>(pin);
  const [generatingTitle, setGeneratingTitle] = useState(false);
  const [generatingDesc, setGeneratingDesc] = useState(false);
  const [generatingImage, setGeneratingImage] = useState(false);
  const [regeneratingAll, setRegeneratingAll] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [templateDefaults, setTemplateDefaults] = useState<Partial<StyleOverrides>>({});
  const imageInputRef = useRef<HTMLInputElement>(null);
  const [downloading, setDownloading] = useState(false);

  // Callback when preview DOM is ready - extract default styles
  const handlePreviewRendered = useCallback((container: HTMLDivElement) => {
    const defaults = extractTemplateDefaults(container);
    setTemplateDefaults(defaults);
  }, []);
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editedPin) return;
    if (!file.type.startsWith("image/")) {
      toast({ title: "Invalid file", description: "Please select an image file.", variant: "destructive" });
      return;
    }
    setUploadingImage(true);
    try {
      const filePath = `pin-uploads/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
      const { error: uploadError } = await supabase.storage.from("pin-images").upload(filePath, file);
      if (uploadError) throw uploadError;
      const { data: { publicUrl } } = supabase.storage.from("pin-images").getPublicUrl(filePath);
      setEditedPin({ ...editedPin, imageUrl: publicUrl });
      toast({ title: "Image uploaded!" });
    } catch (err: any) {
      toast({ title: "Upload failed", description: err.message, variant: "destructive" });
    } finally {
      setUploadingImage(false);
      if (imageInputRef.current) imageInputRef.current.value = "";
    }
  };

  const [aiSettings, setAiSettings] = useState<AISettings>({
    titleLength: 60,
    keepSimilar: true,
    seoLevel: 'medium',
  });

  // Update local state when pin prop changes
  useEffect(() => {
    if (pin) {
      setEditedPin({ ...pin });
      setTemplateDefaults({}); // Reset defaults so they get re-extracted
    }
  }, [pin]);

  // Extract editable elements from template
  const editableElements = useMemo(() => {
    if (!editedPin?.templateElements) return { title: null, subtitle: null, image: null, website: null };
    
    let title: CanvasElement | null = null;
    let subtitle: CanvasElement | null = null;
    let image: CanvasElement | null = null;
    let website: CanvasElement | null = null;
    
    editedPin.templateElements.forEach((el) => {
      const role = getElementRole(el);
      if (role === "title" && !title) title = el;
      else if (role === "subtitle" && !subtitle) subtitle = el;
      else if (role === "image" && !image) image = el;
      else if (role === "website" && !website) website = el;
    });
    
    return { title, subtitle, image, website };
  }, [editedPin?.templateElements]);

  const handleDownload = useCallback(async () => {
    if (!editedPin?.templateVariant) return;
    setDownloading(true);
    try {
      const blob = await exportPin({
        templateVariant: editedPin.templateVariant,
        title: editedPin.title,
        siteName: editedPin.brandName || editedPin.websiteDisplay || "",
        siteUrl: editedPin.websiteUrl || "",
        image: editedPin.imageUrl || "",
        cta: editedPin.ctaText || "Read More",
        items: editedPin.items,
        styleOverrides: editedPin.styleOverrides,
        scale: 2,
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `pin-${editedPin.templateVariant}.png`;
      a.click();
      URL.revokeObjectURL(url);
      toast({ title: "Downloaded!", description: "Your pin has been saved as PNG." });
    } catch (err: any) {
      toast({ title: "Download failed", description: err.message, variant: "destructive" });
    } finally {
      setDownloading(false);
    }
  }, [editedPin, toast]);

  if (!editedPin) return null;

  // Update a specific element's content
  const updateElementContent = (elementId: string, newContent: string) => {
    if (!editedPin.templateElements) return;
    
    const updatedElements = editedPin.templateElements.map((el) => {
      if (el.id === elementId) {
        return { ...el, content: newContent };
      }
      return el;
    });
    
    setEditedPin({ ...editedPin, templateElements: updatedElements });
  };

  const handleProGate = () => {
    toast({ title: "Pro Feature", description: "AI features require a Pro plan. Upgrade to unlock!" });
    navigateTo("/pricing");
  };

  const generateWithAI = async (type: "title" | "description" | "image") => {
    if (!isPro) { handleProGate(); return; }
    const setLoading = type === "title" ? setGeneratingTitle : 
                      type === "description" ? setGeneratingDesc : 
                      setGeneratingImage;
    
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("ai-generate", {
        body: {
          type,
          content: editedPin.title || editedPin.description || "Pinterest pin",
          style: editedPin.palette.name,
          maxLength: aiSettings.titleLength,
          keepSimilar: aiSettings.keepSimilar,
          seoLevel: aiSettings.seoLevel,
        },
      });

      if (error) throw error;

      if (type === "title" && data.content) {
        // Update both the pin title AND the template element immediately
        const newTitle = data.content;
        const updatedPin = { ...editedPin, title: newTitle };
        
        // Also update the title element in template for immediate preview update
        if (editableElements.title && editedPin.templateElements) {
          const updatedElements = editedPin.templateElements.map((el) => {
            if (el.id === editableElements.title!.id) {
              return { ...el, content: newTitle.toUpperCase() };
            }
            return el;
          });
          updatedPin.templateElements = updatedElements;
        }
        
        setEditedPin(updatedPin);
        toast({ title: "Title Generated", description: `SEO-optimized title (~${newTitle.length} chars)` });
      } else if (type === "description" && data.content) {
        // Update both description AND template subtitle element
        const newDesc = data.content;
        const updatedPin = { ...editedPin, description: newDesc };
        
        if (editableElements.subtitle && editedPin.templateElements) {
          const updatedElements = editedPin.templateElements.map((el) => {
            if (el.id === editableElements.subtitle!.id) {
              return { ...el, content: newDesc };
            }
            return el;
          });
          updatedPin.templateElements = updatedElements;
        }
        
        setEditedPin(updatedPin);
        toast({ title: "Description Generated", description: "AI has created a new SEO description." });
      } else if (type === "image" && data.imageUrl) {
        // Update image URL and template image element
        const newImageUrl = data.imageUrl;
        const updatedPin = { ...editedPin, imageUrl: newImageUrl };
        
        if (editableElements.image && editedPin.templateElements) {
          const updatedElements = editedPin.templateElements.map((el) => {
            if (el.id === editableElements.image!.id) {
              return { ...el, content: newImageUrl };
            }
            return el;
          });
          updatedPin.templateElements = updatedElements;
        }
        
        setEditedPin(updatedPin);
        toast({ title: "Image Generated", description: "AI has created a new image for your pin." });
      }
    } catch (error) {
      toast({
        title: "Generation Failed",
        description: error instanceof Error ? error.message : "Failed to generate content",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Regenerate ALL with AI (title + description in one call)
  const regenerateAllWithAI = async () => {
    if (!isPro) { handleProGate(); return; }
    if (!editedPin) return;
    setRegeneratingAll(true);
    try {
      // Generate title
      const { data: titleData, error: titleError } = await supabase.functions.invoke("ai-generate", {
        body: {
          type: "title",
          content: editedPin.title || editedPin.description || "Pinterest pin",
          style: editedPin.palette.name,
          maxLength: aiSettings.titleLength,
          keepSimilar: false,
          seoLevel: 'high',
        },
      });
      if (titleError) throw titleError;

      // Generate description
      const { data: descData, error: descError } = await supabase.functions.invoke("ai-generate", {
        body: {
          type: "description",
          content: titleData?.content || editedPin.title || "Pinterest pin",
          style: editedPin.palette.name,
          seoLevel: 'high',
        },
      });
      if (descError) throw descError;

      const newTitle = titleData?.content || editedPin.title;
      const newDesc = descData?.content || editedPin.description;
      
      const updatedPin = { ...editedPin, title: newTitle, description: newDesc };
      
      // Update template elements too
      if (editedPin.templateElements) {
        const updatedElements = editedPin.templateElements.map((el) => {
          const role = getElementRole(el);
          if (role === "title" && el.id === editableElements.title?.id) {
            return { ...el, content: newTitle.toUpperCase() };
          }
          if (role === "subtitle" && el.id === editableElements.subtitle?.id) {
            return { ...el, content: newDesc };
          }
          return el;
        });
        updatedPin.templateElements = updatedElements;
      }
      
      setEditedPin(updatedPin);
      toast({ title: "✨ AI Regenerated", description: "Title and description regenerated with SEO optimization." });
    } catch (error) {
      toast({
        title: "Regeneration Failed",
        description: error instanceof Error ? error.message : "Failed to regenerate",
        variant: "destructive",
      });
    } finally {
      setRegeneratingAll(false);
    }
  };

  const handleSave = () => {
    onSave(editedPin);
    onOpenChange(false);
  };

  const hasTemplateElements = editedPin.templateElements && editedPin.templateElements.length > 0 && editedPin.canvasSize;
  const templateDisplayName = editedPin.templateId?.replace("premium-", "").replace(/-/g, " ") || "Template";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto bg-background border-border shadow-2xl">
        <DialogHeader className="pb-2">
          <DialogTitle className="flex items-center gap-2 text-lg text-foreground">
            <Sparkles className="h-4 w-4 text-primary" />
            Edit Pin
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Customize your Pinterest pin content and design
          </DialogDescription>
        </DialogHeader>

        <div className="grid lg:grid-cols-[1fr_220px] gap-4 py-2">
          {/* Edit Form */}
          <div className="space-y-3">
            <Tabs defaultValue="elements" className="w-full">
              <TabsList className="grid w-full grid-cols-3 h-9">
                <TabsTrigger value="elements" className="flex items-center gap-1.5 text-xs">
                  <Layers className="h-3.5 w-3.5" />
                  Elements
                </TabsTrigger>
                <TabsTrigger value="style" className="flex items-center gap-1.5 text-xs">
                  <Palette className="h-3.5 w-3.5" />
                  Style
                </TabsTrigger>
                <TabsTrigger value="metadata" className="flex items-center gap-1.5 text-xs">
                  <AlignLeft className="h-3.5 w-3.5" />
                  Details
                </TabsTrigger>
              </TabsList>

              {/* Template Elements Tab */}
              <TabsContent value="elements" className="space-y-3 mt-3">
                {hasTemplateElements ? (
                  <>
                    {/* Title Element with AI Settings */}
                    {editableElements.title && (
                      <div className="space-y-2 p-3 border rounded-lg bg-muted/30">
                        <div className="flex items-center justify-between">
                          <Label className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                            <Type className="h-3.5 w-3.5 text-primary" />
                            Title
                            <Badge variant="outline" className="ml-1 text-[10px] h-4">
                              {editableElements.title.content.length}/{aiSettings.titleLength}
                            </Badge>
                          </Label>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => generateWithAI("title")}
                            disabled={generatingTitle}
                            className={`h-7 text-xs px-2 ${isPro ? "text-primary" : "text-muted-foreground opacity-70"}`}
                          >
                            {generatingTitle ? (
                              <Loader2 className="h-3 w-3 animate-spin mr-1" />
                            ) : isPro ? (
                              <Wand2 className="h-3 w-3 mr-1" />
                            ) : (
                              <Lock className="h-3 w-3 mr-1 text-amber-500" />
                            )}
                            AI Rewrite
                            {!isPro && <Badge variant="outline" className="ml-1 text-[8px] h-3.5 px-1 border-amber-500/50 text-amber-600">Pro</Badge>}
                          </Button>
                        </div>
                        <Textarea
                          value={editableElements.title.content}
                          onChange={(e) => updateElementContent(editableElements.title!.id, e.target.value.toUpperCase())}
                          placeholder="YOUR HEADLINE"
                          rows={2}
                          className="text-sm font-bold uppercase"
                        />
                        
                        {/* AI Settings Inline */}
                        <div className="pt-2 space-y-2 border-t mt-2">
                          <div className="flex items-center justify-between">
                            <Label className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                              <Target className="h-3 w-3" />
                              Target: {aiSettings.titleLength} chars
                            </Label>
                            <Slider
                              value={[aiSettings.titleLength]}
                              onValueChange={([val]) => setAiSettings({ ...aiSettings, titleLength: val })}
                              min={40}
                              max={100}
                              step={5}
                              className="w-24"
                            />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] text-muted-foreground">Keep similar</span>
                            <Switch
                              checked={aiSettings.keepSimilar}
                              onCheckedChange={(keepSimilar) => setAiSettings({ ...aiSettings, keepSimilar })}
                              className="scale-75"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Subtitle Element */}
                    {editableElements.subtitle && (
                      <div className="space-y-1.5 p-3 border rounded-lg bg-muted/30">
                        <Label className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                          <AlignLeft className="h-3.5 w-3.5 text-primary" />
                          Subtitle
                        </Label>
                        <Input
                          value={editableElements.subtitle.content}
                          onChange={(e) => updateElementContent(editableElements.subtitle!.id, e.target.value)}
                          placeholder="Supporting text"
                          className="text-sm h-9"
                        />
                      </div>
                    )}

                    {/* Image Element */}
                    {editableElements.image && (
                      <div className="space-y-1.5 p-3 border rounded-lg bg-muted/30">
                        <div className="flex items-center justify-between">
                          <Label className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                            <ImageIcon className="h-3.5 w-3.5 text-primary" />
                            Image
                          </Label>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => generateWithAI("image")}
                            disabled={generatingImage}
                            className={`h-7 text-xs px-2 ${isPro ? "text-primary" : "text-muted-foreground opacity-70"}`}
                          >
                            {generatingImage ? (
                              <Loader2 className="h-3 w-3 animate-spin mr-1" />
                            ) : isPro ? (
                              <Wand2 className="h-3 w-3 mr-1" />
                            ) : (
                              <Lock className="h-3 w-3 mr-1 text-amber-500" />
                            )}
                            AI
                            {!isPro && <Badge variant="outline" className="ml-1 text-[8px] h-3.5 px-1 border-amber-500/50 text-amber-600">Pro</Badge>}
                          </Button>
                        </div>
                        <Input
                          value={editableElements.image.content}
                          onChange={(e) => updateElementContent(editableElements.image!.id, e.target.value)}
                          placeholder="https://example.com/image.jpg"
                          className="text-sm h-9"
                        />
                        {editableElements.image.content && (
                          <img
                            src={editableElements.image.content}
                            alt="Preview"
                            className="w-16 h-16 object-cover rounded border mt-1"
                            onError={(e) => (e.currentTarget.style.display = "none")}
                          />
                        )}
                      </div>
                    )}

                    {/* Website Element */}
                    {editableElements.website && (
                      <div className="space-y-1.5 p-3 border rounded-lg bg-muted/30">
                        <Label className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                          <Link2 className="h-3.5 w-3.5 text-primary" />
                          Website
                        </Label>
                        <Input
                          value={editableElements.website.content}
                          onChange={(e) => updateElementContent(editableElements.website!.id, e.target.value.toUpperCase())}
                          placeholder="YOURWEBSITE.COM"
                          className="uppercase text-sm h-9"
                        />
                      </div>
                    )}

                    {/* Template Selection */}
                    <div className="space-y-1.5 p-3 border rounded-lg bg-muted/30">
                      <Label className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                        <Palette className="h-3.5 w-3.5 text-primary" />
                        Template
                      </Label>
                      <Select
                        value={editedPin.templateId}
                        onValueChange={(value) => setEditedPin({ ...editedPin, templateId: value })}
                      >
                        <SelectTrigger className="h-9 text-sm">
                          <SelectValue placeholder={templateDisplayName} />
                        </SelectTrigger>
                        <SelectContent>
                          {templates.map((t) => (
                            <SelectItem key={t.id} value={t.id}>
                              {t.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </>
                ) : editedPin.templateVariant ? (
                  /* Direct prop editor for templateVariant pins (30-day plan, etc.) */
                  <div className="space-y-3">
                    {/* Title */}
                    <div className="space-y-2 p-3 border rounded-lg bg-muted/30">
                      <div className="flex items-center justify-between">
                        <Label className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                          <Type className="h-3.5 w-3.5 text-primary" />
                          Title
                          <Badge variant="outline" className="ml-1 text-[10px] h-4">
                            {editedPin.title.length} chars
                          </Badge>
                        </Label>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => generateWithAI("title")}
                          disabled={generatingTitle}
                          className={`h-7 text-xs px-2 ${isPro ? "text-primary" : "text-muted-foreground opacity-70"}`}
                        >
                          {generatingTitle ? (
                            <Loader2 className="h-3 w-3 animate-spin mr-1" />
                          ) : isPro ? (
                            <Wand2 className="h-3 w-3 mr-1" />
                          ) : (
                            <Lock className="h-3 w-3 mr-1 text-amber-500" />
                          )}
                          AI Rewrite
                          {!isPro && <Badge variant="outline" className="ml-1 text-[8px] h-3.5 px-1 border-amber-500/50 text-amber-600">Pro</Badge>}
                        </Button>
                      </div>
                      <Textarea
                        value={editedPin.title}
                        onChange={(e) => setEditedPin({ ...editedPin, title: e.target.value })}
                        placeholder="Your pin title..."
                        rows={2}
                        className="text-sm font-bold"
                      />
                    </div>

                    {/* CTA Text */}
                    <div className="space-y-1.5 p-3 border rounded-lg bg-muted/30">
                      <Label className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                        <Target className="h-3.5 w-3.5 text-primary" />
                        CTA Text
                      </Label>
                      <Input
                        value={editedPin.ctaText || ""}
                        onChange={(e) => setEditedPin({ ...editedPin, ctaText: e.target.value })}
                        placeholder="Read More"
                        className="text-sm h-9"
                      />
                    </div>

                    {/* Image URL */}
                    <div className="space-y-1.5 p-3 border rounded-lg bg-muted/30">
                      <div className="flex items-center justify-between">
                        <Label className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                          <ImageIcon className="h-3.5 w-3.5 text-primary" />
                          Image
                        </Label>
                        <div className="flex gap-1">
                          <input
                            ref={imageInputRef}
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleImageUpload}
                          />
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => imageInputRef.current?.click()}
                            disabled={uploadingImage}
                            className="text-primary h-7 text-xs px-2"
                          >
                            {uploadingImage ? (
                              <Loader2 className="h-3 w-3 animate-spin mr-1" />
                            ) : (
                              <Upload className="h-3 w-3 mr-1" />
                            )}
                            Upload
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => generateWithAI("image")}
                            disabled={generatingImage}
                            className={`h-7 text-xs px-2 ${isPro ? "text-primary" : "text-muted-foreground opacity-70"}`}
                          >
                            {generatingImage ? (
                              <Loader2 className="h-3 w-3 animate-spin mr-1" />
                            ) : isPro ? (
                              <Wand2 className="h-3 w-3 mr-1" />
                            ) : (
                              <Lock className="h-3 w-3 mr-1 text-amber-500" />
                            )}
                            AI
                            {!isPro && <Badge variant="outline" className="ml-1 text-[8px] h-3.5 px-1 border-amber-500/50 text-amber-600">Pro</Badge>}
                          </Button>
                        </div>
                      </div>
                      <Input
                        value={editedPin.imageUrl || ""}
                        onChange={(e) => setEditedPin({ ...editedPin, imageUrl: e.target.value })}
                        placeholder="https://example.com/image.jpg"
                        className="text-sm h-9"
                      />
                      {editedPin.imageUrl && (
                        <img
                          src={editedPin.imageUrl}
                          alt="Preview"
                          className="w-16 h-16 object-cover rounded border mt-1"
                          onError={(e) => (e.currentTarget.style.display = "none")}
                        />
                      )}
                    </div>

                    {/* Site Name */}
                    <div className="space-y-1.5 p-3 border rounded-lg bg-muted/30">
                      <Label className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                        <Link2 className="h-3.5 w-3.5 text-primary" />
                        Site Name
                      </Label>
                      <Input
                        value={editedPin.brandName || editedPin.websiteDisplay || ""}
                        onChange={(e) => setEditedPin({ ...editedPin, brandName: e.target.value, websiteDisplay: e.target.value })}
                        placeholder="yourblog.com"
                        className="text-sm h-9"
                      />
                    </div>

                    {/* Items (for checklist/tips/infographic templates) */}
                    {editedPin.items && editedPin.items.length > 0 && (
                      <div className="space-y-2 p-3 border rounded-lg bg-muted/30">
                        <Label className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                          <Layers className="h-3.5 w-3.5 text-primary" />
                          Items
                        </Label>
                        {editedPin.items.map((item, idx) => (
                          <div key={idx} className="flex gap-2">
                            <Input
                              value={item}
                              onChange={(e) => {
                                const newItems = [...(editedPin.items || [])];
                                newItems[idx] = e.target.value;
                                setEditedPin({ ...editedPin, items: newItems });
                              }}
                              placeholder={`Item ${idx + 1}`}
                              className="text-sm h-8"
                            />
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 px-2 text-destructive"
                              onClick={() => {
                                const newItems = (editedPin.items || []).filter((_, i) => i !== idx);
                                setEditedPin({ ...editedPin, items: newItems });
                              }}
                            >
                              ×
                            </Button>
                          </div>
                        ))}
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full h-7 text-xs"
                          onClick={() => setEditedPin({ ...editedPin, items: [...(editedPin.items || []), ""] })}
                        >
                          + Add Item
                        </Button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <Layers className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No template elements found</p>
                    <p className="text-sm">Switch to Pin Details tab to edit metadata</p>
                  </div>
                )}
              </TabsContent>

              {/* Style Tab - Accordion sections */}
              <TabsContent value="style" className="space-y-3 mt-3">
                {editedPin.templateVariant ? (
                  <div className="space-y-3">
                    {/* Quick Presets */}
                    <div className="flex gap-2">
                      {[
                        { name: 'Minimal', overrides: { titleColor: '#1E293B', bgColor: '#FFFFFF', ctaStyle: 'plain' as const, borderStyle: 'none' as const, textShadow: 'none' as const, overlayOpacity: 0 } },
                        { name: 'Bold', overrides: { titleColor: '#FFFFFF', bgColor: '#0F172A', ctaStyle: 'button' as const, ctaColor: '#E11D48', ctaBgColor: '#E11D48', textShadow: 'strong' as const, borderStyle: 'solid' as const, borderColor: '#E11D48', borderWidth: 4 } },
                        { name: 'Elegant', overrides: { titleColor: '#78350F', bgColor: '#FFFBEB', ctaStyle: 'underline' as const, ctaColor: '#D97706', borderStyle: 'gold-double' as const, borderColor: '#D4AF37', borderWidth: 6, titleLetterSpacing: 4 } },
                        { name: 'Dark', overrides: { titleColor: '#F8FAFC', bgColor: '#0F172A', ctaStyle: 'button' as const, ctaColor: '#38BDF8', ctaBgColor: '#0EA5E9', siteNameColor: '#94A3B8', overlayColor: '#000000', overlayOpacity: 0.3, textShadow: 'medium' as const } },
                      ].map((preset) => (
                        <button
                          key={preset.name}
                          onClick={() => setEditedPin({
                            ...editedPin,
                            styleOverrides: { ...editedPin.styleOverrides, ...preset.overrides }
                          })}
                          className="flex-1 px-2 py-1.5 rounded-lg text-xs font-medium border border-border bg-background text-muted-foreground hover:border-primary/50 hover:bg-primary/5 transition-all"
                        >
                          {preset.name}
                        </button>
                      ))}
                    </div>

                    {/* Prominent Background Color - always visible */}
                    <div className="flex items-center gap-3 p-2.5 rounded-lg border border-border bg-muted/30">
                      <div className="flex-1">
                        <ColorPickerInput label="Background Color" value={editedPin.styleOverrides?.bgColor || templateDefaults.bgColor || '#FAFAFA'} onChange={(c) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, bgColor: c } })} />
                      </div>
                      <span className="text-[9px] text-muted-foreground/60 whitespace-nowrap">{editedPin.styleOverrides?.bgColor ? '(custom)' : '(default)'}</span>
                    </div>

                    <Accordion type="multiple" defaultValue={["typography", "colors"]} className="space-y-1">
                      {/* Typography */}
                      <AccordionItem value="typography" className="border rounded-lg px-3">
                        <AccordionTrigger className="py-2 text-xs font-medium text-muted-foreground hover:no-underline">
                          <span className="flex items-center gap-1.5"><Type className="h-3.5 w-3.5 text-primary" /> Typography</span>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-3 pb-3">
                          <div className="space-y-1.5">
                            <Label className="text-[11px] text-muted-foreground">Title Size: {editedPin.styleOverrides?.titleFontSize || 'Auto'}px</Label>
                            <Slider value={[editedPin.styleOverrides?.titleFontSize || 72]} onValueChange={([v]) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, titleFontSize: v } })} min={48} max={120} step={2} />
                          </div>
                          <div className="space-y-1.5">
                            <Label className="text-[11px] text-muted-foreground">Font Family</Label>
                            <Select value={editedPin.styleOverrides?.titleFontFamily || ''} onValueChange={(v) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, titleFontFamily: v || undefined } })}>
                              <SelectTrigger className="h-8 text-xs"><SelectValue placeholder={editedPin.templateVariant ? getTemplateFontFamily(editedPin.templateVariant).replace(/'/g, '').split(',')[0] : "Template Default"} /></SelectTrigger>
                              <SelectContent>
                                <SelectItem value="default">Template Default</SelectItem>
                                <SelectItem value="'Playfair Display', serif">Playfair Display</SelectItem>
                                <SelectItem value="'Oswald', sans-serif">Oswald</SelectItem>
                                <SelectItem value="'Lora', serif">Lora</SelectItem>
                                <SelectItem value="'Raleway', sans-serif">Raleway</SelectItem>
                                <SelectItem value="'Merriweather', serif">Merriweather</SelectItem>
                                <SelectItem value="'Bebas Neue', sans-serif">Bebas Neue</SelectItem>
                                <SelectItem value="'Space Grotesk', sans-serif">Space Grotesk</SelectItem>
                                <SelectItem value="'Poppins', sans-serif">Poppins</SelectItem>
                                <SelectItem value="'Montserrat', sans-serif">Montserrat</SelectItem>
                                <SelectItem value="'Inter', sans-serif">Inter</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-1.5">
                            <Label className="text-[11px] text-muted-foreground">Letter Spacing: {editedPin.styleOverrides?.titleLetterSpacing ?? 0}px</Label>
                            <Slider value={[editedPin.styleOverrides?.titleLetterSpacing ?? 0]} onValueChange={([v]) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, titleLetterSpacing: v } })} min={-2} max={10} step={0.5} />
                          </div>
                          <div className="space-y-1.5">
                            <Label className="text-[11px] text-muted-foreground">Text Shadow</Label>
                            <div className="flex gap-1.5">
                              {(['none', 'subtle', 'medium', 'strong'] as const).map((s) => (
                                <button key={s} onClick={() => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, textShadow: s } })}
                                  className={`flex-1 px-1.5 py-1 rounded text-[10px] font-medium border transition-all ${(editedPin.styleOverrides?.textShadow || 'none') === s ? 'bg-primary text-primary-foreground border-primary' : 'bg-background text-muted-foreground border-border hover:border-primary/50'}`}>
                                  {s.charAt(0).toUpperCase() + s.slice(1)}
                                </button>
                              ))}
                            </div>
                          </div>
                          {editedPin.items && editedPin.items.length > 0 && (
                            <div className="space-y-1.5">
                              <Label className="text-[11px] text-muted-foreground">Items Size: {editedPin.styleOverrides?.itemsFontSize || 28}px</Label>
                              <Slider value={[editedPin.styleOverrides?.itemsFontSize || 28]} onValueChange={([v]) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, itemsFontSize: v } })} min={18} max={35} step={1} />
                            </div>
                          )}
                          <div className="space-y-1.5">
                            <Label className="text-[11px] text-muted-foreground">Site Name Size: {editedPin.styleOverrides?.siteNameFontSize || 'Auto'}px</Label>
                            <Slider value={[editedPin.styleOverrides?.siteNameFontSize || 24]} onValueChange={([v]) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, siteNameFontSize: v } })} min={14} max={35} step={1} />
                          </div>
                          <div className="space-y-1.5">
                            <Label className="text-[11px] text-muted-foreground">Site Name Font</Label>
                            <Select value={editedPin.styleOverrides?.siteNameFontFamily || ''} onValueChange={(v) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, siteNameFontFamily: v || undefined } })}>
                              <SelectTrigger className="h-8 text-xs"><SelectValue placeholder="Same as Title" /></SelectTrigger>
                              <SelectContent>
                                <SelectItem value="default">Same as Title</SelectItem>
                                <SelectItem value="'Playfair Display', serif">Playfair Display</SelectItem>
                                <SelectItem value="'Oswald', sans-serif">Oswald</SelectItem>
                                <SelectItem value="'Lora', serif">Lora</SelectItem>
                                <SelectItem value="'Raleway', sans-serif">Raleway</SelectItem>
                                <SelectItem value="'Merriweather', serif">Merriweather</SelectItem>
                                <SelectItem value="'Bebas Neue', sans-serif">Bebas Neue</SelectItem>
                                <SelectItem value="'Space Grotesk', sans-serif">Space Grotesk</SelectItem>
                                <SelectItem value="'Poppins', sans-serif">Poppins</SelectItem>
                                <SelectItem value="'Montserrat', sans-serif">Montserrat</SelectItem>
                                <SelectItem value="'Inter', sans-serif">Inter</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* Colors & Background */}
                      <AccordionItem value="colors" className="border rounded-lg px-3">
                        <AccordionTrigger className="py-2 text-xs font-medium text-muted-foreground hover:no-underline">
                          <span className="flex items-center gap-1.5"><Palette className="h-3.5 w-3.5 text-primary" /> Colors & Background</span>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-3 pb-3">
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <ColorPickerInput label="Title" value={editedPin.styleOverrides?.titleColor || templateDefaults.titleColor || '#1E293B'} onChange={(c) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, titleColor: c } })} />
                              <span className="text-[9px] text-muted-foreground/60 mt-0.5 block">{editedPin.styleOverrides?.titleColor ? '(custom)' : '(template default)'}</span>
                            </div>
                            <div>
                              <ColorPickerInput label="CTA" value={editedPin.styleOverrides?.ctaColor || templateDefaults.ctaColor || '#E11D48'} onChange={(c) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, ctaColor: c } })} />
                              <span className="text-[9px] text-muted-foreground/60 mt-0.5 block">{editedPin.styleOverrides?.ctaColor ? '(custom)' : '(template default)'}</span>
                            </div>
                            <div>
                              <ColorPickerInput label="Site Name" value={editedPin.styleOverrides?.siteNameColor || templateDefaults.siteNameColor || '#FFFFFF'} onChange={(c) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, siteNameColor: c } })} />
                              <span className="text-[9px] text-muted-foreground/60 mt-0.5 block">{editedPin.styleOverrides?.siteNameColor ? '(custom)' : '(template default)'}</span>
                            </div>
                            <div>
                              <ColorPickerInput label="Background" value={editedPin.styleOverrides?.bgColor || templateDefaults.bgColor || '#FAFAFA'} onChange={(c) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, bgColor: c } })} />
                              <span className="text-[9px] text-muted-foreground/60 mt-0.5 block">{editedPin.styleOverrides?.bgColor ? '(custom)' : '(template default)'}</span>
                            </div>
                          </div>
                          <div className="space-y-1.5">
                            <Label className="text-[11px] text-muted-foreground">Background Style</Label>
                            <div className="flex gap-1.5">
                              {(['solid', 'gradient'] as const).map((s) => (
                                <button key={s} onClick={() => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, bgStyle: s } })}
                                  className={`flex-1 px-2 py-1 rounded text-[10px] font-medium border transition-all ${(editedPin.styleOverrides?.bgStyle || 'solid') === s ? 'bg-primary text-primary-foreground border-primary' : 'bg-background text-muted-foreground border-border hover:border-primary/50'}`}>
                                  {s.charAt(0).toUpperCase() + s.slice(1)}
                                </button>
                              ))}
                            </div>
                          </div>
                          {editedPin.styleOverrides?.bgStyle === 'gradient' && (
                            <>
                              <ColorPickerInput label="Gradient Color 2" value={editedPin.styleOverrides?.bgGradientColor2 || '#E0E7FF'} onChange={(c) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, bgGradientColor2: c } })} />
                              <div className="space-y-1.5">
                                <Label className="text-[11px] text-muted-foreground">Direction</Label>
                                <Select value={editedPin.styleOverrides?.bgGradientDirection || 'to bottom'} onValueChange={(v) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, bgGradientDirection: v as any } })}>
                                  <SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="to bottom">Top → Bottom</SelectItem>
                                    <SelectItem value="to right">Left → Right</SelectItem>
                                    <SelectItem value="to bottom right">Diagonal</SelectItem>
                                    <SelectItem value="radial">Radial</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </>
                          )}
                        </AccordionContent>
                      </AccordionItem>

                      {/* CTA Style */}
                      <AccordionItem value="cta" className="border rounded-lg px-3">
                        <AccordionTrigger className="py-2 text-xs font-medium text-muted-foreground hover:no-underline">
                          <span className="flex items-center gap-1.5"><MousePointerClick className="h-3.5 w-3.5 text-primary" /> CTA Style</span>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-3 pb-3">
                          <div className="flex gap-1.5">
                            {(['underline', 'button', 'plain'] as const).map((s) => (
                              <button key={s} onClick={() => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, ctaStyle: s } })}
                                className={`flex-1 px-2 py-1.5 rounded text-[10px] font-medium border transition-all ${(editedPin.styleOverrides?.ctaStyle || 'underline') === s ? 'bg-primary text-primary-foreground border-primary' : 'bg-background text-muted-foreground border-border hover:border-primary/50'}`}>
                                {s.charAt(0).toUpperCase() + s.slice(1)}
                              </button>
                            ))}
                          </div>
                          <ColorPickerInput label="CTA Background" value={editedPin.styleOverrides?.ctaBgColor || ''} onChange={(c) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, ctaBgColor: c } })} />
                          <div className="space-y-1.5">
                            <Label className="text-[11px] text-muted-foreground">Corner Radius: {editedPin.styleOverrides?.ctaBorderRadius ?? 8}px</Label>
                            <Slider value={[editedPin.styleOverrides?.ctaBorderRadius ?? 8]} onValueChange={([v]) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, ctaBorderRadius: v } })} min={0} max={50} step={1} />
                          </div>
                          <div className="space-y-1.5">
                            <Label className="text-[11px] text-muted-foreground">Padding: {editedPin.styleOverrides?.ctaPadding ?? 8}px</Label>
                            <Slider value={[editedPin.styleOverrides?.ctaPadding ?? 8]} onValueChange={([v]) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, ctaPadding: v } })} min={4} max={24} step={1} />
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* Title Decoration */}
                      <AccordionItem value="deco" className="border rounded-lg px-3">
                        <AccordionTrigger className="py-2 text-xs font-medium text-muted-foreground hover:no-underline">
                          <span className="flex items-center gap-1.5"><Paintbrush className="h-3.5 w-3.5 text-primary" /> Title Decoration</span>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-3 pb-3">
                          <Select value={editedPin.styleOverrides?.titleDecoStyle || 'default'} onValueChange={(v) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, titleDecoStyle: v === 'default' ? undefined : v as any } })}>
                            <SelectTrigger className="h-8 text-xs"><SelectValue placeholder="Template Default" /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="default">Template Default</SelectItem>
                              <SelectItem value="none">None</SelectItem>
                              <SelectItem value="drop-cap">Drop Cap</SelectItem>
                              <SelectItem value="accent-word">Accent Word</SelectItem>
                              <SelectItem value="underline">Underline</SelectItem>
                              <SelectItem value="italic-first">Italic First</SelectItem>
                              <SelectItem value="two-tone">Two-Tone</SelectItem>
                            </SelectContent>
                          </Select>
                          <ColorPickerInput label="Accent Color" value={editedPin.styleOverrides?.titleDecoColor || '#c0392b'} onChange={(c) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, titleDecoColor: c } })} />
                        </AccordionContent>
                      </AccordionItem>

                      {/* Border & Frame */}
                      <AccordionItem value="border" className="border rounded-lg px-3">
                        <AccordionTrigger className="py-2 text-xs font-medium text-muted-foreground hover:no-underline">
                          <span className="flex items-center gap-1.5"><Square className="h-3.5 w-3.5 text-primary" /> Border & Frame</span>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-3 pb-3">
                          <Select value={editedPin.styleOverrides?.borderStyle || 'none'} onValueChange={(v) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, borderStyle: v as any } })}>
                            <SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="none">None</SelectItem>
                              <SelectItem value="solid">Solid</SelectItem>
                              <SelectItem value="dashed">Dashed</SelectItem>
                              <SelectItem value="double">Double</SelectItem>
                              <SelectItem value="gold-double">Gold Double</SelectItem>
                            </SelectContent>
                          </Select>
                          {editedPin.styleOverrides?.borderStyle && editedPin.styleOverrides.borderStyle !== 'none' && (
                            <>
                              <div className="space-y-1.5">
                                <Label className="text-[11px] text-muted-foreground">Width: {editedPin.styleOverrides?.borderWidth ?? 4}px</Label>
                                <Slider value={[editedPin.styleOverrides?.borderWidth ?? 4]} onValueChange={([v]) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, borderWidth: v } })} min={1} max={12} step={1} />
                              </div>
                              <ColorPickerInput label="Border Color" value={editedPin.styleOverrides?.borderColor || '#D4AF37'} onChange={(c) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, borderColor: c } })} />
                            </>
                          )}
                        </AccordionContent>
                      </AccordionItem>

                      {/* Image */}
                      <AccordionItem value="image" className="border rounded-lg px-3">
                        <AccordionTrigger className="py-2 text-xs font-medium text-muted-foreground hover:no-underline">
                          <span className="flex items-center gap-1.5"><Frame className="h-3.5 w-3.5 text-primary" /> Image</span>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-3 pb-3">
                          <div className="space-y-1.5">
                            <Label className="text-[11px] text-muted-foreground">Position</Label>
                            <div className="flex gap-1.5">
                              {(['top', 'center', 'bottom'] as const).map((pos) => (
                                <button key={pos} onClick={() => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, imagePosition: pos } })}
                                  className={`flex-1 px-2 py-1 rounded text-[10px] font-medium border transition-all ${(editedPin.styleOverrides?.imagePosition || 'center') === pos ? 'bg-primary text-primary-foreground border-primary' : 'bg-background text-muted-foreground border-border hover:border-primary/50'}`}>
                                  {pos.charAt(0).toUpperCase() + pos.slice(1)}
                                </button>
                              ))}
                            </div>
                          </div>
                          <div className="space-y-1.5">
                            <Label className="text-[11px] text-muted-foreground">Corner Radius: {editedPin.styleOverrides?.imageRadius ?? 0}px</Label>
                            <Slider value={[editedPin.styleOverrides?.imageRadius ?? 0]} onValueChange={([v]) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, imageRadius: v } })} min={0} max={40} step={1} />
                          </div>
                          <div className="space-y-1.5">
                            <Label className="text-[11px] text-muted-foreground">Image Border: {editedPin.styleOverrides?.imageBorderWidth ?? 0}px</Label>
                            <Slider value={[editedPin.styleOverrides?.imageBorderWidth ?? 0]} onValueChange={([v]) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, imageBorderWidth: v } })} min={0} max={8} step={1} />
                          </div>
                          {(editedPin.styleOverrides?.imageBorderWidth ?? 0) > 0 && (
                            <ColorPickerInput label="Image Border Color" value={editedPin.styleOverrides?.imageBorderColor || '#FFFFFF'} onChange={(c) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, imageBorderColor: c } })} />
                          )}
                          <div className="space-y-1.5">
                            <Label className="text-[11px] text-muted-foreground">Opacity: {Math.round((editedPin.styleOverrides?.imageOpacity ?? 1) * 100)}%</Label>
                            <Slider value={[editedPin.styleOverrides?.imageOpacity ?? 1]} onValueChange={([v]) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, imageOpacity: v } })} min={0.3} max={1} step={0.05} />
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* Overlay */}
                      <AccordionItem value="overlay" className="border rounded-lg px-3">
                        <AccordionTrigger className="py-2 text-xs font-medium text-muted-foreground hover:no-underline">
                          <span className="flex items-center gap-1.5"><Eye className="h-3.5 w-3.5 text-primary" /> Overlay</span>
                        </AccordionTrigger>
                        <AccordionContent className="space-y-3 pb-3">
                          <ColorPickerInput label="Overlay Color" value={editedPin.styleOverrides?.overlayColor || '#000000'} onChange={(c) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, overlayColor: c } })} />
                          <div className="space-y-1.5">
                            <Label className="text-[11px] text-muted-foreground">Opacity: {Math.round((editedPin.styleOverrides?.overlayOpacity ?? 0) * 100)}%</Label>
                            <Slider value={[editedPin.styleOverrides?.overlayOpacity ?? 0]} onValueChange={([v]) => setEditedPin({ ...editedPin, styleOverrides: { ...editedPin.styleOverrides, overlayOpacity: v } })} min={0} max={0.8} step={0.05} />
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>

                    {/* Reset button */}
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full text-xs"
                      onClick={() => setEditedPin({ ...editedPin, styleOverrides: undefined })}
                    >
                      Reset to Template Defaults
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <Palette className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Style controls are available for gallery templates</p>
                  </div>
                )}
              </TabsContent>

              {/* Pin Metadata Tab */}
              <TabsContent value="metadata" className="space-y-5 mt-4">
                {/* Title (for Pinterest) */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="flex items-center gap-2 text-muted-foreground">
                      <Type className="h-4 w-4" />
                      Pin Title (For Pinterest)
                    </Label>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => generateWithAI("title")}
                      disabled={generatingTitle}
                      className="text-primary"
                    >
                      {generatingTitle ? (
                        <Loader2 className="h-4 w-4 animate-spin mr-1" />
                      ) : (
                        <Wand2 className="h-4 w-4 mr-1" />
                      )}
                      AI Generate
                    </Button>
                  </div>
                  <Input
                    value={editedPin.title}
                    onChange={(e) => setEditedPin({ ...editedPin, title: e.target.value })}
                    placeholder="Enter a catchy title..."
                    maxLength={100}
                  />
                  <p className="text-xs text-muted-foreground text-right">
                    {editedPin.title.length}/100 characters
                  </p>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="flex items-center gap-2 text-muted-foreground">
                      <AlignLeft className="h-4 w-4" />
                      Pin Description
                    </Label>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => generateWithAI("description")}
                      disabled={generatingDesc}
                      className="text-primary"
                    >
                      {generatingDesc ? (
                        <Loader2 className="h-4 w-4 animate-spin mr-1" />
                      ) : (
                        <Wand2 className="h-4 w-4 mr-1" />
                      )}
                      AI Generate
                    </Button>
                  </div>
                  <Textarea
                    value={editedPin.description}
                    onChange={(e) => setEditedPin({ ...editedPin, description: e.target.value })}
                    placeholder="Write a compelling description with hashtags..."
                    rows={4}
                    maxLength={500}
                  />
                  <p className="text-xs text-muted-foreground text-right">
                    {editedPin.description.length}/500 characters
                  </p>
                </div>

                {/* Website URL */}
                <div className="space-y-2">
                  <Label className="flex items-center gap-2 text-muted-foreground">
                    <Link2 className="h-4 w-4" />
                    Pin Outbound Link URL
                  </Label>
                  <Input
                    value={editedPin.websiteUrl}
                    onChange={(e) => setEditedPin({ ...editedPin, websiteUrl: e.target.value })}
                    placeholder="https://yourblog.com/post"
                  />
                </div>

                {/* Website Display */}
                <div className="space-y-2">
                  <Label className="text-muted-foreground">Pin URL Text on Image</Label>
                  <Input
                    value={editedPin.websiteDisplay}
                    onChange={(e) => setEditedPin({ ...editedPin, websiteDisplay: e.target.value })}
                    placeholder="yourblog.com"
                  />
                  <p className="text-xs text-muted-foreground">
                    Some templates display this text on the pin image
                  </p>
                </div>

              </TabsContent>
            </Tabs>
          </div>

          {/* Live Preview */}
          <div className="lg:sticky lg:top-2">
            <Label className="mb-1.5 block text-sm font-medium text-muted-foreground">Preview</Label>
            <div 
              className="aspect-[2/3] rounded-lg overflow-hidden border shadow-md flex items-center justify-center max-w-[180px]"
              style={{ backgroundColor: editedPin.palette.bg }}
            >
              {editedPin.templateVariant ? (
                <PinPreviewCard
                  templateVariant={editedPin.templateVariant}
                  title={editedPin.title}
                  siteName={editedPin.brandName || editedPin.websiteDisplay || ""}
                  siteUrl={editedPin.websiteUrl || ""}
                  image={editedPin.imageUrl || ""}
                  cta={editedPin.ctaText || "Read More"}
                  items={editedPin.items}
                  styleOverrides={editedPin.styleOverrides}
                  onRendered={handlePreviewRendered}
                />
              ) : hasTemplateElements ? (
                <PinTemplateRenderer
                  elements={editedPin.templateElements}
                  canvasSize={editedPin.canvasSize}
                  scale={0.18}
                />
              ) : editedPin.imageUrl ? (
                <div className="relative w-full h-full">
                  <img
                    src={editedPin.imageUrl}
                    alt={editedPin.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-4">
                    <h3 
                      className="font-bold text-white text-lg line-clamp-3"
                      style={{ textShadow: "0 2px 4px rgba(0,0,0,0.3)" }}
                    >
                      {editedPin.title || "Your Title Here"}
                    </h3>
                    {editedPin.websiteDisplay && (
                      <p className="text-white/80 text-xs mt-1">
                        {editedPin.websiteDisplay}
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6">
                  <ImageIcon 
                    className="h-16 w-16 mb-4" 
                    style={{ color: editedPin.palette.text, opacity: 0.3 }} 
                  />
                  <h3 
                    className="font-bold text-center text-xl"
                    style={{ color: editedPin.palette.text }}
                  >
                    {editedPin.title || "Your Title Here"}
                  </h3>
                  {editedPin.websiteDisplay && (
                    <p 
                      className="text-sm mt-2"
                      style={{ color: editedPin.palette.accent }}
                    >
                      {editedPin.websiteDisplay}
                    </p>
                  )}
                </div>
              )}
            </div>
            <Badge className="mt-2 text-xs" style={{ backgroundColor: editedPin.palette.text }}>
              {templateDisplayName}
            </Badge>
          </div>
        </div>

        <DialogFooter className="pt-2 border-t flex-col sm:flex-row gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={regenerateAllWithAI}
            disabled={regeneratingAll}
            className={`gap-1.5 mr-auto ${isPro ? "text-primary border-primary/30 hover:bg-primary/10" : "text-muted-foreground opacity-70 border-muted"}`}
          >
            {regeneratingAll ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : isPro ? (
              <Sparkles className="h-3.5 w-3.5" />
            ) : (
              <Lock className="h-3.5 w-3.5 text-amber-500" />
            )}
            {regeneratingAll ? "Regenerating..." : "AI Regenerate All"}
            {!isPro && <Badge variant="outline" className="ml-1 text-[8px] h-3.5 px-1 border-amber-500/50 text-amber-600">Pro</Badge>}
          </Button>
          <div className="flex gap-2">
            {editedPin.templateVariant && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleDownload}
                disabled={downloading}
                className="gap-1.5"
              >
                {downloading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Download className="h-3.5 w-3.5" />
                )}
                {downloading ? "Exporting..." : "Download PNG"}
              </Button>
            )}
            <Button variant="outline" size="sm" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={handleSave} className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
              Save
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
