import * as LucideIcons from "lucide-react";
import { ArrowRight, CalendarDays, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import plannerPreview from "@/assets/30day-planner-preview.jpg";
import { useHomepageThirtyDay, defaultThirtyDayContent } from "@/hooks/useHomepageContent";

const iconMap: Record<string, LucideIcons.LucideIcon> = {
  FileText: LucideIcons.FileText,
  TrendingUp: LucideIcons.TrendingUp,
  Hash: LucideIcons.Hash,
  CalendarDays: LucideIcons.CalendarDays,
  Sparkles: LucideIcons.Sparkles,
  Zap: LucideIcons.Zap,
  Star: LucideIcons.Star,
  Clock: LucideIcons.Clock,
  Layers: LucideIcons.Layers,
  Target: LucideIcons.Target,
};

const ThirtyDayPlanHighlight = () => {
  const navigate = useNavigate();
  const { data } = useHomepageThirtyDay();
  const content = data || defaultThirtyDayContent;

  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-primary/[0.04] via-background to-primary/[0.02] overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 lg:gap-20 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
              <CalendarDays className="w-4 h-4" />
              {content.badge}
            </span>

            <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-foreground leading-tight mb-5">
              {content.headline}{" "}
              <span className="gradient-text">{content.headline_gradient}</span>
            </h2>

            <p className="text-muted-foreground text-base leading-relaxed mb-8 max-w-md">
              {content.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {content.benefits.map((b) => {
                const Icon = iconMap[b.icon] || LucideIcons.FileText;
                return (
                  <div key={b.text} className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <span className="text-foreground text-sm font-medium">{b.text}</span>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col gap-3">
              <Button
                size="lg"
                className="h-14 px-8 rounded-2xl text-base font-bold bg-primary hover:bg-primary/90 text-primary-foreground shadow-xl shadow-primary/25 gap-2 transition-all hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-primary/30 w-fit"
                onClick={() => navigate("/30-day-plan")}
              >
                {content.cta_text}
                <ArrowRight className="w-4 h-4" />
              </Button>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                {content.trust_signals.map((signal) => (
                  <span key={signal} className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-green-500" />
                    {signal}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent rounded-3xl blur-2xl opacity-60" />
            <div className="relative rounded-2xl overflow-hidden border border-border/40 shadow-2xl bg-card">
              <img
                src={plannerPreview}
                alt="30-day Pinterest content planner showing scheduled pins across a monthly calendar"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
            <div className="absolute -top-4 -right-2 md:-right-4 bg-primary text-primary-foreground px-5 py-2.5 rounded-2xl text-sm font-bold shadow-xl animate-float flex items-center gap-1.5">
              <CalendarDays className="w-4 h-4" />
              {content.floating_badge_text}
            </div>
            <div className="absolute -bottom-3 left-6 bg-card border border-border/50 px-4 py-2 rounded-full shadow-lg text-xs font-medium text-foreground flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              {content.bottom_pill_text}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThirtyDayPlanHighlight;
