import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Copy, CheckCircle2, RefreshCw, HelpCircle, Type, Target, TrendingUp, Zap, Crown, LogIn, FileText, Hash, Image, Star, MousePointerClick, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useFreeToolLimits } from "@/hooks/useFreeToolLimits";
import { PinResultCard } from "@/components/tools/PinResultCard";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";
import StructuredData from "@/components/seo/StructuredData";
import { buildWebApplication } from "@/lib/structuredData";
const PinterestTitleGenerator = () => {
  const [input, setInput] = useState("");
  const [titles, setTitles] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  
  const { canUse, usageCount, limit, isUnlimited, incrementUsage, isLoading, userType } = useFreeToolLimits("title_generator");

  const generateTitles = async () => {
    if (!input.trim()) {
      toast({ title: "Please enter some content", variant: "destructive" });
      return;
    }
    if (!canUse) {
      toast({ title: "Daily limit reached", description: userType === "guest" ? "Sign up for 10 free uses per day" : "Upgrade to Pro for unlimited access", variant: "destructive" });
      return;
    }
    setIsGenerating(true);
    setTitles([]);
    try {
      const titlePromises = Array.from({ length: 5 }, (_, i) => 
        supabase.functions.invoke("ai-generate", {
          body: { type: "title", content: `${input}\n\nVariation ${i + 1} of 5 - make this unique from others`, maxLength: 60, seoLevel: 'high' },
        })
      );
      const results = await Promise.all(titlePromises);
      const generatedTitles = results.map(r => r.data?.content).filter(Boolean).map(t => t.replace(/^["']|["']$/g, '').trim());
      if (generatedTitles.length > 0) {
        setTitles(generatedTitles);
        await incrementUsage();
        toast({ title: "Titles generated!", description: `${generatedTitles.length} Pinterest-optimized titles ready.` });
        setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
      } else { throw new Error("No titles generated"); }
    } catch (error: unknown) {
      console.error("Title generation error:", error);
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      if (errorMessage.includes("RATE_LIMIT") || errorMessage.includes("429")) {
        toast({ title: "Too many requests", description: "Please wait a moment and try again.", variant: "destructive" });
      } else {
        toast({ title: "Generation failed", description: "Please try again in a moment.", variant: "destructive" });
      }
    } finally { setIsGenerating(false); }
  };

  const copyTitle = (title: string) => {
    navigator.clipboard.writeText(title);
    toast({ title: "Copied to clipboard!" });
  };

  const titleFormulas = [
    { formula: "How to [Result] in [Timeframe]", example: "How to Grow Your Pinterest Following in 30 Days" },
    { formula: "[Number] [Adjective] Ways to [Action]", example: "15 Easy Ways to Organize Your Kitchen" },
    { formula: "The Ultimate Guide to [Topic]", example: "The Ultimate Guide to Pinterest Marketing" },
    { formula: "[Result] Without [Pain Point]", example: "Lose Weight Without Counting Calories" },
    { formula: "[Number] [Topic] Ideas for [Audience]", example: "25 Dinner Ideas for Busy Moms" }
  ];

  const faqs = [
    { question: "How long should a Pinterest title be?", answer: "Pinterest titles should be 60-100 characters for optimal display. The first 30-40 characters are most important as they appear in the feed." },
    { question: "Are generated titles SEO-friendly?", answer: "Yes! Our AI is trained on Pinterest's search algorithm to generate titles that include relevant keywords naturally." },
    { question: "How many free titles can I generate?", answer: "Guests get 3 free generations per day. Signed-in users get 10 free generations per day. Pro users have unlimited access." },
    { question: "Can I reuse generated titles?", answer: "Absolutely! All generated titles are yours to use however you like." },
    { question: "Does the title affect Pinterest ranking?", answer: "Yes, significantly! Pinterest's algorithm uses your title to understand what your pin is about and who to show it to." }
  ];

  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } })) };

  return (
    <>
      <SEOHead pagePath="/pinterest-title-generator" title="Free Pinterest Title Generator | AI-Powered Pin Titles" description="Generate click-worthy Pinterest titles with AI. Create SEO-optimized, engaging titles that get more clicks and saves. Free tool with instant results." />
      <StructuredData data={buildWebApplication({ name: "Pinterest Title Generator", description: "Generate click-worthy Pinterest titles with AI. Free tool with instant results.", url: `${window.location.origin}/pinterest-title-generator`, category: "UtilityApplication" })} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />
      
      <main className="min-h-screen bg-background">
        {/* ═══ IMMERSIVE HERO ═══ */}
        <section className="landing-hero min-h-[50vh] md:min-h-[70vh] flex items-center justify-center relative pt-40 md:pt-44 pb-24 md:pb-32 px-4">
          {/* Decorative floating elements */}
          <div className="floating-blob w-72 h-72 bg-primary/10 top-20 -left-20 hidden md:block" />
          <div className="floating-blob w-56 h-56 bg-accent/8 bottom-20 -right-10 hidden md:block" style={{ animationDelay: '-3s' }} />
          
          {/* Floating pin card mockups */}
          <div className="hidden lg:block absolute left-[4%] top-[28%] w-44 h-60 bg-card rounded-3xl border border-border/60 shadow-2xl rotate-[-8deg] opacity-70 hover:opacity-95 hover:scale-105 transition-all duration-500 animate-float overflow-hidden group">
            <div className="h-36 bg-gradient-to-br from-primary/20 via-accent/10 to-primary/5 flex items-center justify-center relative">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,hsl(var(--primary)/0.15),transparent_60%)]" />
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/25 to-accent/15 flex items-center justify-center backdrop-blur-sm border border-white/20">
                <Type className="w-7 h-7 text-primary/50 group-hover:text-primary/70 transition-colors" />
              </div>
            </div>
            <div className="p-4 space-y-2.5">
              <div className="h-3 bg-gradient-to-r from-primary/20 to-primary/5 rounded-full w-full" />
              <div className="h-2.5 bg-primary/10 rounded-full w-4/5" />
              <div className="h-2 bg-muted rounded-full w-3/5" />
              <div className="flex items-center gap-1.5 mt-3 pt-2 border-t border-border/40">
                <div className="w-4 h-4 rounded-full bg-gradient-to-br from-primary/30 to-accent/20" />
                <div className="h-1.5 bg-muted rounded-full w-12" />
                <Star className="w-3 h-3 text-amber-400/60 ml-auto" />
              </div>
            </div>
          </div>

          <div className="hidden lg:block absolute right-[4%] top-[22%] w-40 h-56 bg-card rounded-3xl border border-border/60 shadow-2xl rotate-[6deg] opacity-60 hover:opacity-90 hover:scale-105 transition-all duration-500 animate-float-delayed overflow-hidden group">
            <div className="h-32 bg-gradient-to-br from-accent/20 via-primary/10 to-accent/5 flex items-center justify-center relative">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,hsl(var(--accent)/0.15),transparent_60%)]" />
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/25 to-primary/15 flex items-center justify-center backdrop-blur-sm border border-white/20">
                <Eye className="w-6 h-6 text-primary/40 group-hover:text-primary/60 transition-colors" />
              </div>
            </div>
            <div className="p-3.5 space-y-2">
              <div className="h-2.5 bg-gradient-to-r from-accent/20 to-accent/5 rounded-full w-full" />
              <div className="h-2 bg-primary/10 rounded-full w-3/4" />
              <div className="h-2 bg-muted rounded-full w-1/2" />
              <div className="flex items-center gap-1.5 mt-2.5 pt-2 border-t border-border/40">
                <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-accent/30 to-primary/20" />
                <div className="h-1.5 bg-muted rounded-full w-10" />
                <TrendingUp className="w-3 h-3 text-emerald-400/60 ml-auto" />
              </div>
            </div>
          </div>

          <div className="container mx-auto max-w-3xl text-center relative z-10">
            <div className="flex items-center justify-center gap-2 md:gap-3 mb-6 md:mb-8 flex-wrap">
              {["50K+ titles generated", "4.9 ★ rating", "Free forever"].map((badge, i) => (
                <span key={i} className="px-2.5 md:px-3 py-1 md:py-1.5 rounded-full bg-card/80 backdrop-blur-sm text-[11px] md:text-xs font-medium text-foreground border border-border/50 shadow-sm">{badge}</span>
              ))}
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-7xl font-black mb-4 md:mb-6 text-foreground tracking-tight leading-[1.1]">
              Pinterest Title<br /><span className="gradient-text">Generator</span>
            </h1>
            <p className="text-base md:text-xl text-muted-foreground mb-6 md:mb-8 max-w-xl mx-auto leading-relaxed px-2">
              Generate 5 click-worthy, SEO-optimized titles instantly. Download each as a ready-to-post 1000×1500 pin.
            </p>
            <div className="flex items-center justify-center gap-4 md:gap-6 text-xs md:text-sm text-muted-foreground flex-wrap">
              <span className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-primary" /> Instant AI</span>
              <span className="flex items-center gap-1.5"><Target className="w-4 h-4 text-primary" /> SEO Optimized</span>
              <span className="flex items-center gap-1.5"><TrendingUp className="w-4 h-4 text-primary" /> 2-3x More Clicks</span>
            </div>
          </div>
        </section>

        {/* ═══ FLOATING TOOL CARD — overlaps hero ═══ */}
        <section className="px-4 -mt-16 md:-mt-20 relative z-20 pb-12">
          <div className="container mx-auto max-w-2xl">
            <div className="tool-input-card p-5 md:p-8">
              <label className="block text-sm font-semibold text-foreground mb-3">What's your pin about?</label>
              <Textarea
                placeholder="e.g., 10 Easy Dinner Recipes for Busy Weeknights"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="min-h-[130px] mb-2 rounded-xl border-input text-base resize-none focus-visible:ring-primary bg-muted/30"
              />
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs text-muted-foreground">{input.length} characters</span>
                <div className="text-sm text-muted-foreground">
                  {isUnlimited ? (
                    <span className="flex items-center gap-1 text-primary"><Crown className="w-4 h-4" /> Unlimited</span>
                  ) : (
                    <span className="px-2.5 py-1 rounded-lg bg-muted text-xs font-medium">{usageCount}/{limit} today</span>
                  )}
                </div>
              </div>
              <Button onClick={generateTitles} disabled={isGenerating || isLoading || !canUse} size="lg" className="w-full gap-2 btn-primary text-base h-12 shimmer-btn">
                {isGenerating ? (<><RefreshCw className="w-4 h-4 animate-spin" /> Generating...</>) : (<><Sparkles className="w-4 h-4" /> Generate 5 Titles</>)}
              </Button>
            </div>

            {/* Results Gallery */}
            <div ref={resultRef} className="scroll-mt-24">
              {titles.length > 0 && (
                <div className="mt-10 result-enter">
                  <h2 className="text-xl font-bold text-foreground mb-5 flex items-center gap-2">
                    <Type className="w-5 h-5 text-primary" /> Generated Titles — Hover to Download
                  </h2>
                  <div className="masonry">
                    {titles.map((title, index) => (
                      <PinResultCard key={index} text={title} index={index} type="title" onCopy={copyTitle} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Upgrade CTA */}
            {!canUse && (
              <div className="mt-8 bg-card rounded-2xl p-6 text-center border border-primary/20 shadow-sm">
                {userType === "guest" ? (
                  <><LogIn className="w-8 h-8 mx-auto mb-3 text-primary" /><h3 className="font-semibold mb-2 text-foreground">Get 10 Free Uses Daily</h3><p className="text-muted-foreground mb-4 text-sm">Sign up for free to unlock more daily generations.</p><Button asChild><Link to="/auth">Sign Up Free</Link></Button></>
                ) : (
                  <><Crown className="w-8 h-8 mx-auto mb-3 text-primary" /><h3 className="font-semibold mb-2 text-foreground">Want Unlimited Title Generation?</h3><p className="text-muted-foreground mb-4 text-sm">Upgrade to Pro for unlimited AI-powered title generation.</p><Button asChild><Link to="/pricing">View Pro Plans</Link></Button></>
                )}
              </div>
            )}
          </div>
        </section>

        {/* ═══ BEFORE / AFTER SPLIT ═══ */}
        <section className="py-12 md:py-20 px-4 bg-muted/30">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-3 text-foreground">Before & After: Title Optimization</h2>
            <p className="text-muted-foreground text-center mb-12">See how AI transforms generic titles into high-performing ones.</p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-card rounded-2xl p-6 border border-destructive/20 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-destructive/40" />
                <span className="text-xs font-semibold text-destructive bg-destructive/10 px-2.5 py-1 rounded-full">❌ Before</span>
                <p className="text-foreground mt-4 mb-4 italic">"Easy pasta recipe"</p>
                <div className="flex gap-2">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-destructive/10 text-destructive">CTR: 0.8%</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-destructive/10 text-destructive">SEO: 2/10</span>
                </div>
              </div>
              <div className="bg-card rounded-2xl p-6 border border-emerald-500/20 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-emerald-500/60" />
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-500/10 px-2.5 py-1 rounded-full">✅ After AI</span>
                <p className="text-foreground mt-4 mb-4 italic">"15-Minute Creamy Garlic Pasta | Easy Weeknight Dinner"</p>
                <div className="flex gap-2">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600">CTR: 4.2%</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600">SEO: 9/10</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ HOW IT WORKS — 3-step horizontal timeline ═══ */}
        <section className="py-12 md:py-20 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-3 text-foreground">How It Works</h2>
            <p className="text-muted-foreground text-center mb-8 md:mb-14">Three simple steps to Pinterest-perfect titles.</p>
            <div className="grid md:grid-cols-3 gap-6 md:gap-8 relative">
              {/* Connecting dotted line */}
              <div className="hidden md:block absolute top-10 left-[20%] right-[20%] border-t-2 border-dashed border-border z-0" />
              {[
                { step: 1, icon: Type, title: "Describe Your Pin", desc: "Enter your pin topic, blog post title, or product description." },
                { step: 2, icon: Sparkles, title: "AI Generates Titles", desc: "Our AI creates 5 unique, SEO-optimized title variations." },
                { step: 3, icon: MousePointerClick, title: "Copy or Download", desc: "Copy any title or download it as a ready-to-post pin image." },
              ].map((item) => (
                <div key={item.step} className="text-center relative z-10">
                  <div className="w-20 h-20 rounded-full bg-card border-2 border-primary/20 flex items-center justify-center mx-auto mb-5 shadow-lg">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <span className="text-xs font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-full">Step {item.step}</span>
                  <h3 className="font-bold mt-3 mb-2 text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ TITLE FORMULAS — Scrolling cards ═══ */}
        <section className="py-12 md:py-20 px-4 bg-muted/30">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-3 text-foreground">Proven Title Formulas That Convert</h2>
            <p className="text-muted-foreground text-center mb-8 md:mb-12">These formula patterns consistently drive clicks and saves on Pinterest.</p>
            <div className="grid md:grid-cols-2 gap-4">
              {titleFormulas.map((item, index) => (
                <div key={index} className="bg-card rounded-2xl p-5 border-l-4 border-l-primary border hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="w-4 h-4 text-primary" />
                    <h3 className="font-semibold text-sm text-foreground">{item.formula}</h3>
                  </div>
                  <p className="text-muted-foreground text-xs italic">"{item.example}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ STATS BAR — Full-width gradient ═══ */}
        <section className="stats-bar py-12 px-4">
          <div className="container mx-auto max-w-5xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
              {[
                { value: "50K+", label: "Titles Generated" },
                { value: "2-3x", label: "More Clicks" },
                { value: "60", label: "Char Optimal" },
                { value: "5", label: "Per Generate" },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-3xl md:text-4xl font-black mb-1">{stat.value}</div>
                  <div className="text-sm text-white/70">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ SEO EDUCATION — Alternating left/right ═══ */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-3 text-foreground">How Pinterest's Title Algorithm Works</h2>
            <p className="text-muted-foreground text-center mb-14">Understanding the algorithm helps you write titles that rank higher.</p>
            <div className="space-y-12">
              {[
                { title: "Keyword Matching", desc: "Pinterest matches your title keywords with user search queries. Include terms your audience actually searches for.", icon: Target, align: "left" },
                { title: "Semantic Understanding", desc: "Pinterest's AI understands related concepts. 'Healthy dinner ideas' also matches 'nutritious meal recipes'.", icon: Sparkles, align: "right" },
                { title: "Engagement Signals", desc: "Titles that get more clicks and saves signal quality to Pinterest, improving future distribution.", icon: TrendingUp, align: "left" },
                { title: "Freshness Factor", desc: "New pins with fresh titles get an initial boost. Avoid exact title duplication across pins.", icon: Star, align: "right" },
              ].map((item, i) => (
                <div key={i} className={`flex flex-col md:flex-row gap-6 items-center ${item.align === "right" ? "md:flex-row-reverse" : ""}`}>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2 text-foreground">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="w-48 h-32 bg-card rounded-2xl border shadow-lg flex items-center justify-center shrink-0">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                      <item.icon className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ KEYWORD BEST PRACTICES ═══ */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold mb-8 text-foreground">Keyword Placement Best Practices</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {["Put your main keyword in the first 30 characters", "Include 2-3 relevant keywords naturally", "Avoid keyword stuffing—it hurts ranking", "Use long-tail keywords for less competition", "Match keywords to actual Pinterest searches"].map((tip, index) => (
                <div key={index} className="flex items-start gap-3 bg-card p-4 rounded-xl border hover:shadow-sm transition-shadow">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground">{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ RELATED TOOLS ═══ */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold text-center mb-8 text-foreground">Related Free Tools</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { href: "/pinterest-description-generator", icon: FileText, title: "Description Generator", desc: "Create engaging pin descriptions" },
                { href: "/pinterest-hashtag-generator", icon: Hash, title: "Hashtag Generator", desc: "Find relevant hashtags" },
                { href: "/pinterest-image-size-checker", icon: Image, title: "Image Size Checker", desc: "Verify image dimensions" },
              ].map((tool, i) => (
                <Link key={i} to={tool.href} className="related-tool-card group">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <tool.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-1 text-foreground">{tool.title}</h3>
                  <p className="text-sm text-muted-foreground">{tool.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ FAQ ═══ */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-center mb-3 text-foreground">Frequently Asked Questions</h2>
            <p className="text-muted-foreground text-center mb-10">Everything you need to know about Pinterest titles</p>
            <Accordion type="single" collapsible className="w-full space-y-2">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-card rounded-xl border px-4">
                  <AccordionTrigger className="text-left text-sm">
                    <div className="flex items-center gap-3"><HelpCircle className="w-4 h-4 text-primary shrink-0" />{faq.question}</div>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm pl-7">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* ═══ CTA — Full-width dark ═══ */}
        <section className="py-20 px-4 bg-foreground">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              <span className="text-background">Need More Than </span>
              <span className="gradient-text">Just Titles?</span>
            </h2>
            <p className="text-background/60 mb-8 max-w-lg mx-auto">Create complete Pinterest pins with templates, descriptions, scheduling—all in one place.</p>
            <Button size="lg" asChild className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
              <Link to="/pinterest-pin-generator">Try Pin Generator <ArrowRight className="w-4 h-4" /></Link>
            </Button>
          </div>
        </section>
      </main>
      
      <FooterNew />
    </>
  );
};

export default PinterestTitleGenerator;
