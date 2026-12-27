import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface Plan {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  annual_price: number | null;
  billing_interval: string;
  stripe_price_id: string | null;
  stripe_product_id: string | null;
  annual_stripe_price_id: string | null;
  is_active: boolean;
  sort_order: number;
  badge_text: string | null;
  created_at: string;
  updated_at: string;
}

export interface PlanFeature {
  id: string;
  plan_id: string;
  feature_key: string;
  feature_name: string;
  limit_value: number;
  is_enabled: boolean;
  created_at: string;
}

export interface PlanWithFeatures extends Plan {
  features: PlanFeature[];
}

export const usePlans = () => {
  return useQuery({
    queryKey: ["plans"],
    queryFn: async (): Promise<PlanWithFeatures[]> => {
      // Fetch plans
      const result = await supabase
        .from("plans")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true });

      if (result.error) throw result.error;
      const plans = result.data as unknown as Plan[];

      // Fetch features for all plans
      const { data: features, error: featuresError } = await supabase
        .from("plan_features")
        .select("*");

      if (featuresError) throw featuresError;

      // Merge plans with their features
      const plansWithFeatures = plans?.map((plan) => ({
        ...plan,
        features: features?.filter((f) => f.plan_id === plan.id) || [],
      })) || [];

      return plansWithFeatures;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const usePlanBySlug = (slug: string) => {
  const { data: plans, isLoading, error } = usePlans();
  
  const plan = plans?.find((p) => p.slug === slug);
  
  return { plan, isLoading, error };
};

export const getFeatureLimit = (plan: PlanWithFeatures | undefined, featureKey: string): number => {
  if (!plan) return 0;
  const feature = plan.features.find((f) => f.feature_key === featureKey);
  return feature?.limit_value ?? 0;
};

export const isFeatureEnabled = (plan: PlanWithFeatures | undefined, featureKey: string): boolean => {
  if (!plan) return false;
  const feature = plan.features.find((f) => f.feature_key === featureKey);
  return feature?.is_enabled ?? false;
};
