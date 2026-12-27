import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

interface Subscription {
  id: string;
  plan_id: string;
  status: string;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  current_period_end: string | null;
}

export const useSubscription = () => {
  const { user, isAdmin } = useAuth();
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchSubscription = async () => {
    if (!user) return;
    
    const { data, error } = await supabase
      .from("subscriptions")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle();

    if (!error && data) {
      setSubscription(data);
    }
  };

  const refetch = async () => {
    await fetchSubscription();
  };

  useEffect(() => {
    if (!user) {
      setSubscription(null);
      setLoading(false);
      return;
    }

    fetchSubscription().then(() => {
      setLoading(false);
    });
  }, [user]);

  const planId = isAdmin ? "business" : (subscription?.plan_id || "free");

  return {
    subscription,
    planId,
    loading,
    isPro: isAdmin || planId === "pro" || planId === "business" || planId === "agency",
    isBusiness: isAdmin || planId === "business" || planId === "agency",
    isAgency: isAdmin || planId === "business" || planId === "agency",
    refetch,
  };
};
