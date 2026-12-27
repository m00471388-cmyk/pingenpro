import { ArrowRight, Code, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="relative bg-gradient-to-br from-primary via-primary/90 to-accent rounded-3xl p-8 md:p-14 overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-white/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-white/5 rounded-full blur-2xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-white/5 rounded-full blur-3xl rotate-12" />
          </div>

          <div className="relative flex flex-col items-center text-center space-y-6">
            <Badge className="bg-white/15 text-white border-white/20 hover:bg-white/20 gap-1.5 backdrop-blur-sm">
              <Zap className="w-3 h-3" /> API Access Available
            </Badge>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white max-w-2xl leading-tight">
              Build with our API.
              <br />
              <span className="text-white/80">Automate everything.</span>
            </h2>

            <p className="text-white/70 text-base md:text-lg max-w-lg">
              Generate pins programmatically, integrate with your tools, and scale your Pinterest strategy with a simple REST API.
            </p>

            {/* Mini code snippet */}
            <div className="bg-black/20 backdrop-blur-md rounded-xl border border-white/10 px-5 py-3 font-mono text-sm text-white/80 flex items-center gap-3">
              <Code className="w-4 h-4 text-white/50 shrink-0" />
              <span>
                <span className="text-white font-semibold">POST</span>{" "}
                /v1/pins/generate
              </span>
              <span className="text-white/40">→</span>
              <span className="text-green-300">200 OK</span>
            </div>

            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <Link
                to="/api-docs"
                className="group inline-flex items-center gap-2 h-12 px-8 rounded-full bg-white text-primary font-bold text-sm shadow-lg hover:shadow-xl hover:scale-[1.03] active:scale-[0.98] transition-all duration-200"
              >
                Explore API Docs
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/pricing"
                className="inline-flex items-center h-12 px-8 rounded-full border-2 border-white/50 text-white font-bold text-sm hover:bg-white/15 hover:border-white hover:scale-[1.03] active:scale-[0.98] transition-all duration-200"
              >
                View Plans
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
