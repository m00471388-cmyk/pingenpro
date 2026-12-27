// Stripe product and price configuration
export const STRIPE_PLANS = {
  free: {
    name: "Free",
    price: 0,
    annualPrice: 0,
    priceId: null,
    annualPriceId: null,
    productId: null,
    features: ["5 Pins/month", "10 Basic Templates", "1 RSS Feed", "PNG Export", "Basic AI Titles"],
  },
  pro: {
    name: "Pro",
    price: 19,
    annualPrice: 15,
    priceId: "price_1Sy7oSRss7twKkF7eXgio5mZ",
    annualPriceId: "price_1T23ApRss7twKkF7ZhQC0AVf",
    productId: "prod_SQP6d8x8a75n4X",
    features: ["Unlimited Pins", "100+ Premium Templates", "10 RSS Feeds", "PNG + JPG Export", "AI SEO Titles", "Pinterest Scheduling", "Bulk Generation", "Priority Support"],
  },
  agency: {
    name: "Agency",
    price: 49,
    annualPrice: 39,
    priceId: "price_1Sy7ohRss7twKkF7xFO170VD",
    annualPriceId: "price_1T23B3Rss7twKkF7EpXO5G3E",
    productId: "prod_SQP6tFHqTjndhG",
    features: ["Unlimited Pins", "100+ Premium Templates", "Unlimited RSS Feeds", "White-label Export", "5 Team Members", "API Access", "Priority Support"],
  },
} as const;

export type PlanId = keyof typeof STRIPE_PLANS;
