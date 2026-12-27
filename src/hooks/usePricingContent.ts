import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface ComparisonFeature {
  feature: string;
  starter: string | boolean;
  pro: string | boolean;
  business: string | boolean;
}

export interface PricingFAQItem {
  question: string;
  answer: string;
}

// Default comparison features - Updated to match actual site features
export const defaultComparisonFeatures: ComparisonFeature[] = [
  { feature: "AI Pin Generation", starter: "5/month", pro: "Unlimited", business: "Unlimited" },
  { feature: "Premium Templates", starter: "10 basic", pro: "100+", business: "100+ + Custom" },
  { feature: "RSS Feed Connections", starter: "1 feed", pro: "10 feeds", business: "Unlimited" },
  { feature: "Pinterest Scheduling", starter: false, pro: true, business: true },
  { feature: "Bulk Pin Generation", starter: false, pro: true, business: true },
  { feature: "AI SEO Optimization", starter: "Basic", pro: "Advanced", business: "Advanced" },
  { feature: "Stock Image Library", starter: true, pro: true, business: true },
  { feature: "Image Export", starter: "PNG only", pro: "PNG & JPG", business: "All formats" },
  { feature: "AI Title/Description", starter: true, pro: true, business: true },
  { feature: "Custom Branding", starter: false, pro: true, business: true },
  { feature: "Team Members", starter: false, pro: false, business: "5 members" },
  { feature: "White-label Export", starter: false, pro: false, business: true },
  { feature: "Priority Support", starter: false, pro: true, business: true },
  { feature: "API Access", starter: false, pro: false, business: true },
];

// Default pricing FAQ
export const defaultPricingFAQ: PricingFAQItem[] = [
  {
    question: "Can I cancel anytime?",
    answer: "Yes, you can cancel your subscription at any time. Your access will continue until the end of your current billing period."
  },
  {
    question: "Is there a free trial?",
    answer: "Yes! Our Starter plan is free forever with 50 AI-generated pins per month. You can upgrade to Pro or Business anytime for more features."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards (Visa, Mastercard, American Express) and PayPal. All payments are securely processed."
  },
  {
    question: "Can I change my plan later?",
    answer: "Absolutely! You can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle."
  },
  {
    question: "Do you offer refunds?",
    answer: "We offer a 14-day money-back guarantee on all paid plans. If you're not satisfied, contact us for a full refund."
  }
];

export const usePricingComparison = () => {
  return useQuery({
    queryKey: ["pricing-comparison"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", "pricing_comparison")
        .maybeSingle();
      
      if (error) throw error;
      return (data?.value as unknown as ComparisonFeature[]) || defaultComparisonFeatures;
    },
    staleTime: 5 * 60 * 1000,
  });
};

export const usePricingFAQ = () => {
  return useQuery({
    queryKey: ["pricing-faq"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", "pricing_faq")
        .maybeSingle();
      
      if (error) throw error;
      return (data?.value as unknown as PricingFAQItem[]) || defaultPricingFAQ;
    },
    staleTime: 5 * 60 * 1000,
  });
};
