import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, RefreshCw, CheckCircle2, XCircle, HelpCircle, FileText, Target, TrendingUp, Hash, Crown, LogIn, Type } from "lucide-react";
import descriptionHeroImg from "@/assets/description-tool-hero.jpg";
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

const PinterestDescriptionGenerator = () => {
  const [input, setInput] = useState("");
  const [descriptions, setDescriptions] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const [typewriterText, setTypewriterText] = useState("");
  
  const { canUse, usageCount, limit, isUnlimited, incrementUsage, isLoading, userType } = useFreeToolLimits("description_generator");

  // Typewriter effect for hero mockup
  const sampleDesc = "Easy vegan pasta recipe with creamy cashew sauce — ready in 20 minutes! Save this pin for your next meal prep. #veganrecipes";
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTypewriterText(sampleDesc.slice(0, i));
      i++;
      if (i > sampleDesc.length) { i = 0; setTypewriterText(""); }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const generateDescriptions = async () => {
    if (!input.trim()) { toast({ title: "Please enter some content", variant: "destructive" }); return; }
    if (!canUse) { toast({ title: "Daily limit reached", description: userType === "guest" ? "Sign up for 10 free uses per day" : "Upgrade to Pro for unlimited access", variant: "destructive" }); return; }
    setIsGenerating(true);
    setDescriptions([]);
    try {
      const descPromises = Array.from({ length: 3 }, (_, i) => 
        supabase.functions.invoke("ai-generate", { body: { type: "description", content: `${input}\n\nVariation ${i + 1} of 3 - create a unique description style` } })
      );
      const results = await Promise.all(descPromises);
      const generatedDescs = results.map(r => r.data?.content).filter(Boolean).map(d => d.trim());
      if (generatedDescs.length > 0) {
        setDescriptions(generatedDescs);
        await incrementUsage();
        toast({ title: "Descriptions generated!", description: `${generatedDescs.length} Pinterest-optimized descriptions ready.` });
        setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
      } else { throw new Error("No descriptions generated"); }
    } catch (error: unknown) {
      console.error("Description generation error:", error);
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      if (errorMessage.includes("RATE_LIMIT") || errorMessage.includes("429")) {
        toast({ title: "Too many requests", description: "Please wait a moment and try again.", variant: "destructive" });
      } else {
        toast({ title: "Generation failed", description: "Please try again in a moment.", variant: "destructive" });
      }
    } finally { setIsGenerating(false); }
  };

  const copyDescription = (desc: string) => {
    navigator.clipboard.writeText(desc);
    toast({ title: "Copied to clipboard!" });
  };

  const descriptionFormulas = [
    { name: "Problem-Solution", example: "Struggling with [problem]? This [solution] shows you exactly how to [result]. Click to learn more!", icon: "🎯" },
    { name: "List Preview", example: "Inside this guide: [item 1], [item 2], [item 3], and [X] more tips you don't want to miss!", icon: "📋" },
    { name: "Curiosity Hook", example: "The secret to [result] that most people overlook. This simple trick changed everything for me.", icon: "🔮" },
    { name: "Action + Benefit", example: "Save this pin to [action] and start [benefit] today. Your future self will thank you!", icon: "⚡" }
  ];

  const faqs = [
    { question: "What is the ideal Pinterest description length?", answer: "Pinterest descriptions can be up to 500 characters, but the sweet spot is 100-300 characters. Include your main keywords early." },
    { question: "Should I use hashtags in Pinterest descriptions?", answer: "Yes, but sparingly. Use 2-5 relevant hashtags at the end of your description." },
    { question: "How do I optimize descriptions for Pinterest SEO?", answer: "Include relevant keywords naturally. Focus on what users search for, not what sounds clever." },
    { question: "Can the same description work for multiple pins?", answer: "It's better to create unique descriptions for each pin. Pinterest may reduce visibility of duplicate content." },
    { question: "What makes a Pinterest description convert?", answer: "Hook attention in the first line, include relevant keywords, describe the value/benefit, end with a clear call-to-action." }
  ];

  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } })) };

  return (
    <>
      <SEOHead pagePath="/pinterest-description-generator" title="Free Pinterest Description Generator | AI-Powered" description="Create engaging Pinterest pin descriptions with AI. Generate SEO-optimized descriptions that boost visibility and drive clicks. Free tool, instant results." />
      <StructuredData data={buildWebApplication({ name: "Pinterest Description Generator", description: "Create engaging Pinterest pin descriptions with AI. Free tool, instant results.", url: `${window.location.origin}/pinterest-description-generator`, category: "UtilityApplication" })} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />
      
      <main className="min-h-screen bg-background">
        {/* ═══ SPLIT HERO ═══ */}
        <section className="landing-hero min-h-[50vh] md:min-h-[70vh] flex items-center pt-40 md:pt-44 pb-16 md:pb-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              {/* Left: Text */}
              <div>
                <div className="flex items-center gap-2 mb-4 md:mb-6 flex-wrap">
                  {["30K+ descriptions", "4.9 ★ rated", "Free forever"].map((badge, i) => (
                    <span key={i} className="px-2.5 md:px-3 py-1 md:py-1.5 rounded-full bg-card/80 backdrop-blur-sm text-[11px] md:text-xs font-medium text-foreground border border-border/50 shadow-sm">{badge}</span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-card/80 backdrop-blur-sm text-primary text-xs md:text-sm font-medium mb-4 md:mb-6 border border-primary/20">
                  <Sparkles className="w-4 h-4" /> AI-Powered Free Tool
                </span>
                <h1 className="text-3xl sm:text-4xl md:text-6xl font-black mb-4 md:mb-5 text-foreground tracking-tight leading-[1.1]">
                  Description<br /><span className="gradient-text">Generator</span>
                </h1>
                <p className="text-lg text-muted-foreground mb-8 max-w-md leading-relaxed">
                  Generate 3 engaging, SEO-optimized descriptions that boost visibility and clicks on Pinterest.
                </p>
                <div className="flex items-center gap-5 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5"><Target className="w-4 h-4 text-primary" /> SEO-First</span>
                  <span className="flex items-center gap-1.5"><TrendingUp className="w-4 h-4 text-primary" /> High CTR</span>
                  <span className="flex items-center gap-1.5"><FileText className="w-4 h-4 text-primary" /> 3 Variations</span>
                </div>
              </div>
              {/* Right: Pin mockup with typewriter - hidden on mobile */}
              <div className="hidden md:flex justify-center">
                <div className="relative w-80">
                  {/* Floating description cards */}
                  <div className="absolute -top-4 -left-4 w-56 bg-card rounded-2xl border border-border/60 shadow-lg p-4 rotate-[-4deg] z-10 opacity-60">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-primary/15 flex items-center justify-center">
                        <FileText className="w-3 h-3 text-primary" />
                      </div>
                      <div className="h-2 bg-muted rounded-full w-20" />
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-2 bg-muted rounded-full w-full" />
                      <div className="h-2 bg-muted rounded-full w-4/5" />
                      <div className="h-2 bg-muted rounded-full w-3/5" />
                    </div>
                  </div>

                  {/* Main card */}
                  <div className="relative z-20 bg-card rounded-2xl border-2 border-primary/20 shadow-2xl p-5 backdrop-blur-sm">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Sparkles className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-foreground">AI Description</div>
                        <div className="text-[10px] text-muted-foreground">Generated just now</div>
                      </div>
                      <span className="ml-auto px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold">SEO ✓</span>
                    </div>
                    <div className="bg-muted/40 rounded-xl p-3 mb-3 min-h-[80px]">
                      <p className="text-sm text-foreground leading-relaxed">
                        {typewriterText}<span className="inline-block w-0.5 h-4 bg-primary ml-0.5 animate-pulse" />
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {["#veganrecipes", "#mealprep", "#easydinners"].map((tag) => (
                        <span key={tag} className="px-2 py-0.5 rounded-full bg-primary/8 text-primary text-[10px] font-medium border border-primary/15">{tag}</span>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border/50">
                      <div className="flex -space-x-1">
                        {[...Array(3)].map((_, i) => (
                          <div key={i} className="w-5 h-5 rounded-full bg-primary/15 border-2 border-card" />
                        ))}
                      </div>
                      <span className="text-[10px] text-muted-foreground">2.4k saves</span>
                      <div className="ml-auto flex items-center gap-1">
                        <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                          <ArrowRight className="w-3 h-3 text-primary-foreground" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Background accent card */}
                  <div className="absolute -bottom-3 -right-3 w-56 h-32 bg-primary/5 rounded-2xl border border-primary/10 rotate-[3deg] z-0" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ TOOL CARD ═══ */}
        <section className="px-4 -mt-6 md:-mt-8 relative z-20 pb-12">
          <div className="container mx-auto max-w-2xl">
            <div className="tool-input-card p-5 md:p-8">
              <label className="block text-sm font-semibold text-foreground mb-3">Describe your pin content</label>
              <Textarea placeholder="e.g., Easy vegan pasta recipe with creamy cashew sauce" value={input} onChange={(e) => setInput(e.target.value)} className="min-h-[130px] mb-2 rounded-xl text-base resize-none bg-muted/30" />
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs text-muted-foreground">{input.length} characters</span>
                <div className="text-sm text-muted-foreground">
                  {isUnlimited ? (<span className="flex items-center gap-1 text-primary"><Crown className="w-4 h-4" /> Unlimited</span>) : (<span className="px-2.5 py-1 rounded-lg bg-muted text-xs font-medium">{usageCount}/{limit} today</span>)}
                </div>
              </div>
              <Button onClick={generateDescriptions} disabled={isGenerating || isLoading || !canUse} size="lg" className="w-full gap-2 btn-primary text-base h-12 shimmer-btn">
                {isGenerating ? (<><RefreshCw className="w-4 h-4 animate-spin" /> Generating...</>) : (<><Sparkles className="w-4 h-4" /> Generate Descriptions</>)}
              </Button>
            </div>

            <div ref={resultRef} className="scroll-mt-24">
              {descriptions.length > 0 && (
                <div className="mt-10 result-enter">
                  <h2 className="text-xl font-bold text-foreground mb-5 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-primary" /> Generated Descriptions — Hover to Download
                  </h2>
                  <div className="masonry">
                    {descriptions.map((desc, index) => (
                      <PinResultCard key={index} text={desc} index={index + 5} type="description" onCopy={copyDescription} />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {!canUse && (
              <div className="mt-8 bg-card rounded-2xl p-6 text-center border border-primary/20 shadow-sm">
                {userType === "guest" ? (
                  <><LogIn className="w-8 h-8 mx-auto mb-3 text-primary" /><h3 className="font-semibold mb-2 text-foreground">Get 10 Free Uses Daily</h3><p className="text-muted-foreground mb-4 text-sm">Sign up for free to unlock more daily generations.</p><Button asChild><Link to="/auth">Sign Up Free</Link></Button></>
                ) : (
                  <><Crown className="w-8 h-8 mx-auto mb-3 text-primary" /><h3 className="font-semibold mb-2 text-foreground">Want Unlimited Generation?</h3><p className="text-muted-foreground mb-4 text-sm">Upgrade to Pro for unlimited AI-powered descriptions.</p><Button asChild><Link to="/pricing">View Pro Plans</Link></Button></>
                )}
              </div>
            )}
          </div>
        </section>

        {/* ═══ GOOD VS BAD — Enhanced ═══ */}
        <section className="py-12 md:py-20 px-4 bg-muted/30">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-3 text-foreground">Good vs. Bad Descriptions</h2>
            <p className="text-muted-foreground text-center mb-8 md:mb-12">See the difference a well-written description makes.</p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-card rounded-2xl p-6 border-l-4 border-l-destructive border overflow-hidden relative">
                <div className="flex items-center gap-2 mb-4"><XCircle className="w-5 h-5 text-destructive" /><h3 className="font-semibold text-foreground">❌ Weak Description</h3></div>
                <p className="text-muted-foreground text-sm italic mb-4">"Check out this recipe. It's really good. Try it out!"</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• No keywords for SEO</li><li>• No value proposition</li><li>• No call-to-action</li><li>• Too short and vague</li>
                </ul>
              </div>
              <div className="bg-card rounded-2xl p-6 border-l-4 border-l-emerald-500 border overflow-hidden relative">
                <div className="flex items-center gap-2 mb-4"><CheckCircle2 className="w-5 h-5 text-emerald-500" /><h3 className="font-semibold text-foreground">✅ Strong Description</h3></div>
                <p className="text-muted-foreground text-sm italic mb-4">"Easy vegan pasta recipe with creamy cashew sauce — ready in 20 minutes! Perfect for busy weeknight dinners. Save this pin for your next meal prep session. #veganrecipes #easydinners"</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Keywords front-loaded</li><li>• Clear benefit stated</li><li>• Call-to-action included</li><li>• Relevant hashtags added</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ FORMULA SHOWCASE — 2x2 cards ═══ */}
        <section className="py-12 md:py-20 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-3 text-foreground">Description Formulas That Convert</h2>
            <p className="text-muted-foreground text-center mb-8 md:mb-12">Use these proven formulas to write descriptions that drive clicks.</p>
            <div className="grid sm:grid-cols-2 gap-4">
              {descriptionFormulas.map((formula, index) => (
                <div key={index} className="bg-card rounded-2xl overflow-hidden border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
                  <div className="h-1 bg-gradient-to-r from-primary to-accent" />
                  <div className="p-5">
                    <div className="text-3xl mb-3">{formula.icon}</div>
                    <h3 className="font-bold mb-2 text-foreground">{formula.name}</h3>
                    <p className="text-muted-foreground text-sm italic leading-relaxed">"{formula.example}"</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ HASHTAG TIPS — Pill badges ═══ */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold mb-8 text-foreground flex items-center gap-2"><Hash className="w-6 h-6 text-primary" /> Hashtag Best Practices</h2>
            <div className="flex flex-wrap gap-3">
              {[
                { text: "Use 2-5 hashtags per description", good: true },
                { text: "Place hashtags at the end", good: true },
                { text: "Mix broad and niche hashtags", good: true },
                { text: "Avoid hashtag spam", good: true },
                { text: "Don't use 20+ hashtags", good: false },
                { text: "Don't use irrelevant trending tags", good: false },
              ].map((tip, i) => (
                <span key={i} className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium border ${tip.good ? "bg-emerald-500/5 border-emerald-500/20 text-emerald-700" : "bg-destructive/5 border-destructive/20 text-destructive"}`}>
                  {tip.good ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                  {tip.text}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ DESCRIPTION ANATOMY ═══ */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-center mb-3 text-foreground">Anatomy of a Perfect Description</h2>
            <p className="text-muted-foreground text-center mb-12">Every great Pinterest description has these components.</p>
            <div className="bg-card rounded-3xl border p-8 shadow-lg">
              <div className="space-y-3 text-sm leading-relaxed">
                <div className="flex items-start gap-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-700 shrink-0 mt-0.5">HOOK</span>
                  <p className="text-foreground">"Easy vegan pasta recipe with creamy cashew sauce"</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-700 shrink-0 mt-0.5">KEYWORDS</span>
                  <p className="text-foreground">"— ready in 20 minutes! Perfect for busy weeknight dinners."</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-700 shrink-0 mt-0.5">CTA</span>
                  <p className="text-foreground">"Save this pin for your next meal prep session."</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-violet-100 text-violet-700 shrink-0 mt-0.5">HASHTAGS</span>
                  <p className="text-foreground">"#veganrecipes #easydinners #mealprep"</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ STATS MARQUEE ═══ */}
        <section className="stats-bar py-8 px-4 overflow-hidden">
          <div className="marquee-scroll">
            {[...Array(2)].map((_, repeat) => (
              <div key={repeat} className="flex items-center gap-12 text-white/90 text-sm font-medium">
                <span>📝 30K+ Descriptions Generated</span>
                <span>⭐ 4.9/5 User Rating</span>
                <span>🚀 3x More Engagement</span>
                <span>🎯 SEO-Optimized Output</span>
                <span>⚡ Instant Results</span>
                <span>🆓 Free Forever</span>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ RELATED TOOLS ═══ */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold text-center mb-8 text-foreground">Related Free Tools</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { href: "/pinterest-title-generator", icon: Type, title: "Title Generator", desc: "Create click-worthy titles" },
                { href: "/pinterest-hashtag-generator", icon: Hash, title: "Hashtag Generator", desc: "Find relevant hashtags" },
                { href: "/pinterest-character-counter", icon: FileText, title: "Character Counter", desc: "Check description length" },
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

        {/* ═══ FAQ + CTA ═══ */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-center mb-3 text-foreground">Frequently Asked Questions</h2>
            <p className="text-muted-foreground text-center mb-10">Everything you need to know about Pinterest descriptions</p>
            <Accordion type="single" collapsible className="w-full space-y-2">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-card rounded-xl border px-4">
                  <AccordionTrigger className="text-left text-sm"><div className="flex items-center gap-3"><HelpCircle className="w-4 h-4 text-primary shrink-0" />{faq.question}</div></AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm pl-7">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="py-20 px-4 bg-foreground">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              <span className="text-background">Create </span><span className="gradient-text">Complete Pinterest Pins</span>
            </h2>
            <p className="text-background/60 mb-8">Generate titles, descriptions, and beautiful designs all in one place.</p>
            <Button size="lg" asChild className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"><Link to="/pinterest-pin-generator">Try Pin Generator <ArrowRight className="w-4 h-4" /></Link></Button>
          </div>
        </section>
      </main>
      
      <FooterNew />
    </>
  );
};

export default PinterestDescriptionGenerator;
