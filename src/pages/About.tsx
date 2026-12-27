import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";
import { Button } from "@/components/ui/button";
import BackToTop from "@/components/ui/BackToTop";
import { useSiteBranding } from "@/hooks/useSiteBranding";
import { ArrowRight, Target, Heart, Zap, Users, Sparkles, TrendingUp, Globe } from "lucide-react";
import aboutHero from "@/assets/about-hero.jpg";

const About = () => {
  const { siteName } = useSiteBranding();
  return (
    <div className="min-h-screen bg-background">
      <SEOHead 
        pagePath="/about" 
        title={`About Us - ${siteName} | AI Pinterest Automation`}
        description={`Learn about ${siteName} and our mission to simplify Pinterest content creation. AI-powered platform helping creators and businesses grow.`}
      />
      <Navbar />
      <main className="pt-32">
        {/* Hero Section */}
        <section className="relative py-12 md:py-16 overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 right-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.3)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.3)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
          </div>
          
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-full text-sm font-medium text-primary mb-6">
                <Heart className="w-4 h-4" />
                Our Story
              </div>
              
              {/* Title with gradient */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent">
                  Simplifying Pinterest
                </span>
                <br />
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Content Creation
                </span>
              </h1>
              
              {/* Description */}
              <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                AI-powered platform helping creators, bloggers, and businesses 
                grow on Pinterest without the endless hours of manual work.
              </p>
            </div>
          </div>
        </section>

        {/* Hero Image */}
        <section className="pb-8">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <img 
                src={aboutHero} 
                alt="Team creating Pinterest content" 
                className="w-full rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </section>

        {/* About the Tool */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-6">
                    About the Tool
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {siteName} is a comprehensive Pinterest automation platform designed to help 
                    content creators streamline their Pinterest marketing workflow.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Our AI-powered tools generate stunning pin designs, write SEO-optimized titles and 
                    descriptions, and schedule your content for maximum visibility—all from one intuitive dashboard.
                  </p>
                </div>
                
                {/* Decorative illustration grid */}
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl blur-2xl" />
                  <div className="relative grid grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-2xl p-6 text-center backdrop-blur-sm">
                      <div className="text-3xl font-bold text-primary mb-2">10M+</div>
                      <div className="text-sm text-muted-foreground">Pins Created</div>
                    </div>
                    <div className="bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20 rounded-2xl p-6 text-center backdrop-blur-sm">
                      <div className="text-3xl font-bold text-accent mb-2">50K+</div>
                      <div className="text-sm text-muted-foreground">Active Users</div>
                    </div>
                    <div className="bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/20 rounded-2xl p-6 text-center backdrop-blur-sm">
                      <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">120+</div>
                      <div className="text-sm text-muted-foreground">Countries</div>
                    </div>
                    <div className="bg-gradient-to-br from-amber-500/10 to-amber-500/5 border border-amber-500/20 rounded-2xl p-6 text-center backdrop-blur-sm">
                      <div className="text-3xl font-bold text-amber-600 dark:text-amber-400 mb-2">4.9★</div>
                      <div className="text-sm text-muted-foreground">User Rating</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16 md:py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-background rounded-2xl p-8 shadow-lg border border-border/50 hover:shadow-xl transition-shadow">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center mb-6">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">Our Mission</h3>
                  <p className="text-muted-foreground">
                    Help bloggers, marketers, and businesses grow on Pinterest using simple, 
                    AI-powered automation tools.
                  </p>
                </div>
                <div className="bg-background rounded-2xl p-8 shadow-lg border border-border/50 hover:shadow-xl transition-shadow">
                  <div className="w-12 h-12 bg-gradient-to-br from-accent/20 to-accent/10 rounded-xl flex items-center justify-center mb-6">
                    <Heart className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">Our Values</h3>
                  <p className="text-muted-foreground">
                    We believe in simplicity, efficiency, and empowering creators to focus on 
                    what they do best—creating amazing content.
                  </p>
                </div>
                <div className="bg-background rounded-2xl p-8 shadow-lg border border-border/50 hover:shadow-xl transition-shadow">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-green-500/10 rounded-xl flex items-center justify-center mb-6">
                    <Zap className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">Our Vision</h3>
                  <p className="text-muted-foreground">
                    To become the leading Pinterest automation platform, helping millions of 
                    creators achieve consistent growth.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Highlight */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">
                  Why Creators Love Us
                </h2>
                <p className="text-muted-foreground max-w-xl mx-auto">
                  Join thousands of content creators who trust our platform to grow their Pinterest presence.
                </p>
              </div>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { icon: Sparkles, label: "AI-Powered", desc: "Smart content generation" },
                  { icon: TrendingUp, label: "Analytics", desc: "Track your growth" },
                  { icon: Globe, label: "Global Reach", desc: "Works worldwide" },
                  { icon: Users, label: "Community", desc: "Active support" },
                ].map((item, i) => (
                  <div key={i} className="text-center p-6 rounded-2xl bg-muted/50 hover:bg-muted transition-colors">
                    <div className="w-12 h-12 mx-auto bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-1">{item.label}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-20 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Why Choose {siteName}?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                We built this tool for creators who want consistent Pinterest growth without 
                spending hours every day on manual tasks. Our AI handles the heavy lifting so 
                you can focus on creating great content.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/">
                  <Button className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-semibold px-8 py-6 rounded-xl shadow-lg group">
                    <span>Start Creating Pins</span>
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </a>
                <a href="/features">
                  <Button variant="outline" className="px-8 py-6 rounded-xl font-semibold">
                    Explore Features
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

export default About;