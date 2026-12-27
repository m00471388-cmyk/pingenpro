import { Link } from "react-router-dom";
import { ArrowRight, Layers, Zap, Clock, Download, Sparkles, BarChart3, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";

const BulkPinterestPins = () => {
  const features = [
    {
      icon: Layers,
      title: "Create 100+ Pins at Once",
      description: "Upload multiple articles or connect your RSS feed to generate pins in bulk"
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "AI processes your content and creates pins in seconds, not hours"
    },
    {
      icon: Sparkles,
      title: "Unique Variations",
      description: "Each pin gets unique titles and descriptions for maximum reach"
    },
    {
      icon: Clock,
      title: "Bulk Scheduling",
      description: "Schedule all your pins at once with smart time distribution"
    },
    {
      icon: Download,
      title: "Batch Export",
      description: "Download all pins as a ZIP file or export directly to Pinterest"
    },
    {
      icon: BarChart3,
      title: "Performance Tracking",
      description: "See which pins perform best and optimize your strategy"
    }
  ];

  return (
    <>
      <SEOHead
        pagePath="/bulk-pinterest-pins"
        title="Bulk Pinterest Pin Generator | Create 100+ Pins at Once"
        description="Create hundreds of Pinterest pins in minutes with our bulk pin generator. Perfect for marketers, agencies, and content creators who need pins at scale."
      />
      <Navbar />
      
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="pt-32 pb-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Layers className="w-4 h-4" />
                Pro Feature
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6">
                Bulk Pinterest Pin Generator
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                Create hundreds of Pinterest pins in minutes, not hours. 
                Perfect for content creators, marketers, and agencies who work at scale.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild className="gap-2">
                  <Link to="/pricing">
                    View Pro Plans <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/pinterest-pin-generator">Try Free Version</Link>
                </Button>
              </div>
            </div>

            {/* Comparison */}
            <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
              <div className="bg-muted/30 rounded-xl p-6 border">
                <h3 className="font-semibold text-lg mb-4 text-muted-foreground">Without Bulk Generator</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500">✗</span>
                    <span className="text-muted-foreground">5-10 minutes per pin</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500">✗</span>
                    <span className="text-muted-foreground">Manual title writing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500">✗</span>
                    <span className="text-muted-foreground">One-by-one scheduling</span>
                  </li>
                </ul>
              </div>
              <div className="bg-primary/10 rounded-xl p-6 border border-primary/30">
                <h3 className="font-semibold text-lg mb-4">With Bulk Generator</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                    <span>100 pins in 5 minutes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                    <span>AI-generated SEO titles</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                    <span>Bulk scheduling & export</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-center mb-12">
              Bulk Generation Features
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="bg-background rounded-xl p-6 border hover:shadow-lg transition-shadow">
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

        {/* Use Cases */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">
              Who Uses Bulk Generation?
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Content creators with large archives",
                "Marketing agencies managing multiple clients",
                "E-commerce stores with product catalogs",
                "Bloggers repurposing old content",
                "Social media managers",
                "Affiliate marketers"
              ].map((useCase, index) => (
                <div key={index} className="flex items-center gap-3 bg-muted/30 rounded-lg p-4">
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                  <span>{useCase}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-primary/5">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Scale Your Pinterest Marketing?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Upgrade to Pro and unlock bulk pin generation.
            </p>
            <Button size="lg" asChild className="gap-2">
              <Link to="/pricing">
                View Pricing <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      
      <FooterNew />
    </>
  );
};

export default BulkPinterestPins;
