import { useState, useCallback } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useSubscription } from "@/hooks/useSubscription";
import { useCredits } from "@/hooks/useCredits";
import { usePlans, getFeatureLimit, isFeatureEnabled, PlanWithFeatures } from "@/hooks/usePlans";

export interface UsageLimitResult {
  allowed: boolean;
  currentUsage: number;
  limit: number;
  remaining: number;
  isUnlimited: boolean;
}

export interface UpgradeModalState {
  isOpen: boolean;
  feature: string;
  featureName: string;
  currentUsage: number;
  limit: number;
}

export const useUsageLimits = () => {
  const { isAdmin } = useAuth();
  const { subscription } = useSubscription();
  const { creditsRemaining, creditsUsed, totalCredits, isUnlimited, canUseCredits, deductCredits } = useCredits();
  const { data: plans } = usePlans();
  
  const [upgradeModal, setUpgradeModal] = useState<UpgradeModalState>({
    isOpen: false,
    feature: "",
    featureName: "",
    currentUsage: 0,
    limit: 0,
  });

  const getCurrentPlan = useCallback((): PlanWithFeatures | undefined => {
    const planSlug = subscription?.plan_id || "free";
    return plans?.find((p) => p.slug === planSlug);
  }, [subscription, plans]);

  // Check if user has enough credits
  const checkCredits = useCallback((amount: number = 1): UsageLimitResult => {
    if (isAdmin) {
      return { allowed: true, currentUsage: 0, limit: -1, remaining: Infinity, isUnlimited: true };
    }

    return {
      allowed: canUseCredits(amount),
      currentUsage: creditsUsed,
      limit: totalCredits,
      remaining: isUnlimited ? Infinity : creditsRemaining,
      isUnlimited,
    };
  }, [isAdmin, canUseCredits, creditsUsed, totalCredits, creditsRemaining, isUnlimited]);

  // Check if a tier-gated feature is available (scheduling, bulk, api, etc.)
  const canUseFeature = useCallback((featureKey: string): boolean => {
    if (isAdmin) return true;
    const plan = getCurrentPlan();
    return isFeatureEnabled(plan, featureKey);
  }, [isAdmin, getCurrentPlan]);

  const checkAndShowUpgradeModal = useCallback(async (
    featureKey: string,
    featureName: string
  ): Promise<boolean> => {
    if (isAdmin) return true;

    // For tier-gated features, check plan access
    const tierGatedFeatures = ["scheduling", "bulk_generation", "api_access", "team_members"];
    if (tierGatedFeatures.includes(featureKey)) {
      const hasAccess = canUseFeature(featureKey);
      if (!hasAccess) {
        setUpgradeModal({
          isOpen: true,
          feature: featureKey,
          featureName,
          currentUsage: 0,
          limit: 0,
        });
        return false;
      }
      return true;
    }

    // For credit-based features (pins, ai_generate, etc.), check credits
    const result = checkCredits(1);
    if (!result.allowed) {
      setUpgradeModal({
        isOpen: true,
        feature: "credits",
        featureName: "Monthly Credits",
        currentUsage: result.currentUsage,
        limit: result.limit,
      });
      return false;
    }
    
    return true;
  }, [isAdmin, canUseFeature, checkCredits]);

  const closeUpgradeModal = useCallback(() => {
    setUpgradeModal((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const getFeatureLimits = useCallback(() => {
    if (isAdmin) {
      return {
        monthly_credits: -1,
        templates_access: -1,
        max_feeds: -1,
        scheduling: true,
        bulk_generation: true,
        api_access: true,
        team_members: -1,
        priority_support: true,
      };
    }
    const plan = getCurrentPlan();
    return {
      monthly_credits: getFeatureLimit(plan, "monthly_credits"),
      templates_access: getFeatureLimit(plan, "templates_access"),
      max_feeds: getFeatureLimit(plan, "max_feeds"),
      scheduling: isFeatureEnabled(plan, "scheduling"),
      bulk_generation: isFeatureEnabled(plan, "bulk_generation"),
      api_access: isFeatureEnabled(plan, "api_access"),
      team_members: getFeatureLimit(plan, "team_members"),
      priority_support: isFeatureEnabled(plan, "priority_support"),
    };
  }, [isAdmin, getCurrentPlan]);

  return {
    checkCredits,
    canUseFeature,
    checkAndShowUpgradeModal,
    upgradeModal,
    closeUpgradeModal,
    getFeatureLimits,
    getCurrentPlan,
    deductCredits,
    creditsRemaining,
    creditsUsed,
    totalCredits,
    isUnlimited,
  };
};
