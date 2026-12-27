import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";
import { Button } from "@/components/ui/button";
import BackToTop from "@/components/ui/BackToTop";
import { useSiteBranding } from "@/hooks/useSiteBranding";
import featuresHero from "@/assets/features-hero.jpg";
import { 
  ArrowRight, 
  Sparkles, 
  Layers, 
  Calendar, 
  FolderOpen, 
  FileText,
  Check,
  Zap,
  TrendingUp,
  Clock,
  Search,
  Rss,
  Wrench
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "AI Pin Generator",
    description: "Create stunning, eye-catching pins in seconds with our advanced AI. Simply paste a blog URL, RSS feed, or sitemap, and watch as our AI generates multiple pin designs optimized for Pinterest engagement.",
    benefits: [
      "Generate multiple pin variations instantly",
      "75+ professionally designed templates",
      "AI-optimized designs for higher engagement",
      "One-click regeneration for endless options"
    ]
  },
  {
    icon: Layers,
    title: "Bulk Pin Creation",
    description: "Stop creating pins one by one. Our bulk creation feature lets you generate dozens of pins at once from RSS feeds, sitemaps, or CSV uploads.",
    benefits: [
      "Create 50+ pins in minutes",
      "RSS feed & sitemap auto-import",
      "CSV upload for large-scale creation",
      "Automatic design variations per article"
    ]
  },
  {
    icon: Calendar,
    title: "Smart Scheduling",
    description: "Schedule your pins at the optimal times for maximum visibility. Connect your Pinterest account and queue pins across multiple boards.",
    benefits: [
      "Direct Pinterest account integration",
      "Queue pins weeks in advance",
      "Multi-board scheduling",
      "Auto-posting in background"
    ]
  },
  {
    icon: Search,
    title: "Keyword Research & 7-Day Planning",
    description: "Discover high-performing keywords for your niche and generate a complete 7-day content plan with AI-suggested pin ideas for each keyword.",
    benefits: [
      "AI-powered keyword suggestions",
      "7-day content calendar generation",
      "Search volume & competition data",
      "One-click pin generation from keywords"
    ]
  },
  {
    icon: Rss,
    title: "RSS & Sitemap Import",
    description: "Automatically pull your latest blog posts from RSS feeds or sitemaps. We detect sitemap indexes, extract post URLs, and generate pins for your newest content.",
    benefits: [
      "Sitemap index auto-detection",
      "Latest 25 articles auto-sorted by date",
      "RSS feed monitoring",
      "Blog URL content extraction"
    ]
  },
  {
    icon: Wrench,
    title: "Free Pinterest Tools",
    description: "A suite of free tools to optimize your Pinterest presence: title generator, description generator, hashtag generator, image size checker, and character counter.",
    benefits: [
      "Pinterest Title Generator",
      "Description & Hashtag Generator",
      "Image Size Checker",
      "Character Counter for pins"
    ]
  }
];

const Features = () => {
  const { siteName } = useSiteBranding();
  return (
    <div className="min-h-screen bg-background">
      <SEOHead 
        pagePath="/features" 
        title={`Features - AI Pinterest Pin Generator | ${siteName}`}
        description={`Discover all the powerful features of ${siteName}. AI pin generation, bulk creation, smart scheduling, and more for Pinterest growth.`}
      />
      <Navbar />
      <main className="pt-32">
        {/* Hero Section */}
        <section className="relative py-12 md:py-16 overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 right-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
          </div>
          
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-full text-sm font-medium text-primary mb-6">
                <Sparkles className="w-4 h-4" />
                Features
              </div>
              
              {/* Title with gradient */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent">
                  Powerful Tools for
                </span>
                <br />
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Pinterest Growth
                </span>
              </h1>
              
              {/* Description */}
              <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
                Everything you need to create, schedule, and grow on Pinterest. 
                Our AI handles the heavy lifting.
              </p>
              
              {/* Stats row */}
              <div className="flex flex-wrap items-center justify-center gap-8">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-foreground">10x Faster</div>
                    <div className="text-xs text-muted-foreground">Creation speed</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-foreground">300%</div>
                    <div className="text-xs text-muted-foreground">More engagement</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-foreground">5+ Hours</div>
                    <div className="text-xs text-muted-foreground">Saved weekly</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features List */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto space-y-20">
              {features.map((feature, index) => (
                <div 
                  key={feature.title}
                  className={`grid md:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className={index % 2 === 1 ? "md:order-2" : ""}>
                    <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-primary/20">
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold text-foreground mb-4">
                      {feature.title}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {feature.description}
                    </p>
                    <ul className="space-y-3">
                      {feature.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-3">
                          <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-primary" />
                          </div>
                          <span className="text-foreground">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={`rounded-3xl overflow-hidden aspect-square ${
                    index % 2 === 1 ? "md:order-1" : ""
                  }`}>
                    <img 
                      src={featuresHero} 
                      alt={feature.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-20 bg-gradient-to-b from-background to-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Ready to Transform Your Pinterest Strategy?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Join thousands of creators who are growing their Pinterest presence with 
                {siteName}. Start your free trial today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/">
                  <Button className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-semibold px-8 py-6 rounded-xl shadow-lg group">
                    <span>Start Free Trial</span>
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </a>
                <a href="/pricing">
                  <Button variant="outline" className="px-8 py-6 rounded-xl font-semibold">
                    View Pricing
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <FooterNew />
      <BackToTop />
    </div>
  );
};

export default Features;