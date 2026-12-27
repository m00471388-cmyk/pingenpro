import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useSubscription } from "@/hooks/useSubscription";
import { supabase } from "@/integrations/supabase/client";

const DEFAULT_GUEST_LIMIT = 3;
const DEFAULT_FREE_USER_LIMIT = 10;
const LOCAL_STORAGE_KEY = "pingen_free_tool_usage";

interface UsageData {
  date: string;
  count: number;
}

interface FreeToolConfig {
  enabled: boolean;
  guest_daily_limit: number;
  free_user_daily_limit: number;
  show_signup_prompt: boolean;
}

interface FreeToolUsage {
  canUse: boolean;
  usageCount: number;
  limit: number;
  isUnlimited: boolean;
  incrementUsage: () => Promise<void>;
  isLoading: boolean;
  userType: "guest" | "free" | "pro";
  showSignupPrompt: boolean;
}

export const useFreeToolLimits = (toolKey: string): FreeToolUsage => {
  const { user } = useAuth();
  const { isPro, loading: subLoading } = useSubscription();
  const [usageCount, setUsageCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [config, setConfig] = useState<FreeToolConfig>({
    enabled: true,
    guest_daily_limit: DEFAULT_GUEST_LIMIT,
    free_user_daily_limit: DEFAULT_FREE_USER_LIMIT,
    show_signup_prompt: true,
  });

  const today = new Date().toISOString().split("T")[0];

  const userType = isPro ? "pro" : user ? "free" : "guest";
  const limitsEnabled = config.enabled;
  const limit = !limitsEnabled || isPro ? Infinity : user ? config.free_user_daily_limit : config.guest_daily_limit;
  const isUnlimited = isPro || !limitsEnabled;

  // Fetch config from app_config
  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const { data } = await supabase
          .from("app_config")
          .select("value")
          .eq("key", "free_tool_limits")
          .maybeSingle();
        if (data?.value && typeof data.value === "object") {
          const v = data.value as Record<string, unknown>;
          setConfig({
            enabled: v.enabled !== false,
            guest_daily_limit: typeof v.guest_daily_limit === "number" ? v.guest_daily_limit : DEFAULT_GUEST_LIMIT,
            free_user_daily_limit: typeof v.free_user_daily_limit === "number" ? v.free_user_daily_limit : DEFAULT_FREE_USER_LIMIT,
            show_signup_prompt: v.show_signup_prompt !== false,
          });
        }
      } catch (e) {
        console.error("Error fetching free tool config:", e);
      }
    };
    fetchConfig();
  }, []);

  const loadGuestUsage = useCallback(() => {
    try {
      const stored = localStorage.getItem(`${LOCAL_STORAGE_KEY}_${toolKey}`);
      if (stored) {
        const data: UsageData = JSON.parse(stored);
        if (data.date === today) return data.count;
      }
      return 0;
    } catch { return 0; }
  }, [toolKey, today]);

  const loadUserUsage = useCallback(async () => {
    if (!user?.id) return 0;
    try {
      const startOfDay = new Date(); startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(); endOfDay.setHours(23, 59, 59, 999);
      const { data, error } = await supabase
        .from("usage_history")
        .select("count")
        .eq("user_id", user.id)
        .eq("feature_key", `free_tool_${toolKey}`)
        .gte("period_start", startOfDay.toISOString())
        .lte("period_end", endOfDay.toISOString())
        .maybeSingle();
      if (error) { console.error("Error loading usage:", error); return 0; }
      return data?.count || 0;
    } catch (error) { console.error("Error loading usage:", error); return 0; }
  }, [user?.id, toolKey]);

  useEffect(() => {
    const initUsage = async () => {
      setIsLoading(true);
      if (isPro || !config.enabled) { setUsageCount(0); }
      else if (user) { setUsageCount(await loadUserUsage()); }
      else { setUsageCount(loadGuestUsage()); }
      setIsLoading(false);
    };
    if (!subLoading) initUsage();
  }, [user, isPro, subLoading, loadGuestUsage, loadUserUsage, config.enabled]);

  const incrementUsage = useCallback(async () => {
    if (isPro || !config.enabled) return;
    if (user) {
      try {
        const startOfDay = new Date(); startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date(); endOfDay.setHours(23, 59, 59, 999);
        const { data: existing } = await supabase
          .from("usage_history")
          .select("id, count")
          .eq("user_id", user.id)
          .eq("feature_key", `free_tool_${toolKey}`)
          .gte("period_start", startOfDay.toISOString())
          .lte("period_end", endOfDay.toISOString())
          .maybeSingle();
        if (existing) {
          await supabase.from("usage_history").update({ count: existing.count + 1 }).eq("id", existing.id);
        } else {
          await supabase.from("usage_history").insert({ user_id: user.id, feature_key: `free_tool_${toolKey}`, count: 1, period_start: startOfDay.toISOString(), period_end: endOfDay.toISOString() });
        }
        setUsageCount((prev) => prev + 1);
      } catch (error) { console.error("Error updating usage:", error); }
    } else {
      const newCount = usageCount + 1;
      localStorage.setItem(`${LOCAL_STORAGE_KEY}_${toolKey}`, JSON.stringify({ date: today, count: newCount }));
      setUsageCount(newCount);
    }
  }, [user, isPro, toolKey, today, usageCount, config.enabled]);

  return {
    canUse: isUnlimited || usageCount < limit,
    usageCount,
    limit,
    isUnlimited,
    incrementUsage,
    isLoading: isLoading || subLoading,
    userType,
    showSignupPrompt: config.show_signup_prompt && !user,
  };
};
