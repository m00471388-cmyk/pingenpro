import { Palette, Clock, Zap, Layers, AlertTriangle } from "lucide-react";
import aiAssistant from "@/assets/ai-assistant-new.jpg";
import { useHomepageWhy } from "@/hooks/useHomepageContent";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Palette, Clock, Zap, Layers,
};

const WhySection = () => {
  const { data: content } = useHomepageWhy();

  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/10 to-accent/10 rounded-[3rem] -rotate-3" />
              <img 
                src={aiAssistant} 
                alt="Pinterest Growth Challenges" 
                className="relative rounded-[2.5rem] shadow-2xl w-full"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 md:right-8 bg-card rounded-2xl p-5 shadow-xl border border-border/50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">{content?.stat_value || "3+ hrs"}</div>
                  <div className="text-sm text-muted-foreground">{content?.stat_label || "Lost Daily"}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="order-1 lg:order-2">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-700 text-sm font-semibold mb-6">
              <AlertTriangle className="w-4 h-4" />
              {content?.badge || "The Challenge"}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
              {content?.headline || "Pinterest Growth Is Hard"}
              <span className="gradient-text block">{content?.headline_gradient || "Without the Right Tools"}</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              {content?.description || "Pinterest rewards consistency. But most creators struggle with designing pins every day, writing optimized titles, posting at the right time, managing multiple boards, and creating pins in bulk."}
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {(content?.pills || []).map((item, i) => {
                const IconComp = iconMap[item.icon] || Palette;
                return (
                  <div key={i} className="flex items-center gap-3 p-4 bg-muted/50 rounded-xl border border-amber-200/50 hover:-translate-y-0.5 transition-transform">
                    <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                      <IconComp className="w-5 h-5 text-amber-600" />
                    </div>
                    <span className="font-medium text-foreground">{item.text}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhySection;
