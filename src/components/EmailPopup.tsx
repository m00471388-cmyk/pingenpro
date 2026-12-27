import { useState, useEffect, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, Gift, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { usePromotions } from "@/hooks/usePromotions";

interface LeadMagnet {
  id: string;
  title: string;
  description: string | null;
  cta_text: string | null;
  pdf_url: string | null;
  is_active: boolean;
  trigger_type: string | null;
  frequency: string | null;
  show_on: string | null;
}

const STORAGE_KEY = "email_popup_dismissed";

const shouldShow = (frequency: string | null): boolean => {
  if (!frequency) return true;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return true;
  const ts = parseInt(stored, 10);
  if (isNaN(ts)) return true;

  const now = Date.now();
  if (frequency === "once_per_session") {
    return !sessionStorage.getItem(STORAGE_KEY);
  }
  if (frequency === "once_per_day") return now - ts > 86400000;
  if (frequency === "once_per_week") return now - ts > 604800000;
  return true;
};

const markDismissed = (frequency: string | null) => {
  localStorage.setItem(STORAGE_KEY, Date.now().toString());
  if (frequency === "once_per_session") {
    sessionStorage.setItem(STORAGE_KEY, "1");
  }
};

const EmailPopup = ({ currentPath = "/" }: { currentPath?: string }) => {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();
  const { isActive: promoActive, discountPercent, couponCode } = usePromotions();

  const { data: leadMagnet } = useQuery({
    queryKey: ["lead-magnet-active"],
    queryFn: async (): Promise<LeadMagnet | null> => {
      const { data, error } = await supabase
        .from("lead_magnets")
        .select("*")
        .eq("is_active", true)
        .limit(1)
        .maybeSingle();
      if (error) throw error;
      return data as LeadMagnet | null;
    },
    staleTime: 5 * 60 * 1000,
  });

  const showPopup = useCallback(() => {
    if (!leadMagnet || !leadMagnet.is_active) return;
    if (leadMagnet.show_on === "homepage" && currentPath !== "/") return;
    if (!shouldShow(leadMagnet.frequency)) return;
    setOpen(true);
  }, [leadMagnet, currentPath]);

  useEffect(() => {
    if (!leadMagnet) return;

    const trigger = leadMagnet.trigger_type || "scroll";

    if (trigger === "load") {
      const timer = setTimeout(showPopup, 3000);
      return () => clearTimeout(timer);
    }

    if (trigger === "scroll") {
      const onScroll = () => {
        const scrollPercent = window.scrollY / (document.body.scrollHeight - window.innerHeight);
        if (scrollPercent > 0.5) showPopup();
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }

    if (trigger === "exit") {
      const onLeave = (e: MouseEvent) => {
        if (e.clientY <= 0) showPopup();
      };
      document.addEventListener("mouseleave", onLeave);
      return () => document.removeEventListener("mouseleave", onLeave);
    }
  }, [leadMagnet, showPopup]);

  const handleClose = () => {
    setOpen(false);
    markDismissed(leadMagnet?.frequency ?? null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      const { error } = await supabase
        .from("email_subscribers")
        .insert([{ email: email.trim(), source: "popup" }]);
      if (error && error.code === "23505") {
        toast({ title: "Already subscribed!", description: "You're already on our list." });
      } else if (error) {
        throw error;
      } else {
        toast({ title: "Success!", description: "Check your email for the guide." });
      }
      handleClose();
      setEmail("");
    } catch {
      toast({ title: "Error", description: "Something went wrong. Please try again.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  if (!leadMagnet) return null;

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) handleClose(); }}>
      <DialogContent className="max-w-[92vw] sm:max-w-md p-0 overflow-hidden border-0 rounded-2xl shadow-2xl">
        {/* Close button - large and visible */}
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-white/90 shadow-md flex items-center justify-center hover:bg-white transition-colors"
        >
          <X className="w-4 h-4 text-foreground" />
        </button>

        {/* Gradient Header */}
        <div className="relative bg-gradient-to-br from-primary via-primary/90 to-accent p-5 pb-7 sm:p-8 sm:pb-10 text-center overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-20 h-20 sm:w-24 sm:h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          {/* Sparkle decorations */}
          <div className="absolute top-4 left-6 w-2 h-2 bg-white/30 rounded-full animate-pulse" />
          <div className="absolute top-8 right-14 w-1.5 h-1.5 bg-white/25 rounded-full animate-pulse delay-300" />
          <div className="absolute bottom-6 right-8 w-2 h-2 bg-white/20 rounded-full animate-pulse delay-700" />

          <div className="relative z-10">
            <div className="relative w-14 h-14 sm:w-16 sm:h-16 mx-auto bg-white/15 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 sm:mb-5 border border-white/20">
              <Gift className="w-7 h-7 sm:w-8 sm:h-8 text-primary-foreground" />
              <span className="absolute -top-2 -right-2 bg-white text-primary text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-sm">FREE</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-primary-foreground mb-1.5 sm:mb-2 leading-tight">
              {leadMagnet.title}
            </h2>
            <p className="text-primary-foreground/75 text-xs sm:text-sm leading-relaxed max-w-xs mx-auto">
              {leadMagnet.description}
            </p>
            {promoActive && couponCode && (
              <div className="mt-3 sm:mt-4 bg-white/15 backdrop-blur-sm rounded-xl px-3 sm:px-4 py-1.5 sm:py-2 inline-flex items-center gap-2 border border-white/20 shadow-lg shadow-black/10 animate-[pulse_3s_ease-in-out_infinite]">
                <span className="text-primary-foreground text-[11px] sm:text-xs font-bold">🔥 {discountPercent}% OFF — Code: {couponCode}</span>
              </div>
            )}
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 pt-4 sm:pt-5 space-y-3 sm:space-y-4">
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="pl-10 h-11 sm:h-12 rounded-xl border-border/60 shadow-sm focus:shadow-md transition-shadow text-sm sm:text-base"
              maxLength={255}
            />
          </div>
          <Button
            type="submit"
            disabled={submitting}
            className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-semibold h-11 sm:h-12 rounded-xl shadow-lg shadow-primary/20 text-sm sm:text-base"
          >
            {submitting ? "Sending..." : (leadMagnet.cta_text || "Send Me the Guide")}
          </Button>
          <p className="text-[10px] sm:text-xs text-center text-muted-foreground">
            No spam, ever. Unsubscribe anytime.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EmailPopup;
