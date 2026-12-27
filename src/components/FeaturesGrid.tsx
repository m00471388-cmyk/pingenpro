import { Check, Sparkles } from "lucide-react";
import dashboardMockup from "@/assets/hero-dashboard.jpg";
import { useHomepageFeatures } from "@/hooks/useHomepageContent";

const FeaturesGrid = () => {
  const { data: content } = useHomepageFeatures();

  return (
    <section id="features" className="py-20 md:py-28 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/15">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Content */}
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
              <Sparkles className="w-4 h-4" />
              {content?.badge || "The Solution"}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
              {content?.headline || "A Smarter Way to Create"}
              <span className="gradient-text block">{content?.headline_gradient || "Pinterest Pins"}</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              {content?.description || "Our AI-powered Pinterest pin maker helps you create and schedule pins faster. You focus on ideas. The tool handles the work."}
            </p>

            {/* Feature list */}
            <div className="space-y-4 mb-8">
              {(content?.features || []).map((feature, i) => (
                <div key={i} className="flex items-start gap-3 group">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div>
                    <span className="font-semibold text-foreground">{feature.title}</span>
                    {feature.description && (
                      <span className="text-muted-foreground"> – {feature.description}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Image */}
          <div className="relative">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-[2rem] translate-x-4 translate-y-4" />
              <img 
                src={dashboardMockup} 
                alt="Pinterest Pin Generator Dashboard" 
                className="relative rounded-[2rem] shadow-2xl border border-border/50 w-full"
              />
            </div>
            
            {/* Floating badge */}
            <div className="absolute -top-4 -left-4 bg-card rounded-2xl px-5 py-3 shadow-xl border border-border/50">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm font-medium text-foreground">Live Preview</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
