import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

interface UserCredits {
  id: string;
  user_id: string;
  credits_remaining: number;
  credits_used_this_period: number;
  monthly_allowance: number;
  period_start: string;
  period_end: string;
  updated_at: string;
}

export const useCredits = () => {
  const { user } = useAuth();
  const [credits, setCredits] = useState<UserCredits | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchCredits = useCallback(async () => {
    if (!user) {
      setCredits(null);
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("user_credits" as any)
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle();

    if (!error && data) {
      setCredits(data as any as UserCredits);
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    fetchCredits();
  }, [fetchCredits]);

  const { isAdmin } = useAuth();

  const creditsRemaining = credits?.credits_remaining ?? 0;
  const creditsUsed = credits?.credits_used_this_period ?? 0;
  const totalCredits = credits?.monthly_allowance ?? 0;
  const isUnlimited = isAdmin || totalCredits === -1;

  const canUseCredits = useCallback(
    (amount: number = 1): boolean => {
      if (isUnlimited) return true;
      return creditsRemaining >= amount;
    },
    [creditsRemaining, isUnlimited]
  );

  const deductCredits = useCallback(
    async (amount: number = 1): Promise<boolean> => {
      if (!user) return false;

      const { data, error } = await supabase.rpc("deduct_credits" as any, {
        p_user_id: user.id,
        p_amount: amount,
      });

      if (error) {
        console.error("Failed to deduct credits:", error);
        return false;
      }

      const success = data as boolean;
      if (success) {
        await fetchCredits();

        // Trigger credits-low alert if below 5
        const updatedCredits = credits ? credits.credits_remaining - amount : 0;
        if (updatedCredits > 0 && updatedCredits <= 5 && !isUnlimited) {
          try {
            const projectId = import.meta.env.VITE_SUPABASE_PROJECT_ID;
            fetch(`https://${projectId}.supabase.co/functions/v1/send-credits-alert`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                user_id: user.id,
                credits_remaining: updatedCredits,
                credits_used: (credits?.credits_used_this_period ?? 0) + amount,
              }),
            }).catch(() => {}); // Fire and forget
          } catch {}
        }
      }
      return success;
    },
    [user, fetchCredits, credits, isUnlimited]
  );

  const refetchCredits = fetchCredits;

  return {
    credits,
    creditsRemaining,
    creditsUsed,
    totalCredits,
    isUnlimited,
    loading,
    canUseCredits,
    deductCredits,
    refetchCredits,
  };
};
