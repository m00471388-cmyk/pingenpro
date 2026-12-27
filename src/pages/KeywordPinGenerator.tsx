import { useState, useEffect, useCallback } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import PinPreviewCard from "@/components/pin/PinPreviewCard";
import { PIN_TEMPLATE_IDS } from "@/components/pin/templates";
import { exportPin } from "@/lib/exportPin";
import { THEME_PRESETS, PinData, FeedItem, COLOR_PALETTES } from "@/components/generate/types";
import { PinType } from "@/components/generate/steps/TypeStep";
import { PinEditModal } from "@/components/generate/PinEditModal";
import { PostNowModal } from "@/components/schedule/PostNowModal";
import { getCTAForPinType } from "@/components/generate/pinTypeTemplates";
import { resetVariantPool } from "@/components/generate/templateUtils";
import {
  ArrowLeft, Shuffle, CalendarDays, Sparkles, Loader2,
  Pencil, Pin, Send, LinkIcon, Settings2, Download,
} from "lucide-react";
import { addDays, format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { usePinterestAccount } from "@/hooks/usePinterestAccount";
import { SchedulePinModal } from "@/components/schedule/SchedulePinModal";
import { useUsageLimits } from "@/hooks/useUsageLimits";
import { UpgradeModal } from "@/components/UpgradeModal";

const generateId = () => Math.random().toString(36).substr(2, 9);

const PIN_TYPES: PinType[] = ["blog", "tips", "quote", "affiliate", "product"];

const PIN_TYPE_LABELS: Record<string, string> = {
  blog: "Blog", tips: "Tips", quote: "Quote", affiliate: "Affiliate", product: "Product",
};

const AVAILABLE_TEMPLATE_SET = new Set<number>(PIN_TEMPLATE_IDS);
const filterAvailable = (ids: number[]) => ids.filter((id) => AVAILABLE_TEMPLATE_SET.has(id));

// Expanded template ranges covering all templates
const PIN_TYPE_VARIANT_RANGES: Record<PinType, number[]> = {
  blog: filterAvailable([1, 2, 3, 4, 5, 36, 37, 38, 39, 40, 86, 87, 88, 89, 90]),
  tips: filterAvailable([6, 7, 8, 9, 10, 51, 52, 53, 54, 55, 61, 62, 63, 64, 65]),
  quote: filterAvailable([16, 17, 18, 19, 20, 81, 82, 83, 84, 85]),
  affiliate: filterAvailable([21, 22, 23, 24, 25, 66, 67, 68, 69, 70]),
  product: filterAvailable([26, 27, 28, 29, 30, 46, 47, 48, 49, 50, 91, 92, 93, 94, 95]),
  custom: [],
};

const detectPinTypeFromKeyword = (keyword: string): PinType => {
  const kw = keyword.toLowerCase();
  if (/quote|motivation|inspiration|affirmation|mantra|saying/i.test(kw)) return "quote";
  if (/tips|how to|guide|tutorial|step|hack|trick|advice|learn/i.test(kw)) return "tips";
  if (/review|best|top|compare|comparison|vs\b|versus|ranking/i.test(kw)) return "affiliate";
  if (/buy|shop|deal|price|discount|sale|product|store|order/i.test(kw)) return "product";
  return "blog";
};

const usedVariants = new Set<number>();
const getVariantForPinType = (pinType: PinType): number => {
  const pool = PIN_TYPE_VARIANT_RANGES[pinType];
  const candidates = pool.filter(v => !usedVariants.has(v));
  if (candidates.length === 0) {
    // Fallback: pull from full available pool
    const allCandidates: number[] = [];
    for (const i of PIN_TEMPLATE_IDS) {
      if (!usedVariants.has(i)) allCandidates.push(i);
    }
    if (allCandidates.length === 0) {
      usedVariants.clear();
      return getVariantForPinType(pinType);
    }
    const v = allCandidates[Math.floor(Math.random() * allCandidates.length)];
    usedVariants.add(v);
    return v;
  }
  const v = candidates[Math.floor(Math.random() * candidates.length)];
  usedVariants.add(v);
  return v;
};


export default function KeywordPinGenerator() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const keyword = searchParams.get("keyword") || "";
  const niche = searchParams.get("niche") || "";
  const { boards, isConnected } = usePinterestAccount();
  const { checkAndShowUpgradeModal, upgradeModal, closeUpgradeModal, deductCredits } = useUsageLimits();

  const [pins, setPins] = useState<PinData[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [stockImages, setStockImages] = useState<string[]>([]);
  const [schedulingAll, setSchedulingAll] = useState(false);
  const [schedulePin, setSchedulePin] = useState<PinData | null>(null);
  const [editingPin, setEditingPin] = useState<PinData | null>(null);
  const [postingPin, setPostingPin] = useState<PinData | null>(null);
  const [destinationUrl, setDestinationUrl] = useState("");
  const [showSettings, setShowSettings] = useState(false);

  const detectedType = detectPinTypeFromKeyword(keyword);

  const fetchStockImages = useCallback(async (kw: string) => {
    try {
      const { data, error } = await supabase.functions.invoke("fetch-stock-images", { body: { query: kw } });
      if (error) throw error;
      const images = (data?.images || []).map((img: any) => img.full_url || img.thumbnail_url).filter(Boolean);
      setStockImages(images);
      return images;
    } catch { return []; }
  }, []);

  const fetchAITitles = useCallback(async (kw: string, nicheVal: string) => {
    try {
      const { data, error } = await supabase.functions.invoke("keyword-research", {
        body: { keyword: kw, niche: nicheVal, action: "generate_pins" },
      });
      if (error) throw error;
      return data?.pins || [];
    } catch { return []; }
  }, []);

  const generatePins = useCallback((images: string[], aiPins?: any[]) => {
    usedVariants.clear();
    resetVariantPool();
    const theme = THEME_PRESETS[Math.floor(Math.random() * THEME_PRESETS.length)];
    const generated: PinData[] = [];
    const primaryType = detectedType;
    const relatedTypes: PinType[] = PIN_TYPES.filter(t => t !== primaryType);

    let websiteDisplay = "";
    if (destinationUrl) {
      try { websiteDisplay = new URL(destinationUrl).hostname.replace("www.", ""); } catch { websiteDisplay = ""; }
    }

    for (let i = 0; i < 7; i++) {
      const pinType = i < 5 ? primaryType : relatedTypes[i - 5];
      const ctaText = getCTAForPinType(pinType);
      const aiPin = aiPins && aiPins[i];
      const title = aiPin?.title || `${keyword} - Day ${i + 1} Pin`;
      const description = aiPin?.description || `Pin idea for "${keyword}"`;
      const image = images[i % Math.max(images.length, 1)] || "";

      const templateVariant = getVariantForPinType(pinType);

      generated.push({
        id: `kw-pin-${i}-${generateId()}`,
        title,
        description,
        imageUrl: image,
        websiteUrl: destinationUrl || "",
        websiteDisplay,
        templateId: "px-template",
        templateElements: [],
        canvasSize: { width: 1000, height: 1500, label: "Pinterest Pin" },
        palette: { name: theme.name, bg: theme.customBgColor, text: theme.titleColor, accent: theme.accentColor },
        theme,
        templateVariant,
        ctaText,
      });
    }
    setPins(generated);
  }, [keyword, detectedType, destinationUrl]);

  useEffect(() => {
    if (keyword) {
      setIsGenerating(true);
      Promise.all([fetchStockImages(keyword), fetchAITitles(keyword, niche)])
        .then(async ([images, aiPins]) => {
          const canProceed = await checkAndShowUpgradeModal("credits", "Pin Generation");
          if (!canProceed) { setIsGenerating(false); return; }
          const deducted = await deductCredits(7);
          if (!deducted) {
            toast({ title: "Not enough credits", description: "You need 7 credits to generate keyword pins.", variant: "destructive" });
            setIsGenerating(false);
            return;
          }
          generatePins(images, aiPins);
          setIsGenerating(false);
        });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keyword, niche]);

  useEffect(() => {
    if (pins.length > 0 && destinationUrl) {
      let hostname = "";
      try { hostname = new URL(destinationUrl).hostname.replace("www.", ""); } catch {}
      setPins(prev => prev.map(pin => ({ ...pin, websiteUrl: destinationUrl, websiteDisplay: hostname, brandName: hostname || pin.brandName })));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [destinationUrl]);

  const handleShuffle = async () => {
    const canProceed = await checkAndShowUpgradeModal("credits", "Pin Generation");
    if (!canProceed) return;
    const deducted = await deductCredits(7);
    if (!deducted) {
      toast({ title: "Not enough credits", description: "You need 7 credits to shuffle pins.", variant: "destructive" });
      return;
    }
    setIsGenerating(true);
    Promise.all([fetchStockImages(keyword), fetchAITitles(keyword, niche)])
      .then(([images, aiPins]) => {
        generatePins(images, aiPins);
        setIsGenerating(false);
        toast({ title: "Templates Shuffled!", description: "New AI-generated titles and designs applied." });
      });
  };

  const handleEditSave = (updatedPin: PinData) => {
    setPins(prev => prev.map(p => p.id === updatedPin.id ? updatedPin : p));
  };

  const handleDownloadPin = async (pin: PinData) => {
    if (!pin.templateVariant) {
      toast({ title: "No template", description: "Cannot export this pin.", variant: "destructive" });
      return;
    }
    toast({ title: "Preparing download...", description: "Rendering high-res export..." });
    try {
      const blob = await exportPin({
        templateVariant: pin.templateVariant,
        title: pin.title,
        siteName: pin.brandName || pin.websiteDisplay || "",
        siteUrl: pin.websiteUrl || "",
        image: pin.imageUrl || "",
        cta: pin.ctaText || "Read More",
        items: pin.items,
        scale: 2,
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `pin-${pin.id || Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast({ title: "Downloaded!", description: "High-res PNG saved." });
    } catch (err) {
      console.error("Download failed:", err);
      toast({ title: "Download Failed", description: "Could not render the pin image.", variant: "destructive" });
    }
  };

  const handleScheduleAll = async () => {
    if (!isConnected || boards.length === 0) {
      toast({ title: "Connect Pinterest", description: "Connect your Pinterest account and select a board first.", variant: "destructive" });
      return;
    }
    setSchedulingAll(true);
    try {
      const board = boards[0];
      const now = new Date();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");
      const { error } = await supabase.from("scheduled_pins").insert(
        pins.map((pin, i) => ({
          user_id: user.id, board_id: board.board_id, board_name: board.name,
          scheduled_for: addDays(now, i + 1).toISOString(),
          pin_data: JSON.parse(JSON.stringify({
            title: pin.title, description: pin.description, link: pin.websiteUrl,
            image_url: pin.imageUrl, templateVariant: pin.templateVariant,
            templateElements: pin.templateElements, canvasSize: pin.canvasSize,
          })),
          status: "pending",
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        }))
      );
      if (error) throw error;
      toast({ title: "7 Pins Scheduled!", description: `Pins scheduled for the next 7 days on board "${board.name}".` });
      navigate("/scheduled");
    } catch (err: any) {
      toast({ title: "Scheduling Failed", description: err.message, variant: "destructive" });
    } finally {
      setSchedulingAll(false);
    }
  };

  const availableTemplates = pins.map(p => ({ id: p.templateId, name: p.templateId?.replace("premium-", "").replace(/-/g, " ") || "Template" }));

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 pt-28">
        {/* Gradient Header */}
        <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-background border-b">
          <div className="container max-w-6xl mx-auto px-4 py-6 md:py-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Button variant="outline" size="icon" onClick={() => navigate(-1)} className="rounded-full h-9 w-9">
                  <ArrowLeft className="h-4 w-4" />
                </Button>
                <div>
                  <h1 className="text-xl md:text-2xl font-bold flex items-center gap-2">
                    <Sparkles className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                    7-Day Pin Plan
                  </h1>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <Badge variant="secondary" className="text-xs">{keyword}</Badge>
                    <Badge variant="outline" className="text-xs capitalize">{PIN_TYPE_LABELS[detectedType]} pins</Badge>
                    {niche && <Badge variant="outline" className="text-xs">{niche}</Badge>}
                  </div>
                </div>
              </div>
              <div className="flex gap-2 flex-wrap">
                <Button variant="outline" size="sm" onClick={() => setShowSettings(!showSettings)} className="gap-1.5">
                  <Settings2 className="h-4 w-4" /> Settings
                </Button>
                <Button variant="outline" size="sm" onClick={handleShuffle} disabled={isGenerating} className="gap-1.5">
                  <Shuffle className="h-4 w-4" /> Shuffle
                </Button>
                <Button size="sm" onClick={handleScheduleAll} disabled={schedulingAll || !isConnected || isGenerating}
                  className="gap-1.5 bg-gradient-to-r from-primary to-primary/80 shadow-lg shadow-primary/20">
                  {schedulingAll ? <Loader2 className="h-4 w-4 animate-spin" /> : <CalendarDays className="h-4 w-4" />}
                  Schedule 7 Days
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Settings Bar */}
        {showSettings && (
          <div className="border-b bg-muted/30">
            <div className="container max-w-6xl mx-auto px-4 py-4">
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-end">
                <div className="flex-1 w-full sm:max-w-md">
                  <Label htmlFor="dest-url" className="text-xs font-medium text-muted-foreground mb-1.5 flex items-center gap-1.5">
                    <LinkIcon className="h-3 w-3" /> Default Destination URL
                  </Label>
                  <Input id="dest-url" placeholder="https://yourblog.com/post-slug" value={destinationUrl}
                    onChange={(e) => setDestinationUrl(e.target.value)} className="h-9 text-sm" />
                </div>
                <p className="text-xs text-muted-foreground">Applied to all pins. Override per-pin via Edit.</p>
              </div>
            </div>
          </div>
        )}

        <div className="container max-w-6xl mx-auto px-4 py-6 md:py-8">
          {isGenerating && (
            <div className="text-center py-20">
              <Loader2 className="h-10 w-10 animate-spin text-primary mx-auto mb-4" />
              <p className="text-muted-foreground">Generating AI titles & stock images...</p>
            </div>
          )}

          {!isGenerating && pins.length > 0 && (
            <div className="masonry">
              {pins.map((pin, index) => {
                const pinType = index < 5 ? detectedType : PIN_TYPES.filter(t => t !== detectedType)[index - 5];
                const variant = pin.templateVariant || 1;

                return (
                  <div key={pin.id} className="relative group">
                    <div className="absolute top-2 left-2 z-10 flex gap-1">
                      <Badge className="text-[10px] bg-background/90 text-foreground border shadow-sm backdrop-blur-sm">
                        Day {index + 1} • {format(addDays(new Date(), index + 1), "MMM d")}
                      </Badge>
                    </div>
                    <div className="absolute top-2 right-2 z-10">
                      <Badge variant="secondary" className="text-[10px] shadow-sm backdrop-blur-sm">
                        {PIN_TYPE_LABELS[pinType] || pinType}
                      </Badge>
                    </div>

                    {/* New px-only PinPreviewCard */}
                    <PinPreviewCard
                      templateVariant={variant}
                      title={pin.title}
                      siteName={pin.brandName || pin.websiteDisplay || ""}
                      siteUrl={pin.websiteUrl || ""}
                      image={pin.imageUrl || ""}
                      cta={pin.ctaText || getCTAForPinType(pinType)}
                      className="rounded-xl"
                    />

                    {/* Hover overlay */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent p-3 pt-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 rounded-b-xl">
                      <p className="text-white text-xs font-medium line-clamp-2 mb-2">{pin.title}</p>
                      <div className="flex gap-1 flex-wrap">
                        <Button variant="secondary" size="sm" className="h-7 text-[10px] flex-1 gap-1" onClick={() => setEditingPin(pin)}>
                          <Pencil className="h-3 w-3" /> Edit
                        </Button>
                        <Button variant="secondary" size="sm" className="h-7 text-[10px] flex-1 gap-1" onClick={() => handleDownloadPin(pin)}>
                          <Download className="h-3 w-3" /> Save
                        </Button>
                        <Button variant="secondary" size="sm" className="h-7 text-[10px] flex-1 gap-1" onClick={() => setPostingPin(pin)}>
                          <Pin className="h-3 w-3" /> Post
                        </Button>
                        <Button variant="secondary" size="sm" className="h-7 text-[10px] flex-1 gap-1" onClick={() => setSchedulePin(pin)}>
                          <CalendarDays className="h-3 w-3" /> Sched
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {!isGenerating && pins.length === 0 && (
            <div className="text-center py-20">
              <Sparkles className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No keyword selected</h3>
              <p className="text-sm text-muted-foreground mb-4">Go to Keyword Research to select a keyword and generate pins.</p>
              <Button variant="outline" onClick={() => navigate("/keyword-research")}>Go to Keywords</Button>
            </div>
          )}
        </div>
      </main>

      {schedulePin && <SchedulePinModal pin={schedulePin} isOpen={!!schedulePin} onClose={() => setSchedulePin(null)} />}
      {editingPin && (
        <PinEditModal pin={editingPin} open={!!editingPin} onOpenChange={(open) => !open && setEditingPin(null)}
          onSave={handleEditSave} templates={availableTemplates} palettes={COLOR_PALETTES} />
      )}
      {postingPin && <PostNowModal pin={postingPin} isOpen={!!postingPin} onClose={() => setPostingPin(null)} />}
      <UpgradeModal
        isOpen={upgradeModal.isOpen}
        onClose={closeUpgradeModal}
        feature={upgradeModal.feature}
        featureName={upgradeModal.featureName}
        currentUsage={upgradeModal.currentUsage}
        limit={upgradeModal.limit}
      />
    </div>
  );
}
