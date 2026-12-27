import { Link } from "react-router-dom";
import * as LucideIcons from "lucide-react";
import { useHomepageFreeTools, defaultFreeToolsContent } from "@/hooks/useHomepageContent";

const iconMap: Record<string, LucideIcons.LucideIcon> = {
  Type: LucideIcons.Type,
  FileText: LucideIcons.FileText,
  Hash: LucideIcons.Hash,
  ImageIcon: LucideIcons.ImageIcon,
  Ruler: LucideIcons.Ruler,
  Sparkles: LucideIcons.Sparkles,
  Zap: LucideIcons.Zap,
  Star: LucideIcons.Star,
  Target: LucideIcons.Target,
  Clock: LucideIcons.Clock,
};

const FreeToolsSection = () => {
  const { data } = useHomepageFreeTools();
  const content = data || defaultFreeToolsContent;

  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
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

        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.tools.map((tool) => {
            const Icon = iconMap[tool.icon] || LucideIcons.Type;
            return (
              <Link
                key={tool.href}
                to={tool.href}
                className="group bg-background rounded-2xl border border-border/50 p-6 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{tool.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{tool.description}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FreeToolsSection;
