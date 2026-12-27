import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, TrendingUp, Target, Lightbulb, Download, Wand2, BarChart3, Flame, Leaf, Sparkles, Hash, ChevronDown, ChevronUp, Check, RefreshCw } from "lucide-react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/hooks/use-toast";
import { handleError, showSuccess } from "@/lib/errorHandler";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import { SEOHead } from "@/components/seo/SEOHead";

interface KeywordResult {
  keyword: string;
  intent: "informational" | "how-to" | "listicle" | "product" | "inspirational";
  competition: "low" | "medium" | "high";
  pin_idea: string;
  estimated_volume?: string;
  trend?: "rising" | "evergreen" | "seasonal" | "declining";
}

interface PinIdea {
  title: string;
  description: string;
  hashtags: string[];
  pin_type: string;
}

interface ResearchResult {
  keywords: KeywordResult[];
  summary: string;
  recommended_pins_per_week: number;
  best_pin_types: string[];
}

const intentConfig: Record<string, { label: string; color: string }> = {
  "informational": { label: "Info", color: "bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/20" },
  "how-to": { label: "How-to", color: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20" },
  "listicle": { label: "List", color: "bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/20" },
  "product": { label: "Product", color: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20" },
  "inspirational": { label: "Inspo", color: "bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/20" },
};

const competitionConfig: Record<string, { color: string; barColor: string; width: number }> = {
  "low": { color: "text-emerald-600 dark:text-emerald-400", barColor: "bg-emerald-500", width: 25 },
  "medium": { color: "text-amber-600 dark:text-amber-400", barColor: "bg-amber-500", width: 55 },
  "high": { color: "text-red-600 dark:text-red-400", barColor: "bg-red-500", width: 85 },
};

const trendIcons: Record<string, React.ReactNode> = {
  "rising": <Flame className="h-3.5 w-3.5 text-orange-500" />,
  "evergreen": <Leaf className="h-3.5 w-3.5 text-emerald-500" />,
  "seasonal": <BarChart3 className="h-3.5 w-3.5 text-sky-500" />,
  "declining": <TrendingUp className="h-3.5 w-3.5 text-muted-foreground rotate-180" />,
};

const SUGGESTED = [
  "healthy recipes", "home decor ideas", "travel tips", "fashion outfit",
  "DIY crafts", "skincare routine", "wedding planning", "meal prep",
  "productivity hacks", "gift ideas",
];


// Animated count-up component
const CountUp = ({ target, active }: { target: number; active: boolean }) => {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) { setValue(0); return; }
    const duration = 1000;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setValue(Math.round(progress * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [active, target]);
  return <div className="text-2xl font-black text-foreground">{value}</div>;
};

export default function KeywordResearch() {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState("");
  const [niche, setNiche] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ResearchResult | null>(null);
  const [intentFilter, setIntentFilter] = useState("all");
  const [compFilter, setCompFilter] = useState("all");
  const [expandedRow, setExpandedRow] = useState<number | null>(null);
  const [generatingPins, setGeneratingPins] = useState<string | null>(null);
  const [generatedPins, setGeneratedPins] = useState<Record<string, PinIdea[]>>({});
  const [showResults, setShowResults] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleSearch = async (searchKeyword?: string) => {
    const kw = searchKeyword || keyword;
    if (!kw.trim()) {
      toast({ title: "Enter a keyword", description: "Please enter a seed keyword to research.", variant: "warning" as any });
      return;
    }
    if (searchKeyword) setKeyword(searchKeyword);
    setIsLoading(true);
    setResult(null);
    setGeneratedPins({});
    try {
      const { data, error } = await supabase.functions.invoke("keyword-research", {
        body: { keyword: kw.trim(), niche: niche.trim() || undefined },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      setResult(data);
      setShowResults(false);
      setTimeout(() => {
        setShowResults(true);
        setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 200);
      }, 100);
      showSuccess("Research Complete!", `Found ${data.keywords?.length || 0} keyword ideas.`);
    } catch (err: unknown) {
      handleError(err, { context: "Keyword Research" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGeneratePins = async (kw: string) => {
    setGeneratingPins(kw);
    try {
      const { data, error } = await supabase.functions.invoke("keyword-research", {
        body: { keyword: kw, niche: niche.trim() || undefined, action: "generate_pins" },
      });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      setGeneratedPins((prev) => ({ ...prev, [kw]: data.pins || [] }));
      showSuccess("Pins Generated!", `${data.pins?.length || 0} pin ideas created.`);
    } catch (err: unknown) {
      handleError(err, { context: "Pin Generation" });
    } finally {
      setGeneratingPins(null);
    }
  };

  const filtered = result?.keywords?.filter((k) => {
    const im = intentFilter === "all" || k.intent === intentFilter;
    const cm = compFilter === "all" || k.competition === compFilter;
    return im && cm;
  }) || [];

  const exportCSV = () => {
    if (!result?.keywords) return;
    const header = "Keyword,Intent,Competition,Volume (Est.),Trend,Pin Idea\n";
    const rows = result.keywords
      .map((k) => `"${k.keyword}","${k.intent}","${k.competition}","${k.estimated_volume || "N/A"}","${k.trend || "N/A"}","${k.pin_idea}"`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `keywords-${keyword.replace(/\s+/g, "-")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const lowCount = result?.keywords.filter((k) => k.competition === "low").length || 0;

  return (
    <>
      <SEOHead
        title="Pinterest Keyword Research Tool | AI-Powered"
        description="Find high-performing Pinterest keywords with AI-powered research. Get keyword ideas, competition analysis, and pin suggestions."
      />
      <Navbar />
      <main className="min-h-screen bg-background">
        {/* ═══ HERO / SEARCH ═══ */}
        <section className="landing-hero min-h-[55vh] flex items-center justify-center relative pt-40 pb-24 px-4">
          <div className="floating-blob w-72 h-72 bg-primary/8 top-10 -left-20" />
          <div className="floating-blob w-56 h-56 bg-accent/6 bottom-10 -right-16" style={{ animationDelay: '-4s' }} />

          <div className="container max-w-2xl mx-auto text-center relative z-10">
            {/* Decorative icon */}
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center mx-auto mb-6 shadow-lg border border-primary/10">
              <Search className="h-7 w-7 text-primary" />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tight mb-4 leading-[1.1]">
              Pinterest <span className="gradient-text">Keyword Research</span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground mb-8 max-w-lg mx-auto leading-relaxed">
              AI-powered keyword discovery with volume estimates, competition data, and pin ideas.
            </p>

            {/* Search bar with integrated niche */}
             <div className="glass-card p-3 sm:p-4 max-w-xl mx-auto shadow-xl border border-primary/10">
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Enter a seed keyword…"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                    className="h-11 sm:h-12 pl-9 text-sm sm:text-base rounded-xl border-0 bg-muted/30 focus-visible:ring-primary/30"
                  />
                </div>
                <Button
                  onClick={() => handleSearch()}
                  disabled={isLoading}
                  className="h-11 sm:h-12 px-6 rounded-xl font-semibold gap-2 shimmer-btn btn-primary w-full sm:w-auto"
                >
                  <Sparkles className="h-4 w-4" />
                  Research
                </Button>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <span className="text-[11px] text-muted-foreground whitespace-nowrap">Niche:</span>
                <Input
                  placeholder="Optional (e.g., food blog)"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  className="h-7 flex-1 sm:w-44 sm:flex-none text-xs rounded-lg border bg-background"
                />
              </div>
            </div>

            {/* Quick stats */}
            <div className="flex items-center justify-center gap-6 mt-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><Target className="h-3.5 w-3.5 text-primary" /> 30+ Keywords</span>
              <span className="flex items-center gap-1.5"><BarChart3 className="h-3.5 w-3.5 text-primary" /> Volume Data</span>
              <span className="flex items-center gap-1.5"><Lightbulb className="h-3.5 w-3.5 text-primary" /> Pin Ideas</span>
            </div>

            {/* Suggested keywords */}
            {!result && !isLoading && (
              <div className="flex flex-wrap justify-center gap-2 mt-8">
                {SUGGESTED.map((kw) => (
                  <button
                    key={kw}
                    onClick={() => handleSearch(kw)}
                    className="px-4 py-2 text-xs font-medium rounded-full bg-card/80 backdrop-blur-sm border border-border/50 hover:border-primary/30 hover:bg-primary/5 hover:text-primary transition-all duration-200 text-foreground shadow-sm"
                  >
                    {kw}
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ═══ SIMPLE LOADER ═══ */}
        {isLoading && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/70 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-5">
              <BrandIcon size="lg" className="animate-pulse" />
              <p className="text-sm font-medium text-foreground">Researching keywords…</p>
              <div className="h-1 w-48 bg-muted rounded-full overflow-hidden">
                <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-primary to-accent animate-[shimmer-slide_1.5s_ease-in-out_infinite]" />
              </div>
            </div>
          </div>
        )}

        {/* ═══ RESULTS ═══ */}
        <div ref={resultsRef} className="container max-w-5xl mx-auto px-4 pb-16 scroll-mt-24">
          {result && (
            <div className={`space-y-6 mt-8 transition-all duration-700 ${showResults ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              {/* Stats Dashboard */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: Target, value: result.keywords.length, label: "Keywords", color: "from-primary/10 to-primary/5" },
                  { icon: TrendingUp, value: result.recommended_pins_per_week, label: "Pins/Week", color: "from-emerald-500/10 to-emerald-500/5" },
                  { icon: Lightbulb, value: lowCount, label: "Low Comp.", color: "from-violet-500/10 to-violet-500/5" },
                  { icon: BarChart3, value: result.best_pin_types.length, label: "Pin Types", color: "from-amber-500/10 to-amber-500/5" },
                ].map((stat, i) => (
                  <div key={i} className="glass-card p-5 text-center" style={{ animation: showResults ? `fade-in 0.5s ease-out ${i * 100}ms both` : "none" }}>
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-2`}>
                      <stat.icon className="h-5 w-5 text-primary" />
                    </div>
                    <CountUp target={stat.value} active={showResults} />
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* AI Summary */}
              <div className="bg-card rounded-2xl border-l-4 border-l-primary border p-5">
                <p className="text-sm text-muted-foreground leading-relaxed">{result.summary}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {result.best_pin_types.map((t) => (
                    <span key={t} className="px-3 py-1 rounded-full text-[11px] font-medium bg-gradient-to-r from-primary/10 to-accent/10 text-primary border border-primary/10">{t}</span>
                  ))}
                </div>
              </div>

              {/* Filter Bar + Export */}
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 sticky top-20 z-30 bg-background/90 backdrop-blur-sm py-3 -mx-4 px-4 border-b border-border/50 overflow-x-auto">
                <span className="text-xs font-medium text-muted-foreground">Intent:</span>
                {["all", "how-to", "listicle", "informational", "product", "inspirational"].map((v) => (
                  <button key={v} onClick={() => setIntentFilter(v)} className={`px-3 py-1.5 text-[11px] font-medium rounded-full border transition-all capitalize ${
                    intentFilter === v ? "bg-primary/10 text-primary border-primary/30 shadow-sm" : "bg-background text-muted-foreground border-border hover:bg-muted"
                  }`}>
                    {v === "all" ? "All" : intentConfig[v]?.label || v}
                  </button>
                ))}
                <span className="text-xs font-medium text-muted-foreground ml-2">Comp:</span>
                {["all", "low", "medium", "high"].map((v) => (
                  <button key={v} onClick={() => setCompFilter(v)} className={`px-3 py-1.5 text-[11px] font-medium rounded-full border transition-all capitalize ${
                    compFilter === v ? "bg-primary/10 text-primary border-primary/30 shadow-sm" : "bg-background text-muted-foreground border-border hover:bg-muted"
                  }`}>
                    {v === "all" ? "All" : v}
                  </button>
                ))}
                <div className="ml-auto">
                  <Button variant="outline" size="sm" onClick={exportCSV} className="gap-1.5 text-xs">
                    <Download className="h-3.5 w-3.5" /> Export CSV
                  </Button>
                </div>
              </div>

              {/* Keyword Cards Grid */}
              {filtered.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-10">No keywords match your filters.</p>
              )}

              <div className="grid md:grid-cols-2 gap-4">
                {filtered.map((k, i) => {
                  const comp = competitionConfig[k.competition];
                  const intent = intentConfig[k.intent];
                  const isExpanded = expandedRow === i;

                  return (
                    <div key={i} className={`kw-card shadow-lg hover:shadow-xl border-primary/5 hover:border-primary/20 ${isExpanded ? "ring-1 ring-primary/20" : ""}`} style={{ animation: showResults ? `fade-in 0.4s ease-out ${(i * 80) + 300}ms both` : "none" }} onClick={() => setExpandedRow(isExpanded ? null : i)}>
                      {/* Intent badge top-right */}
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="font-bold text-foreground">{k.keyword}</h3>
                        <span className={`text-[10px] font-medium px-2.5 py-1 rounded-full border shrink-0 ${intent?.color || ""}`}>
                          {intent?.label || k.intent}
                        </span>
                      </div>

                      {/* Metrics row */}
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-sm text-muted-foreground bg-muted px-2 py-0.5 rounded-full font-mono">
                          Vol: {k.estimated_volume || "—"}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${comp.barColor}`} style={{ width: `${comp.width}%` }} />
                          </div>
                          <span className={`text-[10px] font-medium capitalize ${comp.color}`}>{k.competition}</span>
                        </div>
                        {k.trend && (
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            {trendIcons[k.trend]} {k.trend}
                          </span>
                        )}
                      </div>

                      {/* Pin idea always visible */}
                      <div className="flex items-start gap-2 mb-4">
                        <Lightbulb className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0" />
                        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">{k.pin_idea}</p>
                      </div>

                      {/* Action */}
                      <div className="flex items-center justify-between" onClick={(e) => e.stopPropagation()}>
                        <Button
                          variant="default"
                          size="sm"
                          className="h-8 px-4 text-xs gap-1.5 rounded-lg shimmer-btn"
                          onClick={() => navigate(`/30-day-plan?keyword=${encodeURIComponent(k.keyword)}&volume=${encodeURIComponent(k.estimated_volume || '')}&competition=${encodeURIComponent(k.competition)}&niche=${encodeURIComponent(niche)}`)}
                        >
                          <Wand2 className="h-3 w-3" /> Generate Pins
                        </Button>
                        <button className="text-muted-foreground/50 hover:text-foreground transition-colors">
                          {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                        </button>
                      </div>

                      {/* Expanded: Generated pins */}
                      {isExpanded && (
                        <div className="mt-4 pt-4 border-t space-y-3" onClick={(e) => e.stopPropagation()}>
                          {!generatedPins[k.keyword] && (
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-7 text-xs gap-1"
                              disabled={generatingPins === k.keyword}
                              onClick={() => handleGeneratePins(k.keyword)}
                            >
                              {generatingPins === k.keyword ? (
                                <><RefreshCw className="h-3 w-3 animate-spin" /> Generating...</>
                              ) : (
                                <><Sparkles className="h-3 w-3" /> Generate Pin Ideas</>
                              )}
                            </Button>
                          )}
                          {generatedPins[k.keyword] && (
                            <div className="grid grid-cols-1 gap-2">
                              {generatedPins[k.keyword].map((pin, j) => (
                                <div key={j} className="p-3 rounded-xl bg-muted/30 border space-y-1.5">
                                  <div className="flex items-start justify-between gap-2">
                                    <p className="text-xs font-medium leading-snug">{pin.title}</p>
                                    <Badge variant="secondary" className="text-[9px] flex-shrink-0">{pin.pin_type}</Badge>
                                  </div>
                                  <p className="text-[11px] text-muted-foreground">{pin.description}</p>
                                  <div className="flex flex-wrap gap-1">
                                    {pin.hashtags.slice(0, 5).map((tag, ti) => (
                                      <span key={ti} className="text-[10px] text-primary">#{tag}</span>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ═══ EMPTY STATE ═══ */}
          {!result && !isLoading && (
            <div className="text-center py-20">
              {/* Decorative magnifying glass */}
              <div className="relative inline-block mb-8">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/10 to-accent/5 flex items-center justify-center">
                  <Search className="h-10 w-10 text-primary/40" />
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <Sparkles className="w-3 h-3 text-primary" />
                </div>
                <div className="absolute -bottom-1 -left-2 w-4 h-4 rounded-full bg-accent/10" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-2 text-foreground">Discover Pinterest Keywords</h3>
              <p className="text-base text-muted-foreground max-w-sm mx-auto mb-10">
                Enter a seed keyword above to get AI-powered keyword ideas with volume estimates, competition analysis, and pin suggestions.
              </p>
              {/* Feature cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto stagger-enter">
                {[
                  { icon: Target, title: "AI Discovery", desc: "30+ keyword ideas per search" },
                  { icon: BarChart3, title: "Volume Data", desc: "Estimated search volumes" },
                  { icon: Wand2, title: "Pin Ideas", desc: "Ready-to-use pin concepts" },
                ].map((feat, i) => (
                  <div key={i} className="bg-card rounded-2xl p-4 border hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mx-auto mb-3">
                      <feat.icon className="h-5 w-5 text-primary" />
                    </div>
                    <h4 className="text-sm font-bold text-foreground mb-1">{feat.title}</h4>
                    <p className="text-xs text-muted-foreground">{feat.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <FooterNew />
    </>
  );
}
