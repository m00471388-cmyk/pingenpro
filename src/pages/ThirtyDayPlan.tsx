import { useState, useEffect, useCallback, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import PinPreviewCard from "@/components/pin/PinPreviewCard";
import { PIN_TEMPLATE_IDS } from "@/components/pin/templates";
import { exportPin } from "@/lib/exportPin";
import { THEME_PRESETS, PinData } from "@/components/generate/types";
import { getCTAForPinType } from "@/components/generate/pinTypeTemplates";
import { resetVariantPool } from "@/components/generate/templateUtils";
import { SchedulePinModal } from "@/components/schedule/SchedulePinModal";
import { PostNowModal } from "@/components/schedule/PostNowModal";
import { PinEditModal } from "@/components/generate/PinEditModal";
import { useSubscription } from "@/hooks/useSubscription";
import { usePinterestAccount } from "@/hooks/usePinterestAccount";
import { useScheduledPins } from "@/hooks/useScheduledPins";
import { useUsageLimits } from "@/hooks/useUsageLimits";
import { UpgradeModal } from "@/components/UpgradeModal";
import { autoCorrectBulkSchedule } from "@/lib/schedulerLimits";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { SEOHead } from "@/components/seo/SEOHead";
import { cn } from "@/lib/utils";
import { format, addDays } from "date-fns";
import {
  ArrowLeft, Sparkles, Loader2, Download, CalendarDays,
  Lock, TrendingUp, BarChart3, Target, Zap, ChevronRight,
  Eye, Edit3, Share2, RefreshCw, ChevronDown, AlertCircle, ExternalLink,
  CalendarIcon, Clock, Plus, Save, Shuffle, Trash2,
  FileDown, Pin, Pencil, Check,
} from "lucide-react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// ── Types ──
interface DayPlan {
  day: number;
  title: string;
  description: string;
  content_type: string;
  cta: string;
  hashtags: string[];
  engagement_score: number;
  week: number;
  phase: string;
  items?: string[];
}

interface Cluster {
  name: string;
  type: string;
  sub_keywords: string[];
}

interface PlanMetrics {
  estimated_monthly_reach: number;
  engagement_score: number;
  content_diversity_score: number;
  consistency_score: number;
}

interface PlanData {
  clusters: Cluster[];
  daily_plan: DayPlan[];
  metrics: PlanMetrics;
}

// ── Smart template mapping ──
const CONTENT_TYPE_TEMPLATES: Record<string, number[]> = {
  listicle: [7, 8, 9, 10, 36, 38, 40, 101, 102, 103],
  infographic: [281, 282, 283, 284, 285, 286, 287, 288, 289, 290, 291, 292, 293, 294, 295, 296, 297, 298, 299, 300],
  quote: [241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255, 256, 257, 258, 259, 260],
  comparison: [321, 322, 323, 324, 325, 326, 327, 328, 329, 330, 331, 332, 333, 334, 335, 336, 337, 338, 339, 340],
  tutorial: [261, 262, 264, 268, 272, 274, 277, 279],
  "how-to": [261, 263, 265, 267, 269, 273, 274, 278],
  product: [221, 222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 238, 239, 240],
  checklist: [301, 302, 303, 304, 305, 306, 307, 308, 309, 310, 311, 312, 313, 314, 315, 316, 317, 318, 319, 320],
  tips: [261, 262, 264, 266, 267, 270, 271, 273, 275, 276, 278, 279, 280],
  story: [341, 342, 343, 344, 345, 346, 347, 348, 349, 350, 351, 352, 353, 354, 355, 356, 357, 358, 359, 360],
  affiliate: [201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220],
  seasonal: [341, 342, 343, 344, 345, 346, 347, 348, 349, 350, 351, 352, 353, 354, 355, 356, 357, 358, 359, 360],
  faq: [281, 282, 283, 284, 285, 286, 287, 288, 289, 290, 291, 292, 293, 294, 295, 296, 297, 298, 299, 300],
};

const AVAILABLE_SET = new Set(PIN_TEMPLATE_IDS);
const getTemplateForType = (type: string, usedSet: Set<number>, exclude?: number): number => {
  const pool = (CONTENT_TYPE_TEMPLATES[type] || PIN_TEMPLATE_IDS).filter(
    (id) => AVAILABLE_SET.has(id) && !usedSet.has(id) && id !== exclude
  );
  if (pool.length === 0) {
    const fallback = PIN_TEMPLATE_IDS.filter((id) => !usedSet.has(id) && id !== exclude);
    if (fallback.length === 0) {
      usedSet.clear();
      return getTemplateForType(type, usedSet, exclude);
    }
    const picked = fallback[Math.floor(Math.random() * fallback.length)];
    usedSet.add(picked);
    return picked;
  }
  const picked = pool[Math.floor(Math.random() * pool.length)];
  usedSet.add(picked);
  return picked;
};

// ── CountUp ──
const CountUp = ({ target, suffix = "", active }: { target: number; suffix?: string; active: boolean }) => {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) { setValue(0); return; }
    const dur = 1200;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      setValue(Math.round(p * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [active, target]);
  return <span>{value.toLocaleString()}{suffix}</span>;
};

const WEEK_LABELS = [
  { label: "Week 1", phase: "Awareness", icon: TrendingUp },
  { label: "Week 2", phase: "Engagement", icon: Zap },
  { label: "Week 3", phase: "Authority", icon: Target },
  { label: "Week 4", phase: "Conversion", icon: BarChart3 },
];

const TYPE_COLORS: Record<string, string> = {
  listicle: "bg-violet-500/10 text-violet-700 border-violet-500/20",
  infographic: "bg-sky-500/10 text-sky-700 border-sky-500/20",
  quote: "bg-rose-500/10 text-rose-700 border-rose-500/20",
  comparison: "bg-amber-500/10 text-amber-700 border-amber-500/20",
  tutorial: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20",
  "how-to": "bg-emerald-500/10 text-emerald-700 border-emerald-500/20",
  product: "bg-orange-500/10 text-orange-700 border-orange-500/20",
  checklist: "bg-teal-500/10 text-teal-700 border-teal-500/20",
  tips: "bg-indigo-500/10 text-indigo-700 border-indigo-500/20",
  story: "bg-pink-500/10 text-pink-700 border-pink-500/20",
};

export default function ThirtyDayPlan() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isPro } = useSubscription();
  const { boards, isConnected, account, refetchBoards, createBoard, isCreatingBoard } = usePinterestAccount();
  const { schedulePin: schedulePinMutation, isScheduling: isBulkScheduling } = useScheduledPins();
  const { checkAndShowUpgradeModal, upgradeModal, closeUpgradeModal, deductCredits } = useUsageLimits();

  const keyword = searchParams.get("keyword") || "";
  const volume = searchParams.get("volume") || "";
  const competition = searchParams.get("competition") || "";
  const niche = searchParams.get("niche") || "";

  const [plan, setPlan] = useState<PlanData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeWeek, setActiveWeek] = useState("1");
  const [editingDay, setEditingDay] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");

  // Pin generation state
  const [generatedPins, setGeneratedPins] = useState<PinData[]>([]);
  const [generatingWeek, setGeneratingWeek] = useState<number | null>(null);
  const [generatingAll, setGeneratingAll] = useState(false);
  const [generateAllProgress, setGenerateAllProgress] = useState(0);
  const [editingPin, setEditingPin] = useState<PinData | null>(null);
  const [schedulePin, setSchedulePin] = useState<PinData | null>(null);
  const [postingPin, setPostingPin] = useState<PinData | null>(null);
  const [destinationUrl, setDestinationUrl] = useState("");
  const [savingDrafts, setSavingDrafts] = useState(false);

  // Bulk schedule state
  const [bulkStartDate, setBulkStartDate] = useState<Date | undefined>(addDays(new Date(), 1));
  const [bulkTime, setBulkTime] = useState("09:00");
  const [bulkBoard, setBulkBoard] = useState("");
  const [bulkScheduling, setBulkScheduling] = useState(false);
  const [bulkProgress, setBulkProgress] = useState(0);
  const [bulkTotal, setBulkTotal] = useState(0);
  const [showBulkPanel, setShowBulkPanel] = useState(false);

  const resultsRef = useRef<HTMLDivElement>(null);

  // ── Fetch plan ──
  const fetchPlan = useCallback(async () => {
    if (!keyword) return;
    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("generate-30day-plan", {
        body: { keyword, volume, competition, niche },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      setPlan(data);
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 300);
    } catch (err: any) {
      toast({ title: "Plan Generation Failed", description: err.message || "Could not generate plan.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  }, [keyword, volume, competition, niche, toast]);

  useEffect(() => { fetchPlan(); }, [fetchPlan]);

  // ── Generate pins for a week ──
  const generatePinsForWeek = async (weekNum: number, skipCreditCheck = false): Promise<PinData[]> => {
    if (!plan) return [];

    // Credit check: 7 pins per week
    if (!skipCreditCheck) {
      const weekDayCount = plan.daily_plan.filter((d) => d.week === weekNum).length;
      const canProceed = await checkAndShowUpgradeModal("credits", "Pin Generation");
      if (!canProceed) return [];
      const deducted = await deductCredits(weekDayCount);
      if (!deducted) {
        toast({ title: "Not enough credits", description: `You need ${weekDayCount} credits to generate Week ${weekNum}.`, variant: "destructive" });
        return [];
      }
    }

    setGeneratingWeek(weekNum);
    try {
      const weekDays = plan.daily_plan.filter((d) => d.week === weekNum);
      const { data: imgData } = await supabase.functions.invoke("fetch-stock-images", { body: { query: keyword } });
      const images = (imgData?.images || []).map((img: any) => img.full_url || img.thumbnail_url).filter(Boolean);

      const usedTemplates = new Set<number>();
      resetVariantPool();
      const theme = THEME_PRESETS[Math.floor(Math.random() * THEME_PRESETS.length)];

      let hostname = "";
      if (destinationUrl) {
        try {
          const urlStr = destinationUrl.startsWith("http") ? destinationUrl : `https://${destinationUrl}`;
          hostname = new URL(urlStr).hostname.replace("www.", "");
        } catch {
          hostname = destinationUrl.split("/")[0] || destinationUrl;
        }
      }

      const pins: PinData[] = weekDays.map((day, i) => {
        const templateVariant = getTemplateForType(day.content_type, usedTemplates);
        return {
          id: `plan-${day.day}-${Math.random().toString(36).substr(2, 6)}`,
          title: day.title,
          description: day.description,
          imageUrl: images[i % Math.max(images.length, 1)] || "",
          websiteUrl: destinationUrl || "",
          websiteDisplay: hostname,
          brandName: hostname,
          templateId: "px-template",
          templateElements: [],
          canvasSize: { width: 1000, height: 1500, label: "Pinterest Pin" },
          palette: { name: theme.name, bg: theme.customBgColor, text: theme.titleColor, accent: theme.accentColor },
          theme,
          templateVariant,
          ctaText: day.cta,
          items: day.items,
          contentType: day.content_type,
        };
      });

      setGeneratedPins((prev) => {
        // Remove existing pins for this week, keep others
        const otherPins = prev.filter((p) => {
          const dayNum = parseInt(p.id.split("-")[1]);
          return dayNum < (weekNum - 1) * 7 + 1 || dayNum > weekNum * 7;
        });
        return [...otherPins, ...pins];
      });
      if (!generatingAll) {
        toast({ title: `Week ${weekNum} Pins Generated!`, description: `${pins.length} pins ready.` });
      }
      return pins;
    } catch (err: any) {
      toast({ title: "Generation Failed", description: err.message, variant: "destructive" });
      return [];
    } finally {
      setGeneratingWeek(null);
    }
  };

  // ── Generate ALL weeks ──
  const generateAllPins = async () => {
    if (!plan) return;
    const maxWeek = isPro ? 4 : 1;
    const totalPins = maxWeek * 7;

    // Credit check for all pins at once
    const canProceed = await checkAndShowUpgradeModal("credits", "Pin Generation");
    if (!canProceed) return;
    const deducted = await deductCredits(totalPins);
    if (!deducted) {
      toast({ title: "Not enough credits", description: `You need ${totalPins} credits to generate all ${maxWeek} weeks.`, variant: "destructive" });
      return;
    }

    setGeneratingAll(true);
    setGenerateAllProgress(0);

    for (let w = 1; w <= maxWeek; w++) {
      setGenerateAllProgress(w);
      await generatePinsForWeek(w, true); // skip individual credit checks
    }

    setGeneratingAll(false);
    setGenerateAllProgress(0);
    toast({ title: `All ${totalPins} Pins Generated! 🎉`, description: `${maxWeek} weeks of content ready to go.` });
  };

  // ── Shuffle logic ──
  const shuffleSinglePin = (pinId: string) => {
    setGeneratedPins((prev) => {
      // Collect templates used by ALL other pins to guarantee uniqueness
      const usedSet = new Set<number>(
        prev.filter((p) => p.id !== pinId).map((p) => p.templateVariant).filter(Boolean) as number[]
      );
      return prev.map((pin) => {
        if (pin.id !== pinId) return pin;
        const contentType = (pin as any).contentType || "listicle";
        const newTemplate = getTemplateForType(contentType, usedSet, pin.templateVariant);
        const newTheme = THEME_PRESETS[Math.floor(Math.random() * THEME_PRESETS.length)];
        return {
          ...pin,
          templateVariant: newTemplate,
          theme: newTheme,
          palette: { name: newTheme.name, bg: newTheme.customBgColor, text: newTheme.titleColor, accent: newTheme.accentColor },
        };
      });
    });
  };

  const shuffleWeekPins = (weekNum: number) => {
    setGeneratedPins((prev) => {
      // Pre-seed usedSet with templates from OTHER weeks to avoid cross-week duplicates
      const usedSet = new Set<number>();
      prev.forEach((pin) => {
        const dayNum = parseInt(pin.id.split("-")[1]);
        const isThisWeek = dayNum >= (weekNum - 1) * 7 + 1 && dayNum <= weekNum * 7;
        if (!isThisWeek && pin.templateVariant) usedSet.add(pin.templateVariant);
      });
      return prev.map((pin) => {
        const dayNum = parseInt(pin.id.split("-")[1]);
        if (dayNum < (weekNum - 1) * 7 + 1 || dayNum > weekNum * 7) return pin;
        const contentType = (pin as any).contentType || "listicle";
        const newTemplate = getTemplateForType(contentType, usedSet, pin.templateVariant);
        const newTheme = THEME_PRESETS[Math.floor(Math.random() * THEME_PRESETS.length)];
        return {
          ...pin,
          templateVariant: newTemplate,
          theme: newTheme,
          palette: { name: newTheme.name, bg: newTheme.customBgColor, text: newTheme.titleColor, accent: newTheme.accentColor },
        };
      });
    });
    toast({ title: `Week ${weekNum} Shuffled!`, description: "All unique templates assigned." });
  };

  const shuffleAllPins = () => {
    setGeneratedPins((prev) => {
      const usedSet = new Set<number>();
      return prev.map((pin) => {
        const contentType = (pin as any).contentType || "listicle";
        const newTemplate = getTemplateForType(contentType, usedSet, pin.templateVariant);
        const newTheme = THEME_PRESETS[Math.floor(Math.random() * THEME_PRESETS.length)];
        return {
          ...pin,
          templateVariant: newTemplate,
          theme: newTheme,
          palette: { name: newTheme.name, bg: newTheme.customBgColor, text: newTheme.titleColor, accent: newTheme.accentColor },
        };
      });
    });
    toast({ title: "All Pins Shuffled! 🔀", description: "Every pin gets a unique template." });
  };

  // ── Save as Draft ──
  const saveAllAsDraft = async () => {
    if (generatedPins.length === 0) return;
    setSavingDrafts(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { toast({ title: "Please sign in to save drafts", variant: "destructive" }); return; }

      const rows = generatedPins.map((pin) => ({
        user_id: user.id,
        template_id: String(pin.templateVariant || ""),
        pin_data: { ...pin, status: "draft" } as any,
      }));

      const { error } = await supabase.from("generated_pins").insert(rows);
      if (error) throw error;
      toast({ title: `${generatedPins.length} Pins Saved as Drafts! 💾`, description: "View them in the Drafts page." });
    } catch (err: any) {
      toast({ title: "Save Failed", description: err.message, variant: "destructive" });
    } finally {
      setSavingDrafts(false);
    }
  };

  const saveSingleDraft = async (pin: PinData) => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { toast({ title: "Please sign in", variant: "destructive" }); return; }
      const { error } = await supabase.from("generated_pins").insert({
        user_id: user.id,
        template_id: String(pin.templateVariant || ""),
        pin_data: { ...pin, status: "draft" } as any,
      });
      if (error) throw error;
      toast({ title: "Pin Saved as Draft! 💾" });
    } catch (err: any) {
      toast({ title: "Save Failed", description: err.message, variant: "destructive" });
    }
  };

  // ── Export CSV ──
  const exportCSV = () => {
    if (!plan) return;
    const header = "Day,Week,Phase,Title,Type,CTA,Hashtags,Score\n";
    const rows = plan.daily_plan
      .map((d) => `${d.day},"Week ${d.week}","${d.phase}","${d.title}","${d.content_type}","${d.cta}","${d.hashtags.join(", ")}",${d.engagement_score}`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `30-day-plan-${keyword.replace(/\s+/g, "-")}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  // ── Inline edit ──
  const saveEditTitle = (dayNum: number) => {
    if (!plan || !editTitle.trim()) return;
    setPlan({
      ...plan,
      daily_plan: plan.daily_plan.map((d) => d.day === dayNum ? { ...d, title: editTitle } : d),
    });
    setEditingDay(null);
  };

  const handleDownloadPin = async (pin: PinData) => {
    if (!pin.templateVariant) return;
    toast({ title: "Preparing download..." });
    try {
      const blob = await exportPin({
        templateVariant: pin.templateVariant, title: pin.title,
        siteName: pin.brandName || pin.websiteDisplay || "", siteUrl: pin.websiteUrl || "",
        image: pin.imageUrl || "", cta: pin.ctaText || "Read More", scale: 1,
        items: pin.items,
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a"); a.href = url; a.download = `pin-day-${pin.id}.png`;
      document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
    } catch { toast({ title: "Download Failed", variant: "destructive" }); }
  };

  const handleDownloadAll = async () => {
    toast({ title: `Downloading ${generatedPins.length} pins...` });
    for (const pin of generatedPins) {
      await handleDownloadPin(pin);
      await new Promise(r => setTimeout(r, 300));
    }
    toast({ title: "All Downloads Complete! 📥" });
  };

  // ── Bulk Schedule ──
  const handleBulkSchedule = async (pinsToSchedule: PinData[]) => {
    if (!bulkBoard || !bulkStartDate || !account || pinsToSchedule.length === 0) return;

    setBulkScheduling(true);
    setBulkProgress(0);
    setBulkTotal(pinsToSchedule.length);

    const [hours, minutes] = bulkTime.split(":").map(Number);
    const startDate = new Date(bulkStartDate);
    startDate.setHours(hours, minutes, 0, 0);

    const dates = autoCorrectBulkSchedule(startDate, pinsToSchedule.length, 1440);

    const board = boards.find(b => b.board_id === bulkBoard);

    for (let i = 0; i < pinsToSchedule.length; i++) {
      const pin = pinsToSchedule[i];
      try {
        schedulePinMutation({
          pinterestAccountId: account.id,
          boardId: bulkBoard,
          boardName: board?.name || "Unknown Board",
          pinData: {
            title: pin.title,
            description: pin.description || "",
            imageUrl: pin.imageUrl,
            websiteUrl: pin.websiteUrl,
            websiteDisplay: pin.websiteDisplay,
            templateId: pin.templateId,
            palette: pin.palette,
            templateVariant: pin.templateVariant,
            brandName: pin.brandName,
            items: pin.items,
          },
          scheduledFor: dates[i],
        });
        setBulkProgress(i + 1);
        await new Promise(r => setTimeout(r, 200));
      } catch (err) {
        console.error(`Failed to schedule pin ${i + 1}:`, err);
      }
    }

    setBulkScheduling(false);
    setShowBulkPanel(false);
    toast({
      title: `${pinsToSchedule.length} Pins Scheduled!`,
      description: `Pins scheduled across ${pinsToSchedule.length} days starting ${format(dates[0], "MMM d")}. View them in the Schedule page.`,
    });
  };

  const handleEditSave = (updatedPin: PinData) => {
    setGeneratedPins((prev) => prev.map((p) => p.id === updatedPin.id ? updatedPin : p));
  };

  const handleDeletePin = (pinId: string) => {
    setGeneratedPins((prev) => prev.filter((p) => p.id !== pinId));
  };

  const weekDays = (w: number) => plan?.daily_plan.filter((d) => d.week === w) || [];
  const getWeekPins = (weekNum: number) => generatedPins.filter((p) => {
    const dayNum = parseInt(p.id.split("-")[1]);
    return dayNum >= (weekNum - 1) * 7 + 1 && dayNum <= weekNum * 7;
  });
  const currentWeekPins = getWeekPins(parseInt(activeWeek));
  const hasAnyPins = generatedPins.length > 0;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEOHead title="30-Day Pinterest Growth Planner" description="AI-powered 30-day Pinterest content strategy engine." />
      <Navbar />
      <main className="flex-1 pt-36">
        {/* ═══ HERO ═══ */}
        <section className="landing-hero min-h-[35vh] flex items-center justify-center relative pt-24 pb-16 px-4">
          <div className="floating-blob w-72 h-72 bg-primary/8 top-10 -left-20" />
          <div className="floating-blob w-56 h-56 bg-accent/6 bottom-10 -right-16" style={{ animationDelay: "-4s" }} />
          <div className="container max-w-3xl mx-auto text-center relative z-10">
            <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="mb-4 gap-1.5 text-muted-foreground">
              <ArrowLeft className="h-4 w-4" /> Back
            </Button>
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center mx-auto mb-5 shadow-lg border border-primary/10">
              <CalendarDays className="h-7 w-7 text-primary" />
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-3 leading-[1.1]">
              30-Day <span className="gradient-text">Growth Planner</span>
            </h1>
            <p className="text-muted-foreground mb-5 max-w-md mx-auto text-sm">
              AI-powered content strategy engine for Pinterest domination.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {keyword && <Badge className="text-xs bg-primary/10 text-primary border-primary/20">{keyword}</Badge>}
              {volume && <Badge variant="outline" className="text-xs">Vol: {parseInt(volume).toLocaleString()}</Badge>}
              {competition && <Badge variant="outline" className="text-xs capitalize">Comp: {competition}</Badge>}
              {niche && <Badge variant="outline" className="text-xs">{niche}</Badge>}
            </div>
          </div>
        </section>

        {/* ═══ LOADER ═══ */}
        {isLoading && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/70 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-5">
              <BrandIcon size="lg" className="animate-pulse" />
              <p className="text-sm font-medium text-foreground">Generating 30-day strategy…</p>
              <div className="h-1 w-48 bg-muted rounded-full overflow-hidden">
                <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-primary to-accent animate-[shimmer-slide_1.5s_ease-in-out_infinite]" />
              </div>
            </div>
          </div>
        )}

        {/* ═══ Generate All Overlay ═══ */}
        {generatingAll && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/70 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-5 bg-card p-8 rounded-2xl border shadow-2xl max-w-sm w-full mx-4">
              <BrandIcon size="lg" />
              <div className="text-center">
                <p className="text-sm font-bold text-foreground mb-1">Generating All Pins</p>
                <p className="text-xs text-muted-foreground">Week {generateAllProgress} of {isPro ? 4 : 1}</p>
              </div>
              <Progress value={(generateAllProgress / (isPro ? 4 : 1)) * 100} className="h-2 w-full" />
            </div>
          </div>
        )}

        {/* ═══ RESULTS ═══ */}
        <div ref={resultsRef} className="container max-w-6xl mx-auto px-4 pb-16 scroll-mt-24">
          {plan && (
            <div className="space-y-8 mt-8 animate-fade-up">
              {/* ── Keyword Intelligence ── */}
              <div className="glass-card p-4 sm:p-6 border border-primary/10">
                <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" /> Keyword Intelligence
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {plan.clusters.map((c, i) => (
                    <div key={i} className="bg-muted/30 rounded-xl p-3 border">
                      <p className="text-xs font-semibold capitalize mb-2">{c.name}</p>
                      <div className="flex flex-wrap gap-1">
                        {c.sub_keywords.map((kw, j) => (
                          <span key={j} className="text-[10px] px-2 py-0.5 rounded-full bg-primary/5 text-primary border border-primary/10">
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── Growth Metrics ── */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: TrendingUp, label: "Est. Monthly Reach", value: plan.metrics.estimated_monthly_reach, suffix: "", color: "from-primary/10 to-primary/5" },
                  { icon: Zap, label: "Engagement Score", value: plan.metrics.engagement_score, suffix: "/10", color: "from-emerald-500/10 to-emerald-500/5" },
                  { icon: BarChart3, label: "Content Diversity", value: plan.metrics.content_diversity_score, suffix: "/10", color: "from-violet-500/10 to-violet-500/5" },
                  { icon: Target, label: "Consistency Score", value: plan.metrics.consistency_score, suffix: "/10", color: "from-amber-500/10 to-amber-500/5" },
                ].map((stat, i) => (
                  <div key={i} className="glass-card p-3 sm:p-5 text-center">
                    <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-2`}>
                      <stat.icon className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                    </div>
                    <div className="text-xl sm:text-2xl font-black text-foreground">
                      <CountUp target={stat.value} suffix={stat.suffix} active={true} />
                    </div>
                    <div className="text-[10px] sm:text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* ── Destination URL ── */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 bg-muted/30 rounded-xl p-3 border">
                <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">Destination URL:</span>
                <Input placeholder="https://yourblog.com/post" value={destinationUrl} onChange={(e) => setDestinationUrl(e.target.value)} className="h-8 text-sm flex-1" />
              </div>

              {/* ═══ TOP ACTION BAR ═══ */}
              <div className="bg-card rounded-xl border p-3 sm:p-4 space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <h2 className="text-sm font-bold flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" /> Actions
                  </h2>
                  <div className="flex gap-2 flex-wrap">
                    {/* Generate All */}
                    <Button
                      size="sm"
                      className="h-9 text-xs gap-1.5 bg-gradient-to-r from-primary to-primary/80 shadow-lg shadow-primary/20"
                      onClick={generateAllPins}
                      disabled={generatingWeek !== null || generatingAll}
                    >
                      {generatingAll ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                      Generate All {isPro ? "30" : "7"} Days
                    </Button>

                    {/* Shuffle All */}
                    {hasAnyPins && (
                      <Button size="sm" variant="outline" className="h-9 text-xs gap-1.5" onClick={shuffleAllPins}>
                        <Shuffle className="h-3.5 w-3.5" /> Shuffle All
                      </Button>
                    )}

                    {/* Save All Drafts */}
                    {hasAnyPins && (
                      <Button size="sm" variant="outline" className="h-9 text-xs gap-1.5" onClick={saveAllAsDraft} disabled={savingDrafts}>
                        {savingDrafts ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                        Save All Drafts
                      </Button>
                    )}

                    {/* Schedule All */}
                    {hasAnyPins && (
                      <Button
                        size="sm"
                        variant={showBulkPanel ? "default" : "outline"}
                        className="h-9 text-xs gap-1.5"
                        onClick={() => setShowBulkPanel(!showBulkPanel)}
                        disabled={!isConnected}
                      >
                        <CalendarDays className="h-3.5 w-3.5" />
                        Schedule All ({generatedPins.length})
                      </Button>
                    )}

                    {/* Download All */}
                    {hasAnyPins && (
                      <Button size="sm" variant="outline" className="h-9 text-xs gap-1.5" onClick={handleDownloadAll}>
                        <Download className="h-3.5 w-3.5" /> Download All
                      </Button>
                    )}

                    {/* Export CSV */}
                    <Button size="sm" variant="outline" className="h-9 text-xs gap-1.5" onClick={exportCSV} disabled={!isPro}>
                      <FileDown className="h-3.5 w-3.5" /> CSV {!isPro && <Lock className="h-3 w-3" />}
                    </Button>
                  </div>
                </div>

                {/* ── Bulk Schedule Panel (inline) ── */}
                {showBulkPanel && (
                  <div className="bg-muted/30 rounded-xl border p-4 space-y-4 animate-fade-up">
                    <h3 className="text-sm font-bold flex items-center gap-2">
                      <CalendarDays className="h-4 w-4 text-primary" />
                      Bulk Schedule — {generatedPins.length} pins, 1 per day
                    </h3>

                    {!isConnected ? (
                      <div className="text-center py-4">
                        <p className="text-sm text-muted-foreground mb-3">Connect your Pinterest account to schedule pins</p>
                        <Button size="sm" variant="outline" onClick={() => navigate("/profile")}>
                          <Pin className="h-4 w-4 mr-2" /> Connect Pinterest
                        </Button>
                      </div>
                    ) : (
                      <>
                        <div className="grid sm:grid-cols-3 gap-4">
                          <div className="space-y-1.5">
                            <Label className="text-xs text-muted-foreground">Board</Label>
                            <Select value={bulkBoard} onValueChange={setBulkBoard}>
                              <SelectTrigger className="h-9">
                                <SelectValue placeholder="Select board" />
                              </SelectTrigger>
                              <SelectContent>
                                {boards.map((b) => (
                                  <SelectItem key={b.board_id} value={b.board_id}>
                                    {b.name} ({b.pin_count} pins)
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-1.5">
                            <Label className="text-xs text-muted-foreground">Start Date</Label>
                            <Popover>
                              <PopoverTrigger asChild>
                                <Button variant="outline" className="w-full h-9 justify-start text-left font-normal text-sm">
                                  <CalendarIcon className="mr-2 h-3.5 w-3.5" />
                                  {bulkStartDate ? format(bulkStartDate, "MMM d, yyyy") : "Pick date"}
                                </Button>
                              </PopoverTrigger>
                              <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                  mode="single"
                                  selected={bulkStartDate}
                                  onSelect={setBulkStartDate}
                                  disabled={(date) => date < new Date()}
                                  initialFocus
                                />
                              </PopoverContent>
                            </Popover>
                          </div>
                          <div className="space-y-1.5">
                            <Label className="text-xs text-muted-foreground">Daily Posting Time</Label>
                            <Select value={bulkTime} onValueChange={setBulkTime}>
                              <SelectTrigger className="h-9">
                                <Clock className="mr-2 h-3.5 w-3.5" />
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {["06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"].map(t => (
                                  <SelectItem key={t} value={t}>
                                    {parseInt(t) > 12 ? `${parseInt(t) - 12}:00 PM` : parseInt(t) === 12 ? "12:00 PM" : `${parseInt(t)}:00 AM`}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="bg-background rounded-lg p-3 text-sm">
                          <p className="text-muted-foreground">
                            <strong className="text-foreground">{generatedPins.length} pins</strong> will be scheduled across{" "}
                            <strong className="text-foreground">{generatedPins.length} days</strong>, 1 pin per day
                            {bulkStartDate && (
                              <> starting <strong className="text-foreground">{format(bulkStartDate, "MMM d")}</strong> → <strong className="text-foreground">{format(addDays(bulkStartDate, generatedPins.length - 1), "MMM d")}</strong></>
                            )}
                          </p>
                        </div>

                        {bulkScheduling && (
                          <div className="space-y-2">
                            <Progress value={(bulkProgress / bulkTotal) * 100} className="h-2" />
                            <p className="text-xs text-muted-foreground text-center">
                              Scheduling {bulkProgress}/{bulkTotal}...
                            </p>
                          </div>
                        )}

                        <Button
                          onClick={() => handleBulkSchedule(generatedPins)}
                          disabled={!bulkBoard || !bulkStartDate || bulkScheduling}
                          className="w-full bg-gradient-to-r from-primary to-primary/80 shadow-lg shadow-primary/20"
                        >
                          {bulkScheduling ? (
                            <Loader2 className="h-4 w-4 animate-spin mr-2" />
                          ) : (
                            <CalendarDays className="h-4 w-4 mr-2" />
                          )}
                          Schedule {generatedPins.length} Pins
                        </Button>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* ── Weekly Tabs + Planner Grid ── */}
              <Tabs value={activeWeek} onValueChange={setActiveWeek}>
                <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
                  <TabsList className="h-auto p-1 bg-muted/50">
                    {WEEK_LABELS.map((w, i) => (
                      <TabsTrigger key={i} value={String(i + 1)} className="text-xs gap-1.5 data-[state=active]:shadow-md relative" disabled={!isPro && i > 0}>
                        <w.icon className="h-3.5 w-3.5" />
                        {w.label}
                        <span className="text-[10px] text-muted-foreground hidden sm:inline">({w.phase})</span>
                        {!isPro && i > 0 && <Lock className="h-3 w-3 text-muted-foreground absolute -top-1 -right-1" />}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                  {/* Per-week actions */}
                  <div className="flex gap-2 flex-wrap">
                    <Button
                      size="sm"
                      className="h-8 text-xs gap-1 bg-gradient-to-r from-primary to-primary/80 shadow-lg shadow-primary/20"
                      onClick={() => generatePinsForWeek(parseInt(activeWeek))}
                      disabled={generatingWeek !== null || generatingAll || (!isPro && parseInt(activeWeek) > 1)}
                    >
                      {generatingWeek !== null ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                      Generate Week {activeWeek}
                    </Button>
                    {currentWeekPins.length > 0 && (
                      <Button size="sm" variant="outline" className="h-8 text-xs gap-1" onClick={() => shuffleWeekPins(parseInt(activeWeek))}>
                        <Shuffle className="h-3.5 w-3.5" /> Shuffle Week
                      </Button>
                    )}
                  </div>
                </div>

                {WEEK_LABELS.map((_, i) => (
                  <TabsContent key={i} value={String(i + 1)}>
                    {/* Locked overlay for free users */}
                    {!isPro && i > 0 ? (
                      <div className="relative">
                        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center rounded-2xl">
                          <Lock className="h-8 w-8 text-muted-foreground mb-3" />
                          <p className="font-semibold text-foreground mb-1">Unlock Full 30-Day Plan</p>
                          <p className="text-xs text-muted-foreground mb-4">Upgrade to Pro for all 4 weeks + bulk export</p>
                          <Button size="sm" onClick={() => navigate("/pricing")} className="gap-1.5">
                            <Zap className="h-4 w-4" /> Upgrade to Pro
                          </Button>
                        </div>
                        <div className="opacity-30 pointer-events-none">
                          <PlannerGrid days={weekDays(i + 1)} editingDay={null} editTitle="" onEditStart={() => {}} onEditChange={() => {}} onEditSave={() => {}} />
                        </div>
                      </div>
                    ) : (
                      <PlannerGrid
                        days={weekDays(i + 1)}
                        editingDay={editingDay}
                        editTitle={editTitle}
                        onEditStart={(day) => { setEditingDay(day.day); setEditTitle(day.title); }}
                        onEditChange={setEditTitle}
                        onEditSave={saveEditTitle}
                      />
                    )}
                  </TabsContent>
                ))}
              </Tabs>

              {/* ── Generated Pins Gallery ── */}
              {hasAnyPins && (
                <div className="space-y-4">
                  <h2 className="text-lg font-bold flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" /> Generated Pins ({generatedPins.length})
                  </h2>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                    {generatedPins.map((pin) => (
                      <div key={pin.id} className="relative group rounded-xl overflow-hidden border bg-card shadow-sm hover:shadow-lg transition-all">
                        <PinPreviewCard
                          templateVariant={pin.templateVariant || 1}
                          title={pin.title}
                          siteName={pin.brandName || pin.websiteDisplay || ""}
                          siteUrl={pin.websiteUrl || ""}
                          image={pin.imageUrl || ""}
                          cta={pin.ctaText || "Read More"}
                          items={pin.items}
                        />
                        {/* Always-visible action bar at bottom */}
                        <div className="flex items-center justify-center gap-0.5 p-1.5 border-t bg-background/95">
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => shuffleSinglePin(pin.id)}>
                                <Shuffle className="h-3.5 w-3.5" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Shuffle Template</TooltipContent>
                          </Tooltip>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => handleDownloadPin(pin)}>
                                <Download className="h-3.5 w-3.5" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Download PNG</TooltipContent>
                          </Tooltip>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => saveSingleDraft(pin)}>
                                <Save className="h-3.5 w-3.5" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Save as Draft</TooltipContent>
                          </Tooltip>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => setEditingPin(pin)}>
                                <Pencil className="h-3.5 w-3.5" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Edit</TooltipContent>
                          </Tooltip>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button size="icon" variant="ghost" className="h-7 w-7 text-primary" onClick={() => setPostingPin(pin)}>
                                <Pin className="h-3.5 w-3.5" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Post Now</TooltipContent>
                          </Tooltip>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button size="icon" variant="ghost" className="h-7 w-7 text-amber-600" onClick={() => setSchedulePin(pin)}>
                                <Clock className="h-3.5 w-3.5" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Schedule</TooltipContent>
                          </Tooltip>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive" onClick={() => handleDeletePin(pin.id)}>
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Delete</TooltipContent>
                          </Tooltip>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Empty state */}
          {!plan && !isLoading && (
            <div className="text-center py-20">
              <CalendarDays className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No keyword selected</h3>
              <p className="text-sm text-muted-foreground mb-4">Go to Keyword Research to pick a keyword and generate your 30-day plan.</p>
              <Button onClick={() => navigate("/keyword-research")} className="gap-1.5">
                <ArrowLeft className="h-4 w-4" /> Keyword Research
              </Button>
            </div>
          )}
        </div>
      </main>

      <FooterNew />

      {/* Modals */}
      <PinEditModal
        pin={editingPin}
        open={!!editingPin}
        onOpenChange={(open) => { if (!open) setEditingPin(null); }}
        onSave={handleEditSave}
        templates={[]}
        palettes={[]}
      />
      <SchedulePinModal
        pin={schedulePin}
        isOpen={!!schedulePin}
        onClose={() => setSchedulePin(null)}
      />
      <PostNowModal
        pin={postingPin}
        isOpen={!!postingPin}
        onClose={() => setPostingPin(null)}
      />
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

// ── Planner Grid Sub-Component ──
function PlannerGrid({
  days, editingDay, editTitle, onEditStart, onEditChange, onEditSave,
}: {
  days: DayPlan[];
  editingDay: number | null;
  editTitle: string;
  onEditStart: (day: DayPlan) => void;
  onEditChange: (val: string) => void;
  onEditSave: (dayNum: number) => void;
}) {
  return (
    <div className="bg-card rounded-2xl border overflow-hidden">
      {/* Header - hidden on mobile */}
      <div className="hidden md:grid grid-cols-[50px_1fr_100px_120px_80px] gap-2 px-4 py-3 bg-muted/50 text-xs font-semibold text-muted-foreground border-b">
        <span>Day</span>
        <span>Topic</span>
        <span>Type</span>
        <span>CTA</span>
        <span className="text-center">Score</span>
      </div>
      {/* Rows */}
      {days.map((day) => (
        <div key={day.day} className="border-b last:border-b-0 hover:bg-muted/20 transition-colors">
          {/* Desktop row */}
          <div className="hidden md:grid grid-cols-[50px_1fr_100px_120px_80px] gap-2 px-4 py-3 items-center">
            <span className="text-sm font-bold text-primary">{day.day}</span>
            <div>
              {editingDay === day.day ? (
                <div className="flex gap-1">
                  <Input value={editTitle} onChange={(e) => onEditChange(e.target.value)} className="h-7 text-xs flex-1" onKeyDown={(e) => e.key === "Enter" && onEditSave(day.day)} autoFocus />
                  <Button size="sm" variant="ghost" className="h-7 w-7 p-0" onClick={() => onEditSave(day.day)}>
                    <Check className="h-3 w-3" />
                  </Button>
                </div>
              ) : (
                <button className="text-left group/title" onClick={() => onEditStart(day)}>
                  <p className="text-sm font-medium leading-snug group-hover/title:text-primary transition-colors">{day.title}</p>
                  <p className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">{day.description}</p>
                </button>
              )}
            </div>
            <Badge variant="outline" className={`text-[10px] w-fit ${TYPE_COLORS[day.content_type] || ""}`}>
              {day.content_type}
            </Badge>
            <span className="text-[11px] text-muted-foreground truncate">{day.cta}</span>
            <div className="flex items-center justify-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                day.engagement_score >= 8 ? "bg-emerald-500/10 text-emerald-600" :
                day.engagement_score >= 5 ? "bg-amber-500/10 text-amber-600" :
                "bg-red-500/10 text-red-600"
              }`}>
                {day.engagement_score}
              </div>
            </div>
          </div>
          {/* Mobile card */}
          <div className="md:hidden p-3 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2 flex-1 min-w-0">
                <span className="text-sm font-bold text-primary shrink-0">Day {day.day}</span>
                <div className="min-w-0 flex-1">
                  {editingDay === day.day ? (
                    <div className="flex gap-1">
                      <Input value={editTitle} onChange={(e) => onEditChange(e.target.value)} className="h-7 text-xs flex-1" onKeyDown={(e) => e.key === "Enter" && onEditSave(day.day)} autoFocus />
                      <Button size="sm" variant="ghost" className="h-7 w-7 p-0" onClick={() => onEditSave(day.day)}>
                        <Check className="h-3 w-3" />
                      </Button>
                    </div>
                  ) : (
                    <button className="text-left group/title" onClick={() => onEditStart(day)}>
                      <p className="text-sm font-medium leading-snug group-hover/title:text-primary transition-colors">{day.title}</p>
                      <p className="text-[11px] text-muted-foreground line-clamp-2 mt-0.5">{day.description}</p>
                    </button>
                  )}
                </div>
              </div>
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                day.engagement_score >= 8 ? "bg-emerald-500/10 text-emerald-600" :
                day.engagement_score >= 5 ? "bg-amber-500/10 text-amber-600" :
                "bg-red-500/10 text-red-600"
              }`}>
                {day.engagement_score}
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className={`text-[10px] ${TYPE_COLORS[day.content_type] || ""}`}>
                {day.content_type}
              </Badge>
              <span className="text-[10px] text-muted-foreground truncate">{day.cta}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
