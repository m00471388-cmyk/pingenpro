import { Search, Calendar, Sparkles, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const bullets = [
  "AI-powered keyword suggestions for your niche",
  "7-day content calendar with daily pin ideas",
  "Search volume & competition insights",
  "One-click pin generation from keywords",
];

const KeywordPlannerSection = () => {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Text */}
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
              <Search className="w-4 h-4" />
              Keyword Research
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
              Find Winning Keywords &{" "}
              <span className="gradient-text">Plan 7 Days of Pins</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Discover high-performing Pinterest keywords, then generate a complete 
              7-day content plan with AI-suggested pin designs for each keyword. 
              Stop guessing — start ranking.
            </p>

            <ul className="space-y-3 mb-8">
              {bullets.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>

            <Link to="/keyword-research">
              <Button className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-semibold px-8 py-6 rounded-xl shadow-lg group">
                Try Keyword Research
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          {/* Right — Visual mockup */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl blur-2xl" />
            <div className="relative bg-background border border-border/50 rounded-3xl p-6 shadow-2xl">
              {/* Mini mockup UI */}
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
                <div className="flex-1 h-6 bg-muted rounded-lg ml-2" />
              </div>

              {/* Search bar mockup */}
              <div className="flex items-center gap-3 bg-muted/50 rounded-xl p-3 mb-4">
                <Search className="w-5 h-5 text-muted-foreground" />
                <span className="text-muted-foreground text-sm">pinterest marketing tips...</span>
              </div>

              {/* Keyword results mockup */}
              <div className="space-y-3 mb-4">
                {["pinterest marketing tips", "how to grow on pinterest", "pinterest SEO strategy"].map((kw, i) => (
                  <div key={kw} className="flex items-center justify-between bg-muted/30 rounded-lg p-3">
                    <span className="text-sm font-medium text-foreground">{kw}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">{[12400, 8200, 5100][i]} vol</span>
                      <div className={`w-2 h-2 rounded-full ${i < 2 ? "bg-primary" : "bg-accent"}`} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Calendar strip mockup */}
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold text-foreground">7-Day Pin Plan</span>
              </div>
              <div className="grid grid-cols-7 gap-1">
                {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                  <div
                    key={`${d}-${i}`}
                    className={`text-center text-xs py-2 rounded-lg font-medium ${
                      i < 5
                        ? "bg-primary/10 text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {d}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KeywordPlannerSection;
