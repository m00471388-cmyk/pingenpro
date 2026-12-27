import { useState, useEffect } from "react";
import { X, Copy, Check } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { usePromotions } from "@/hooks/usePromotions";
import CountdownTimer from "@/components/ui/CountdownTimer";

const AnnouncementBar = () => {
  const [dismissed, setDismissed] = useState(false);
  const [copied, setCopied] = useState(false);
  const { isActive, showBadgeOnAnnouncement, promoTitle, couponCode, showCountdown, timeRemaining, discountPercent } = usePromotions();

  const { data: announcement } = useQuery({
    queryKey: ["announcement-bar"],
    queryFn: async () => {
      const { data } = await supabase
        .from("app_config")
        .select("key, value")
        .in("key", ["announcement", "show_announcement_bar"]);
      
      let text: string | null = null;
      let showBar = true;
      
      data?.forEach((item) => {
        if (item.key === "announcement") {
          const val = item.value;
          if (typeof val === "string" && val.trim().length > 0) text = val.trim();
        }
        if (item.key === "show_announcement_bar") {
          showBar = item.value !== false && item.value !== "false";
        }
      });
      
      return { text, showBar };
    },
    staleTime: 60 * 1000,
  });

  useEffect(() => {
    const stored = sessionStorage.getItem("announcement_dismissed");
    if (stored === "true") setDismissed(true);
  }, []);

  const handleDismiss = () => {
    setDismissed(true);
    sessionStorage.setItem("announcement_dismissed", "true");
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(couponCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const showPromo = isActive && showBadgeOnAnnouncement;
  const showRegular = !showPromo && announcement?.text && announcement?.showBar;

  if (dismissed || (!showPromo && !showRegular)) return null;

  if (showPromo) {
    return (
    <div className="bg-gradient-to-r from-primary to-accent text-white text-[11px] sm:text-sm text-center py-1.5 sm:py-2 px-3 sm:px-4 pr-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse pointer-events-none" />
        
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap relative z-10">
          <span className="font-bold">
            🔥 {discountPercent}% OFF – {promoTitle || "Limited Time!"}
          </span>
          
          {couponCode && (
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-sm rounded-full px-2.5 sm:px-3.5 py-0.5 sm:py-1 text-[10px] sm:text-xs font-mono font-black tracking-wider hover:bg-white/30 transition-all border border-white/20"
            >
              {couponCode}
              {copied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
            </button>
          )}
          
          {showCountdown && timeRemaining.total > 0 && (
            <span className="hidden sm:inline-flex"><CountdownTimer timeRemaining={timeRemaining} variant="compact" /></span>
          )}
          
          <a
            href="#pricing"
            className="inline-flex items-center gap-1 bg-white text-slate-900 text-[10px] sm:text-xs font-bold px-3 sm:px-4 py-1 sm:py-1.5 rounded-full hover:scale-105 transition-transform shadow-lg"
          >
            Get Deal →
          </a>
        </div>
        
        <button onClick={handleDismiss} className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 hover:opacity-70 z-10">
          <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-primary to-accent text-primary-foreground text-sm text-center py-2 px-4 relative">
      <span>{announcement?.text}</span>
      <button onClick={handleDismiss} className="absolute right-3 top-1/2 -translate-y-1/2 hover:opacity-70">
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};

export default AnnouncementBar;
