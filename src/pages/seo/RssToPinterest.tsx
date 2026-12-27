import { Link } from "react-router-dom";
import { ArrowRight, Rss, Zap, RefreshCw, Sparkles, Image, Clock, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";

const RssToPinterest = () => {
  const features = [
    {
      icon: Rss,
      title: "Any RSS Feed",
      description: "Connect WordPress, Medium, Substack, or any blog with an RSS feed"
    },
    {
      icon: RefreshCw,
      title: "Auto-Sync",
      description: "Automatically detect new blog posts and create pins"
    },
    {
      icon: Sparkles,
      title: "AI Titles",
      description: "Generate SEO-optimized Pinterest titles from your content"
    },
    {
      icon: Image,
      title: "Smart Images",
      description: "Extract featured images or generate AI images for pins"
    },
    {
      icon: Clock,
      title: "Scheduled Posting",
      description: "Queue pins to post at optimal times automatically"
    },
    {
      icon: Zap,
      title: "Bulk Processing",
      description: "Create pins for your entire blog archive in minutes"
    }
  ];

  const steps = [
    { step: 1, title: "Paste Your RSS URL", description: "Enter your blog's RSS feed URL (e.g., yourblog.com/feed)" },
    { step: 2, title: "Select Posts", description: "Choose which blog posts to turn into Pinterest pins" },
    { step: 3, title: "Choose Template", description: "Pick a template that matches your brand style" },
    { step: 4, title: "Generate & Schedule", description: "Create pins and schedule them for maximum reach" }
  ];

  return (
    <>
      <SEOHead
        pagePath="/rss-to-pinterest"
        title="RSS to Pinterest | Auto-Create Pins from Blog Posts"
        description="Automatically turn your blog posts into Pinterest pins. Connect your RSS feed and let AI create stunning, SEO-optimized pins from every article you publish."
      />
      <Navbar />
      
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="pt-32 pb-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Rss className="w-4 h-4" />
                Blog Automation
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6">
                RSS to Pinterest Automation
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                Connect your blog's RSS feed and automatically create beautiful Pinterest pins 
                for every new post. Save hours of manual work with smart automation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild className="gap-2">
                  <Link to="/auth">
                    Connect Your Blog <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/pinterest-pin-generator">Try Generator</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">
              How RSS to Pinterest Works
            </h2>
            <div className="space-y-6">
              {steps.map((item) => (
                <div key={item.step} className="flex gap-6 items-start bg-background rounded-xl p-6 border">
                  <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg shrink-0">
                    {item.step}
                  </div>
                  <div className="pt-2">
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-center mb-12">
              Powerful RSS Features
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="bg-muted/30 rounded-xl p-6 border hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Compatible Platforms */}
        <section className="py-16 px-4 bg-primary/5">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">
              Works With Any Blog Platform
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {["WordPress", "Medium", "Substack", "Ghost", "Blogger", "Wix", "Squarespace", "Any RSS"].map((platform) => (
                <div key={platform} className="flex items-center justify-center gap-2 bg-background rounded-lg p-4 border">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span className="font-medium">{platform}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold mb-4">
              Automate Your Pinterest Marketing
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Connect your blog and start creating pins automatically.
            </p>
            <Button size="lg" asChild className="gap-2">
              <Link to="/auth">
                Start Free <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      
      <FooterNew />
    </>
  );
};

export default RssToPinterest;
