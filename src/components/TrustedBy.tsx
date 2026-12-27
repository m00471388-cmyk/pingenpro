import templatesShowcase from "@/assets/templates-showcase-new.jpg";
import { Users, PenTool, ShoppingBag, Sparkles, Building2, Briefcase } from "lucide-react";
import { useHomepageUseCases } from "@/hooks/useHomepageContent";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Users, PenTool, ShoppingBag, Sparkles, Building2, Briefcase,
};

const TrustedBy = () => {
  const { data: content } = useHomepageUseCases();

  const useCases = content?.use_cases || [];

  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Image */}
          <div className="relative">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-tr from-accent/10 to-primary/10 rounded-[3rem] rotate-2" />
              <img 
                src={templatesShowcase} 
                alt="Pinterest Content Scheduler Dashboard" 
                className="relative rounded-[2.5rem] shadow-2xl w-full"
              />
            </div>
            <div className="absolute -bottom-6 left-4 md:left-8 bg-card rounded-2xl p-5 shadow-xl border border-border/50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Users className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">{content?.stat_value || "50K+"}</div>
                  <div className="text-sm text-muted-foreground">{content?.stat_label || "Creators"}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div>
            <span className="text-primary font-semibold text-sm tracking-wider uppercase mb-4 block">
              {content?.eyebrow || "Who It's For"}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
              {content?.headline || "Built for Pinterest"}
              <span className="gradient-text block">{content?.headline_gradient || "Creators"}</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              {content?.description || "If Pinterest drives your traffic, this Pinterest content scheduler saves you time."}
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {useCases.map((useCase, i) => {
                const IconComp = iconMap[useCase.icon] || Users;
                return (
                  <div key={i} className="flex items-start gap-4 p-4 bg-muted/50 rounded-2xl hover:bg-muted/80 hover:-translate-y-0.5 transition-all">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <IconComp className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-0.5">{useCase.title}</h4>
                      <p className="text-sm text-muted-foreground">{useCase.desc}</p>
                    </div>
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

export default TrustedBy;
