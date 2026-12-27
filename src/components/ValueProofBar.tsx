import * as LucideIcons from "lucide-react";
import { useHomepageValueProof, defaultValueProofContent } from "@/hooks/useHomepageContent";

const iconMap: Record<string, LucideIcons.LucideIcon> = {
  LayoutTemplate: LucideIcons.LayoutTemplate,
  CalendarDays: LucideIcons.CalendarDays,
  Type: LucideIcons.Type,
  Layers: LucideIcons.Layers,
  Clock: LucideIcons.Clock,
  Zap: LucideIcons.Zap,
  Sparkles: LucideIcons.Sparkles,
  Star: LucideIcons.Star,
  Heart: LucideIcons.Heart,
  Award: LucideIcons.Award,
  Target: LucideIcons.Target,
  TrendingUp: LucideIcons.TrendingUp,
  Ruler: LucideIcons.Ruler,
  Hash: LucideIcons.Hash,
  FileText: LucideIcons.FileText,
  ImageIcon: LucideIcons.ImageIcon,
};

const ValueProofBar = () => {
  const { data } = useHomepageValueProof();
  const content = data || defaultValueProofContent;

  return (
    <section className="py-4 md:py-6 bg-gradient-to-r from-primary/5 via-background to-primary/5 border-y border-border/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-3 md:flex md:items-center md:justify-between gap-2 md:gap-2 md:overflow-x-auto md:scrollbar-hide">
          {content.items.map((stat, i) => {
            const Icon = iconMap[stat.icon] || LucideIcons.LayoutTemplate;
            return (
              <div key={stat.label} className="flex items-center gap-2">
                <div className="flex flex-col md:flex-row items-center gap-1 md:gap-3 px-2 md:px-4 py-2 md:py-2.5 rounded-2xl md:rounded-full bg-background/80 border border-border/40 shadow-sm hover:shadow-md hover:border-primary/40 transition-all duration-300 w-full">
                  <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-3.5 h-3.5 md:w-4 md:h-4 text-primary" />
                  </div>
                  <div className="flex flex-col md:flex-row items-center md:items-baseline gap-0 md:gap-1.5 text-center">
                    <span className="text-xs md:text-sm font-bold text-foreground">{stat.value}</span>
                    <span className="text-[10px] md:text-xs text-muted-foreground whitespace-nowrap">{stat.label}</span>
                  </div>
                </div>
                {i < content.items.length - 1 && (
                  <div className="w-1 h-1 rounded-full bg-primary/30 shrink-0 hidden lg:block" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ValueProofBar;
