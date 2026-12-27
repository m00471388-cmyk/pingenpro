import { useState } from "react";
import { Check, Sparkles, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/contexts/AuthContext";
import { useSubscription } from "@/hooks/useSubscription";
import { usePlans, type PlanWithFeatures } from "@/hooks/usePlans";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import AuthModal, { type PlanContext } from "@/components/auth/AuthModal";
import { usePromotions } from "@/hooks/usePromotions";

interface PricingProps {
  hideHeader?: boolean;
}

const Pricing = ({ hideHeader = false }: PricingProps) => {
  const { user } = useAuth();
  const { subscription } = useSubscription();
  const { data: plans, isLoading: plansLoading } = usePlans();
  const { toast } = useToast();
  const [loadingPlanId, setLoadingPlanId] = useState<string | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [pendingPlanId, setPendingPlanId] = useState<string | null>(null);
  const [planContext, setPlanContext] = useState<PlanContext | null>(null);
  const [isAnnual, setIsAnnual] = useState(false);
  const { isActive: promoActive, discountPercent, showBadgeOnPricing, couponCode } = usePromotions();

  const handleSubscribe = async (plan: PlanWithFeatures) => {
    const priceId = isAnnual && plan.annual_stripe_price_id
      ? plan.annual_stripe_price_id
      : plan.stripe_price_id;

    if (!user) {
      setPendingPlanId(plan.id);
      const displayPrice = isAnnual && plan.annual_price ? plan.annual_price : plan.price;
      setPlanContext({
        name: plan.name,
        price: displayPrice,
        interval: isAnnual ? "year" : "mo",
      });
      setShowAuthModal(true);
      return;
    }

    if (plan.slug === "free" || !priceId) {
      toast({
        title: "You're on the Free plan",
        description: "Enjoy your free features!",
      });
      return;
    }

    setLoadingPlanId(plan.id);

    try {
      const { data, error } = await supabase.functions.invoke("create-checkout", {
        body: { priceId },
      });

      if (error) throw error;

      if (data?.url) {
        window.location.href = data.url;
      }
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to start checkout";
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
    } finally {
      setLoadingPlanId(null);
    }
  };

  const handleAuthSuccess = () => {
    setShowAuthModal(false);
    if (pendingPlanId) {
      const plan = plans?.find(p => p.id === pendingPlanId);
      if (plan && plan.slug !== "free") {
        setTimeout(() => {
          handleSubscribe(plan);
          setPendingPlanId(null);
          setPlanContext(null);
        }, 500);
      }
    }
  };

  // Map agency -> business for backward compatibility
  const rawSlug = subscription?.plan_id || "free";
  const currentPlanSlug = rawSlug === "agency" ? "business" : rawSlug;

  const getIsPopular = (plan: PlanWithFeatures) => {
    return !!plan.badge_text;
  };

  // Static fallback plans for SEO crawlers — display-only, never trigger checkout
  const now = new Date().toISOString();
  const fallbackPlans: PlanWithFeatures[] = [
    { id: "free", slug: "free", name: "Free", price: 0, annual_price: 0, billing_interval: "free", description: "Perfect for getting started", badge_text: null, stripe_price_id: null, annual_stripe_price_id: null, stripe_product_id: null, is_active: true, sort_order: 0, created_at: now, updated_at: now, features: [
      { id: "f1", plan_id: "free", feature_key: "credits", feature_name: "25 credits/month", is_enabled: true, limit_value: 25, created_at: now },
      { id: "f2", plan_id: "free", feature_key: "templates", feature_name: "10 Basic Templates", is_enabled: true, limit_value: 10, created_at: now },
      { id: "f3", plan_id: "free", feature_key: "rss", feature_name: "1 RSS Feed", is_enabled: true, limit_value: 1, created_at: now },
      { id: "f4", plan_id: "free", feature_key: "export", feature_name: "PNG Export", is_enabled: true, limit_value: 1, created_at: now },
      { id: "f5", plan_id: "free", feature_key: "ai", feature_name: "Basic AI Titles", is_enabled: true, limit_value: 1, created_at: now },
    ]},
    { id: "pro", slug: "pro", name: "Pro", price: 19, annual_price: 15, billing_interval: "mo", description: "For serious Pinterest creators", badge_text: "Most Popular", stripe_price_id: null, annual_stripe_price_id: null, stripe_product_id: null, is_active: true, sort_order: 1, created_at: now, updated_at: now, features: [
      { id: "p1", plan_id: "pro", feature_key: "credits", feature_name: "500 credits/month", is_enabled: true, limit_value: 500, created_at: now },
      { id: "p2", plan_id: "pro", feature_key: "templates", feature_name: "100+ Premium Templates", is_enabled: true, limit_value: 100, created_at: now },
      { id: "p3", plan_id: "pro", feature_key: "rss", feature_name: "10 RSS Feeds", is_enabled: true, limit_value: 10, created_at: now },
      { id: "p4", plan_id: "pro", feature_key: "scheduling", feature_name: "Pinterest Scheduling", is_enabled: true, limit_value: 1, created_at: now },
      { id: "p5", plan_id: "pro", feature_key: "bulk", feature_name: "Bulk Generation", is_enabled: true, limit_value: 1, created_at: now },
      { id: "p6", plan_id: "pro", feature_key: "support", feature_name: "Priority Support", is_enabled: true, limit_value: 1, created_at: now },
    ]},
    { id: "business", slug: "business", name: "Business", price: 49, annual_price: 39, billing_interval: "mo", description: "For agencies and teams", badge_text: null, stripe_price_id: null, annual_stripe_price_id: null, stripe_product_id: null, is_active: true, sort_order: 2, created_at: now, updated_at: now, features: [
      { id: "b1", plan_id: "business", feature_key: "credits", feature_name: "Unlimited credits", is_enabled: true, limit_value: -1, created_at: now },
      { id: "b2", plan_id: "business", feature_key: "templates", feature_name: "All Templates", is_enabled: true, limit_value: -1, created_at: now },
      { id: "b3", plan_id: "business", feature_key: "rss", feature_name: "Unlimited RSS Feeds", is_enabled: true, limit_value: -1, created_at: now },
      { id: "b4", plan_id: "business", feature_key: "team", feature_name: "5 Team Members", is_enabled: true, limit_value: 5, created_at: now },
      { id: "b5", plan_id: "business", feature_key: "api", feature_name: "API Access", is_enabled: true, limit_value: 1, created_at: now },
      { id: "b6", plan_id: "business", feature_key: "whitelabel", feature_name: "White-label Export", is_enabled: true, limit_value: 1, created_at: now },
    ]},
  ];

  const displayPlans = plans && plans.length > 0 ? plans : fallbackPlans;

  return (
    <>
      <section id="pricing" className={hideHeader ? "py-8" : "py-20 md:py-28"}>
        <div className="container mx-auto px-4">
          {/* Header */}
          {!hideHeader && (
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-primary font-semibold text-sm tracking-wider uppercase mb-4 block">
                Pricing
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Simple, <span className="gradient-text">Transparent</span> Pricing
              </h2>
              <p className="text-muted-foreground text-lg">
                Start free. Upgrade when you need more.
              </p>
            </div>
          )}

          {/* Monthly/Annual Toggle */}
          <div className="flex items-center justify-center gap-3 mb-12">
            <span className={`text-sm font-medium ${!isAnnual ? "text-foreground" : "text-muted-foreground"}`}>Monthly</span>
            <Switch checked={isAnnual} onCheckedChange={setIsAnnual} />
            <span className={`text-sm font-medium ${isAnnual ? "text-foreground" : "text-muted-foreground"}`}>
              Annual
            </span>
            {isAnnual && (
              <span className="text-xs font-semibold text-green-600 bg-green-500/10 px-2 py-0.5 rounded-full">
                Save 20%
              </span>
            )}
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {displayPlans.map((plan) => {
              const isPopular = getIsPopular(plan);
              const isCurrentPlan = currentPlanSlug === plan.slug || (currentPlanSlug === "agency" && plan.slug === "business");
              const isLoading = loadingPlanId === plan.id;
              const features = plan.features
                .filter(f => f.is_enabled)
                .map(f => f.feature_name);

              const displayPrice = isAnnual && plan.annual_price
                ? plan.annual_price
                : plan.price;

              return (
                <div
                  key={plan.id}
                  className={`relative rounded-3xl p-8 ${
                    isPopular
                      ? "bg-foreground text-primary-foreground shadow-2xl scale-105"
                      : "bg-card border border-border shadow-lg"
                  }`}
                >
                  {/* Popular Badge */}
                  {isPopular && plan.badge_text && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <div className="flex items-center gap-1.5 px-4 py-1.5 bg-primary rounded-full text-primary-foreground text-sm font-semibold">
                        <Sparkles className="w-4 h-4" />
                        {plan.badge_text}
                      </div>
                    </div>
                  )}

                  {/* Current Plan Badge */}
                  {isCurrentPlan && user && (
                    <div className="absolute -top-4 right-4">
                      <div className="px-3 py-1 bg-green-500 rounded-full text-white text-xs font-semibold">
                        Current Plan
                      </div>
                    </div>
                  )}

                  {/* Plan Name */}
                  <h3 className={`text-xl font-bold mb-2 ${isPopular ? "text-white" : "text-foreground"}`}>
                    {plan.name}
                  </h3>
                  <p className={`text-sm mb-6 ${isPopular ? "text-white/70" : "text-muted-foreground"}`}>
                    {plan.description || "Perfect for getting started"}
                  </p>

                  {/* Price */}
                  <div className="mb-6">
                    {promoActive && showBadgeOnPricing && plan.slug !== "free" && displayPrice > 0 ? (
                      <>
                        <span className={`text-xl line-through opacity-50 ${isPopular ? "text-white" : "text-foreground"}`}>
                          ${displayPrice}
                        </span>
                        <span className={`text-4xl font-black ml-2 ${isPopular ? "text-white" : "text-foreground"}`}>
                          ${(displayPrice * (1 - discountPercent / 100)).toFixed(0)}
                        </span>
                      </>
                    ) : (
                      <span className={`text-4xl font-black ${isPopular ? "text-white" : "text-foreground"}`}>
                        ${displayPrice}
                      </span>
                    )}
                    <span className={isPopular ? "text-white/70" : "text-muted-foreground"}>
                      {plan.billing_interval === "free" ? " forever" : isAnnual && plan.slug !== "free" ? "/mo" : `/${plan.billing_interval}`}
                    </span>
                    {isAnnual && plan.slug !== "free" && plan.annual_price && plan.annual_price > 0 && (
                      <div className={`text-xs mt-1 ${isPopular ? "text-white/50" : "text-muted-foreground"}`}>
                        Billed ${displayPrice * 12}/year
                      </div>
                    )}
                    {promoActive && showBadgeOnPricing && plan.slug !== "free" && displayPrice > 0 && couponCode && (
                      <div className="mt-2">
                        <span className="inline-flex items-center gap-1 bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5 rounded-full">
                          {discountPercent}% OFF — Use code {couponCode}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                          isPopular ? "bg-white/20" : "bg-primary/10"
                        }`}>
                          <Check className={`w-3 h-3 ${isPopular ? "text-white" : "text-primary"}`} />
                        </div>
                        <span className={`text-sm ${isPopular ? "text-white/90" : "text-foreground"}`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Button
                    onClick={() => handleSubscribe(plan)}
                    disabled={isLoading || isCurrentPlan}
                    className={`w-full h-12 rounded-xl font-semibold ${
                      isPopular
                        ? "bg-white text-foreground hover:bg-white/90"
                        : "bg-primary text-white hover:bg-primary/90"
                    }`}
                  >
                    {isLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : isCurrentPlan ? (
                      "Current Plan"
                    ) : plan.slug === "free" ? (
                      "Start Free"
                    ) : (
                      "Get Started"
                    )}
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <AuthModal
        isOpen={showAuthModal}
        onClose={handleAuthSuccess}
        defaultTab="signup"
        planContext={planContext}
      />
    </>
  );
};

export default Pricing;
