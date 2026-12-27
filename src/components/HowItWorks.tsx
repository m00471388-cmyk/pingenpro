import * as LucideIcons from "lucide-react";
import { useHomepageHowItWorks, defaultHowItWorksContent } from "@/hooks/useHomepageContent";

const iconMap: Record<string, LucideIcons.LucideIcon> = {
  Link2: LucideIcons.Link2,
  Sparkles: LucideIcons.Sparkles,
  Send: LucideIcons.Send,
  Zap: LucideIcons.Zap,
  FileText: LucideIcons.FileText,
  Star: LucideIcons.Star,
  Clock: LucideIcons.Clock,
  Target: LucideIcons.Target,
  Layers: LucideIcons.Layers,
  CalendarDays: LucideIcons.CalendarDays,
};

const HowItWorks = () => {
  const { data } = useHomepageHowItWorks();
  const content = data || defaultHowItWorksContent;

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
            {content.badge}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {content.headline}{" "}
            <span className="gradient-text">{content.headline_gradient}</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {content.description}
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-20 left-[20%] right-[20%] h-0.5 border-t-2 border-dashed border-primary/20" />

            {content.steps.map((step) => {
              const Icon = iconMap[step.icon] || LucideIcons.Link2;
              return (
                <div key={step.number} className="relative text-center group">
                  <div className="relative mx-auto mb-6">
                    <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-background border-2 border-primary rounded-full flex items-center justify-center text-xs font-bold text-primary">
                      {step.number}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
