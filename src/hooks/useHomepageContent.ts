import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

// ═══════════════════════════════════════════════════
// Hero defaults
// ═══════════════════════════════════════════════════
export const defaultHeroContent = {
  eyebrow: "#1 Pinterest Pin Generator",
  headline: "Pinterest Pin Generator That Creates & Schedules Pins 10x Faster",
  subheadline: "Generate stunning Pinterest pins, write SEO titles, and schedule posts in minutes. No design skills needed.",
  cta_text: "Start Creating Pins",
  trust_signals: ["Free forever", "No credit card"],
  stats_text: "1.2M+ pins created",
  social_proof_text: "Loved by 50,000+ creators",
};

// ═══════════════════════════════════════════════════
// FAQ defaults
// ═══════════════════════════════════════════════════
export const defaultFAQContent = [
  { question: "What is a Pinterest pin generator?", answer: "A Pinterest pin generator helps you create optimized pins with titles, descriptions, and designs in seconds. Instead of spending hours in Canva, you pick a template, enter your topic, and get ready-to-post pins instantly." },
  { question: "How do I create Pinterest pins quickly?", answer: "Paste any blog URL or enter a keyword. Our Pinterest pin maker auto-generates multiple pin designs with SEO-optimized titles and descriptions. You can edit, download, or schedule them — all in under a minute." },
  { question: "Can I schedule Pinterest pins in advance?", answer: "Yes. Generate pins and schedule them for up to 30 days in one go. Connect your Pinterest account, pick your boards, and set posting times. The scheduler handles everything automatically." },
  { question: "What is the best Pinterest pin generator?", answer: "The best Pinterest pin generator combines template design, SEO title writing, bulk creation, and scheduling in one tool. That's exactly what we built — no switching between apps, no design skills needed." },
  { question: "Is this Pinterest tool beginner friendly?", answer: "Yes. No design experience required. Pick a template, enter your topic, and the tool creates professional pins for you. You can customize colors, fonts, and images with simple controls." },
  { question: "How do I grow on Pinterest?", answer: "Post consistently with keyword-rich titles and descriptions. Use our 30-day content planner to generate a full month of pin ideas, then schedule them to post automatically. Consistency is the #1 growth strategy on Pinterest." },
  { question: "How do I write Pinterest SEO titles?", answer: "Include your main keyword naturally in the title. Keep it under 100 characters. Our Pinterest title generator creates keyword-rich titles that help your pins rank in Pinterest search results." },
  { question: "Does this tool support bulk pin creation?", answer: "Yes! Generate multiple pins at once from a single blog URL or keyword. Create 10, 20, or 50+ pins in one batch. Perfect for content creators who need to save time on production." },
];

// ═══════════════════════════════════════════════════
// CTA defaults
// ═══════════════════════════════════════════════════
export const defaultCTAContent = {
  headline: "Start Creating Pinterest Pins That Get Clicks",
  subheadline: "Join 50,000+ creators. No credit card. No design skills needed.",
  button_text: "Start Creating Pins Free",
};

// ═══════════════════════════════════════════════════
// Testimonials defaults
// ═══════════════════════════════════════════════════
export const defaultTestimonialsContent = [
  { name: "Sarah Johnson", role: "Food Blogger", content: "This Pinterest pin generator has completely transformed my workflow. I went from spending 3 hours making pins to just 10 minutes with the bulk pin creator!", rating: 5, metric: "300%", metric_label: "More Traffic", avatar: "SJ", gradient: "from-rose-400 to-pink-500" },
  { name: "Mike Chen", role: "Travel Creator", content: "The Pinterest scheduler is a game-changer. I schedule a week's worth of pins in one sitting and the AI writes better titles than I ever could.", rating: 5, metric: "10x", metric_label: "Faster Creation", avatar: "MC", gradient: "from-amber-400 to-orange-500" },
  { name: "Emily Davis", role: "Agency Owner", content: "As an agency, the Pinterest automation tool lets us manage 10+ client accounts effortlessly. The bulk creation feature is worth the price alone.", rating: 5, metric: "50K+", metric_label: "Pins Created", avatar: "ED", gradient: "from-violet-400 to-purple-500" },
];

// ═══════════════════════════════════════════════════
// Features Grid defaults
// ═══════════════════════════════════════════════════
export interface FeatureItem { title: string; description: string; }
export interface FeaturesContent { badge: string; headline: string; headline_gradient: string; description: string; features: FeatureItem[]; }

export const defaultFeaturesContent: FeaturesContent = {
  badge: "The Solution",
  headline: "A Smarter Way to Create",
  headline_gradient: "Pinterest Pins",
  description: "Our AI-powered Pinterest pin maker helps you create and schedule pins faster. You focus on ideas. The tool handles the work.",
  features: [
    { title: "Smart Pinterest Pin Generator", description: "Turn any keyword into scroll-stopping Pinterest pins with optimized titles and descriptions" },
    { title: "Pinterest SEO Title Generator", description: "Create keyword-rich titles that help your pins rank in Pinterest search" },
    { title: "30-Day Pinterest Planner", description: "Never run out of content ideas again. Generate a full monthly pin strategy in seconds" },
    { title: "Pinterest Scheduler", description: "Schedule pins ahead of time and stay consistent without manual posting" },
    { title: "Ready-Made Pinterest Templates", description: "Choose from 250+ clean, modern templates built for clicks and saves" },
    { title: "Bulk Pin Creator", description: "Create multiple pins at once. Save hours on content production every week" },
  ],
};

// ═══════════════════════════════════════════════════
// Why Section defaults
// ═══════════════════════════════════════════════════
export interface WhyPill { icon: string; text: string; }
export interface WhyContent { badge: string; headline: string; headline_gradient: string; description: string; stat_value: string; stat_label: string; pills: WhyPill[]; }

export const defaultWhyContent: WhyContent = {
  badge: "The Challenge",
  headline: "Pinterest Growth Is Hard",
  headline_gradient: "Without the Right Tools",
  description: "Pinterest rewards consistency. But most creators struggle with designing pins every day, writing optimized titles, posting at the right time, managing multiple boards, and creating pins in bulk.",
  stat_value: "3+ hrs",
  stat_label: "Lost Daily",
  pills: [
    { icon: "Palette", text: "Designing Daily" },
    { icon: "Zap", text: "Writing SEO Titles" },
    { icon: "Clock", text: "Posting at Right Time" },
    { icon: "Layers", text: "Managing Multiple Boards" },
  ],
};

// ═══════════════════════════════════════════════════
// Social Proof defaults
// ═══════════════════════════════════════════════════
export interface BadgeItem { title: string; subtitle: string; year: string; color: string; }
export interface SocialProofContent { header: string; header_highlight: string; brands: string[]; badges: BadgeItem[]; }

export const defaultSocialProofContent: SocialProofContent = {
  header: "Trusted by more than",
  header_highlight: "50,000+",
  brands: ["Shopify", "Etsy", "WordPress", "Wix", "Squarespace"],
  badges: [
    { title: "HIGH PERFORMER", subtitle: "SPRING", year: "2024", color: "from-primary to-accent" },
    { title: "HIGH PERFORMER", subtitle: "WINTER", year: "2024", color: "from-accent to-primary" },
    { title: "TOP 20", subtitle: "DESIGN TOOLS", year: "2024", color: "from-primary to-rose-400" },
    { title: "HIGH PERFORMER", subtitle: "SUMMER", year: "2024", color: "from-rose-400 to-primary" },
    { title: "HIGH PERFORMER", subtitle: "BEST SUPPORT", year: "2024", color: "from-accent to-rose-400" },
  ],
};

// ═══════════════════════════════════════════════════
// Use Cases / TrustedBy defaults
// ═══════════════════════════════════════════════════
export interface UseCaseItem { icon: string; title: string; desc: string; }
export interface UseCasesContent { eyebrow: string; headline: string; headline_gradient: string; description: string; stat_value: string; stat_label: string; use_cases: UseCaseItem[]; }

export const defaultUseCasesContent: UseCasesContent = {
  eyebrow: "Who It's For",
  headline: "Built for Pinterest",
  headline_gradient: "Creators",
  description: "If Pinterest drives your traffic, this Pinterest content scheduler saves you time. Whether you're a solo blogger or running an agency, our tool scales with your needs.",
  stat_value: "50K+",
  stat_label: "Creators",
  use_cases: [
    { icon: "PenTool", title: "Bloggers", desc: "Generate pins from blog posts automatically" },
    { icon: "ShoppingBag", title: "Affiliate Marketers", desc: "Create promotional pins in bulk" },
    { icon: "Briefcase", title: "Ecommerce Sellers", desc: "Product pins made easy" },
    { icon: "Sparkles", title: "Content Creators", desc: "Consistent posting without the grind" },
    { icon: "Users", title: "Social Media Managers", desc: "Handle multiple client accounts" },
    { icon: "Building2", title: "Agencies", desc: "White-label Pinterest automation" },
  ],
};

// ═══════════════════════════════════════════════════
// Value Proof Bar defaults
// ═══════════════════════════════════════════════════
export interface ValueProofItem { icon: string; value: string; label: string; }
export interface ValueProofContent { items: ValueProofItem[]; }

export const defaultValueProofContent: ValueProofContent = {
  items: [
    { icon: "LayoutTemplate", value: "250+", label: "Templates" },
    { icon: "CalendarDays", value: "30-Day", label: "Planner" },
    { icon: "Type", value: "AI SEO", label: "Titles" },
    { icon: "Layers", value: "Bulk", label: "Creator" },
    { icon: "Clock", value: "Auto", label: "Scheduler" },
  ],
};

// ═══════════════════════════════════════════════════
// Thirty Day Plan Highlight defaults
// ═══════════════════════════════════════════════════
export interface ThirtyDayBenefit { icon: string; text: string; }
export interface ThirtyDayContent {
  badge: string;
  headline: string;
  headline_gradient: string;
  description: string;
  benefits: ThirtyDayBenefit[];
  cta_text: string;
  trust_signals: string[];
  floating_badge_text: string;
  bottom_pill_text: string;
}

export const defaultThirtyDayContent: ThirtyDayContent = {
  badge: "Pinterest Content Planner",
  headline: "Plan 30 Days of Pinterest Content",
  headline_gradient: "in One Click",
  description: "Generate a complete monthly posting plan from any keyword. Get content ideas, optimized titles, hashtags, and scheduling — all in seconds.",
  benefits: [
    { icon: "FileText", text: "Daily content ideas for your niche" },
    { icon: "TrendingUp", text: "SEO-optimized pin titles & descriptions" },
    { icon: "Hash", text: "Hashtags and keyword suggestions" },
    { icon: "CalendarDays", text: "Ready-to-follow posting schedule" },
  ],
  cta_text: "Generate Your 30-Day Plan",
  trust_signals: ["Free to try", "No credit card", "Instant results"],
  floating_badge_text: "30 Days",
  bottom_pill_text: "Auto-generates content ideas",
};

// ═══════════════════════════════════════════════════
// Template Gallery Preview defaults
// ═══════════════════════════════════════════════════
export interface TemplateCategoryItem { title: string; count: string; href: string; gradient: string; }
export interface TemplateGalleryContent {
  badge: string;
  headline: string;
  headline_gradient: string;
  description: string;
  categories: TemplateCategoryItem[];
  cta_text: string;
}

export const defaultTemplateGalleryContent: TemplateGalleryContent = {
  badge: "Template Gallery",
  headline: "250+ Ready-to-Use",
  headline_gradient: "Pinterest Templates",
  description: "Professional pin designs for every niche. Just pick a template, customize, and publish.",
  categories: [
    { title: "Blog Pin Templates", count: "20+", href: "/pinterest-blog-pin-templates", gradient: "from-rose-500/80 to-pink-600/80" },
    { title: "Affiliate Pin Templates", count: "15+", href: "/pinterest-affiliate-pin-templates", gradient: "from-violet-500/80 to-purple-600/80" },
    { title: "Recipe Pin Templates", count: "20+", href: "/pinterest-recipe-pin-templates", gradient: "from-amber-500/80 to-orange-600/80" },
    { title: "Quote Pin Templates", count: "20+", href: "/pinterest-quote-pin-templates", gradient: "from-emerald-500/80 to-teal-600/80" },
  ],
  cta_text: "Browse All Templates",
};

// ═══════════════════════════════════════════════════
// How It Works defaults
// ═══════════════════════════════════════════════════
export interface HowItWorksStep { icon: string; number: string; title: string; description: string; }
export interface HowItWorksContent {
  badge: string;
  headline: string;
  headline_gradient: string;
  description: string;
  steps: HowItWorksStep[];
}

export const defaultHowItWorksContent: HowItWorksContent = {
  badge: "How It Works",
  headline: "From Blog Post to Pinterest Pin",
  headline_gradient: "in 3 Steps",
  description: "No design skills needed. Paste a link, let AI do the work, and schedule your pins.",
  steps: [
    { icon: "Link2", number: "01", title: "Paste Your URL", description: "Enter any blog URL, RSS feed, or sitemap. Our AI extracts titles, images, and descriptions automatically." },
    { icon: "Sparkles", number: "02", title: "AI Generates Pins", description: "Choose from 75+ templates. AI creates multiple pin designs with optimized titles and descriptions." },
    { icon: "Send", number: "03", title: "Schedule & Publish", description: "Connect Pinterest, pick boards, and schedule pins. One-click posting handles the rest." },
  ],
};

// ═══════════════════════════════════════════════════
// Free Tools defaults
// ═══════════════════════════════════════════════════
export interface FreeToolItem { icon: string; title: string; description: string; href: string; }
export interface FreeToolsContent {
  badge: string;
  headline: string;
  headline_gradient: string;
  description: string;
  tools: FreeToolItem[];
}

export const defaultFreeToolsContent: FreeToolsContent = {
  badge: "100% Free",
  headline: "Free Pinterest Tools —",
  headline_gradient: "No Signup Required",
  description: "Optimize every pin with our suite of free Pinterest marketing tools.",
  tools: [
    { icon: "Type", title: "Title Generator", description: "Create click-worthy Pinterest titles optimized for search", href: "/pinterest-title-generator" },
    { icon: "FileText", title: "Description Generator", description: "AI-written, keyword-rich pin descriptions that rank", href: "/pinterest-description-generator" },
    { icon: "Hash", title: "Hashtag Generator", description: "Find trending hashtags for maximum pin visibility", href: "/pinterest-hashtag-generator" },
    { icon: "ImageIcon", title: "Image Size Checker", description: "Verify your images meet Pinterest's recommended dimensions", href: "/pinterest-image-size-checker" },
    { icon: "Ruler", title: "Character Counter", description: "Stay within Pinterest's title & description character limits", href: "/pinterest-character-counter" },
  ],
};

// ═══════════════════════════════════════════════════
// Interfaces (existing)
// ═══════════════════════════════════════════════════
export interface HeroContent {
  eyebrow: string;
  headline: string;
  subheadline: string;
  cta_text: string;
  trust_signals: string[];
  stats_text: string;
  social_proof_text: string;
}

export interface FAQItem { question: string; answer: string; }
export interface CTAContent { headline: string; subheadline: string; button_text: string; }
export interface TestimonialItem { name: string; role: string; content: string; rating: number; metric: string; metric_label: string; avatar: string; gradient: string; }

// ═══════════════════════════════════════════════════
// Generic hook factory
// ═══════════════════════════════════════════════════
function useHomepageSetting<T>(key: string, fallback: T) {
  return useQuery({
    queryKey: [`homepage-${key}`],
    queryFn: async (): Promise<T> => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", `homepage_${key}`)
        .maybeSingle();
      if (error) throw error;
      return (data?.value as unknown as T) || fallback;
    },
    staleTime: 0,
    gcTime: 5 * 60 * 1000,
  });
}

// ═══════════════════════════════════════════════════
// Hooks
// ═══════════════════════════════════════════════════
export const useHomepageHero = () => useHomepageSetting<HeroContent>("hero", defaultHeroContent);
export const useHomepageFAQ = () => useHomepageSetting<FAQItem[]>("faq", defaultFAQContent);
export const useHomepageCTA = () => useHomepageSetting<CTAContent>("cta", defaultCTAContent);
export const useHomepageTestimonials = () => useHomepageSetting<TestimonialItem[]>("testimonials", defaultTestimonialsContent);
export const useHomepageFeatures = () => useHomepageSetting<FeaturesContent>("features", defaultFeaturesContent);
export const useHomepageWhy = () => useHomepageSetting<WhyContent>("why", defaultWhyContent);
export const useHomepageSocialProof = () => useHomepageSetting<SocialProofContent>("social_proof", defaultSocialProofContent);
export const useHomepageUseCases = () => useHomepageSetting<UseCasesContent>("use_cases", defaultUseCasesContent);
export const useHomepageValueProof = () => useHomepageSetting<ValueProofContent>("value_proof", defaultValueProofContent);
export const useHomepageThirtyDay = () => useHomepageSetting<ThirtyDayContent>("thirty_day", defaultThirtyDayContent);
export const useHomepageTemplateGallery = () => useHomepageSetting<TemplateGalleryContent>("template_gallery", defaultTemplateGalleryContent);
export const useHomepageHowItWorks = () => useHomepageSetting<HowItWorksContent>("how_it_works", defaultHowItWorksContent);
export const useHomepageFreeTools = () => useHomepageSetting<FreeToolsContent>("free_tools", defaultFreeToolsContent);
