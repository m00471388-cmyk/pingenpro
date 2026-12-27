import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface PromotionConfig {
  enabled: boolean;
  type: "percentage_discount" | "lifetime_offer" | "custom";
  discount_percent: number;
  coupon_code: string;
  title: string;
  description: string;
  show_countdown: boolean;
  countdown_end: string;
  countdown_days: number;
  show_on_auth: boolean;
  show_on_pricing: boolean;
  show_on_announcement: boolean;
  show_on_hero: boolean;
}

export interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
}

const defaultConfig: PromotionConfig = {
  enabled: false,
  type: "percentage_discount",
  discount_percent: 50,
  coupon_code: "",
  title: "",
  description: "",
  show_countdown: false,
  countdown_end: "",
  countdown_days: 5,
  show_on_auth: false,
  show_on_pricing: false,
  show_on_announcement: false,
  show_on_hero: false,
};

function calcTimeRemaining(end: string): TimeRemaining {
  const diff = Math.max(0, new Date(end).getTime() - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
    total: diff,
  };
}

export function usePromotions() {
  const { data: config } = useQuery({
    queryKey: ["promotions-config"],
    queryFn: async (): Promise<PromotionConfig> => {
      const { data } = await supabase
        .from("app_config")
        .select("value")
        .eq("key", "promotions")
        .maybeSingle();
      if (data?.value && typeof data.value === "object") {
        return { ...defaultConfig, ...(data.value as Record<string, unknown>) } as PromotionConfig;
      }
      return defaultConfig;
    },
    staleTime: 30_000,
  });

  const promo = config || defaultConfig;

  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>(
    promo.countdown_end ? calcTimeRemaining(promo.countdown_end) : { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 }
  );

  useEffect(() => {
    if (!promo.enabled || !promo.show_countdown || !promo.countdown_end) return;
    setTimeRemaining(calcTimeRemaining(promo.countdown_end));
    const id = setInterval(() => {
      setTimeRemaining(calcTimeRemaining(promo.countdown_end));
    }, 1000);
    return () => clearInterval(id);
  }, [promo.enabled, promo.show_countdown, promo.countdown_end]);

  const countdownExpired = promo.show_countdown && promo.countdown_end && timeRemaining.total <= 0;
  const isActive = promo.enabled && !countdownExpired;

  return {
    isActive,
    discountPercent: promo.discount_percent,
    couponCode: promo.coupon_code,
    promoTitle: promo.title,
    promoDescription: promo.description,
    countdownEnd: promo.countdown_end,
    showCountdown: promo.show_countdown,
    showBadgeOnAuth: promo.show_on_auth,
    showBadgeOnPricing: promo.show_on_pricing,
    showBadgeOnAnnouncement: promo.show_on_announcement,
    showOnHero: promo.show_on_hero,
    isLifetime: promo.type === "lifetime_offer",
    promoType: promo.type,
    timeRemaining,
    config: promo,
  };
}
