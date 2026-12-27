import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Hash, Copy, RefreshCw, CheckCircle2, HelpCircle, Target, TrendingUp, BarChart3, Crown, LogIn, Type, FileText, Image, ChevronDown, Lightbulb, Layers, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { toast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useFreeToolLimits } from "@/hooks/useFreeToolLimits";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";
import StructuredData from "@/components/seo/StructuredData";
import { buildWebApplication } from "@/lib/structuredData";

const PinterestHashtagGenerator = () => {
  const [input, setInput] = useState("");
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  
  const { canUse, usageCount, limit, isUnlimited, incrementUsage, isLoading, userType } = useFreeToolLimits("hashtag_generator");

  const generateHashtags = async () => {
    if (!input.trim()) { toast({ title: "Please enter a topic", variant: "destructive" }); return; }
    if (!canUse) { toast({ title: "Daily limit reached", description: userType === "guest" ? "Sign up for 10 free uses per day" : "Upgrade to Pro for unlimited access", variant: "destructive" }); return; }
    setIsGenerating(true);
    setHashtags([]);
    try {
      const { data, error } = await supabase.functions.invoke("ai-generate", { body: { type: "hashtags", content: input } });
      if (error) throw error;
      const content = data?.content || "";
      const parsedHashtags = content.split("\n").map((line: string) => line.trim()).filter((line: string) => line.startsWith("#")).map((tag: string) => tag.replace(/^#/, "").trim()).filter(Boolean).slice(0, 15);
      if (parsedHashtags.length > 0) {
        setHashtags(parsedHashtags);
        await incrementUsage();
        toast({ title: "Hashtags generated!", description: `${parsedHashtags.length} relevant hashtags ready.` });
        setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
      } else { throw new Error("No hashtags generated"); }
    } catch (error: unknown) {
      console.error("Hashtag generation error:", error);
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      if (errorMessage.includes("RATE_LIMIT") || errorMessage.includes("429")) {
        toast({ title: "Too many requests", description: "Please wait a moment and try again.", variant: "destructive" });
      } else {
        toast({ title: "Generation failed", description: "Please try again in a moment.", variant: "destructive" });
      }
    } finally { setIsGenerating(false); }
  };

  const copyAllHashtags = () => { navigator.clipboard.writeText(hashtags.map(h => `#${h}`).join(" ")); toast({ title: "All hashtags copied!" }); };
  const copyHashtag = (hashtag: string) => { navigator.clipboard.writeText(`#${hashtag}`); toast({ title: "Copied!" }); };

  const hashtagStrategies = [
    { name: "Broad + Niche Mix", desc: "Use 2-3 broad hashtags (high volume) and 2-3 niche hashtags (lower competition) for maximum reach.", icon: Target },
    { name: "Descriptive Tags", desc: "Use hashtags that describe your content: #easyrecipes, #quickdinner, #healthymeals", icon: Tag },
    { name: "Trending Tags", desc: "Include currently trending hashtags relevant to your content for extra reach.", icon: TrendingUp },
    { name: "Brand Tags", desc: "Create and consistently use a branded hashtag if you're building a business.", icon: Layers }
  ];

  const faqs = [
    { question: "How many hashtags should I use on Pinterest?", answer: "Use 2-5 hashtags per pin. Research shows 2-5 relevant hashtags perform best." },
    { question: "Do hashtags work on Pinterest like Instagram?", answer: "Not exactly. On Pinterest, hashtags help with categorization and discovery, but keywords matter more for SEO." },
    { question: "Should I use broad or specific hashtags?", answer: "Use both! A mix of 2-3 broad and 2-3 specific hashtags works best." },
    { question: "Can hashtags hurt my Pinterest reach?", answer: "Yes, if you overuse them or use irrelevant hashtags. Stick to 2-5 highly relevant ones." },
    { question: "Do I need to use hashtags at all?", answer: "They're optional but helpful. Pinterest SEO primarily relies on your title, description, and image." }
  ];

  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } })) };

  // Tag sizes for cloud effect
  const tagSizes = ["text-sm", "text-base", "text-lg", "text-sm", "text-xl", "text-base", "text-sm", "text-lg", "text-base", "text-sm", "text-xl", "text-sm", "text-base", "text-lg", "text-sm"];

  return (
    <>
      <SEOHead pagePath="/pinterest-hashtag-generator" title="Free Pinterest Hashtag Generator | Find Trending Tags" description="Generate relevant Pinterest hashtags for your pins. Find trending hashtags that boost visibility and reach. Free tool with instant suggestions." />
      <StructuredData data={buildWebApplication({ name: "Pinterest Hashtag Generator", description: "Generate relevant Pinterest hashtags for your pins. Free tool with instant suggestions.", url: `${window.location.origin}/pinterest-hashtag-generator`, category: "UtilityApplication" })} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />
      
      <main className="min-h-screen bg-background">
        {/* ═══ HERO WITH FLOATING TAGS ═══ */}
        <section className="landing-hero min-h-[50vh] md:min-h-[70vh] flex items-center justify-center relative pt-40 md:pt-44 pb-24 md:pb-32 px-4 overflow-hidden">
          {/* Floating hashtag pills in background */}
          {["#pinterest", "#trending", "#viral", "#DIY", "#recipe", "#fashion", "#travel", "#decor"].map((tag, i) => (
            <span
              key={i}
              className="absolute text-primary/10 font-bold text-lg animate-float pointer-events-none select-none hidden md:block"
              style={{
                top: `${15 + (i * 10) % 70}%`,
                left: `${5 + (i * 13) % 85}%`,
                animationDelay: `${i * -1.5}s`,
                fontSize: `${14 + (i % 4) * 6}px`,
              }}
            >
              {tag}
            </span>
          ))}

          <div className="container mx-auto max-w-3xl text-center relative z-10">
            <div className="flex items-center justify-center gap-2 mb-4 md:mb-6 flex-wrap">
              {["#pinterest", "#trending", "#viral"].map((tag, i) => (
                <span key={i} className="px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-card/80 backdrop-blur-sm text-primary text-xs md:text-sm font-semibold border border-primary/20 shadow-sm animate-pulse-soft" style={{ animationDelay: `${i * 0.3}s` }}>{tag}</span>
              ))}
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-7xl font-black mb-4 md:mb-6 text-foreground tracking-tight leading-[1.1]">
              Hashtag<br /><span className="gradient-text">Generator</span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground mb-6 md:mb-8 max-w-xl mx-auto leading-relaxed px-2">
              Find the perfect hashtags to boost your pin's visibility. AI-powered suggestions based on your niche.
            </p>
            <div className="flex items-center justify-center gap-4 md:gap-6 text-xs md:text-sm text-muted-foreground flex-wrap">
              <span className="flex items-center gap-1.5"><Target className="w-4 h-4 text-primary" /> Niche-targeted</span>
              <span className="flex items-center gap-1.5"><TrendingUp className="w-4 h-4 text-primary" /> Trending aware</span>
              <span className="flex items-center gap-1.5"><BarChart3 className="w-4 h-4 text-primary" /> 15 suggestions</span>
            </div>
          </div>
        </section>

        {/* ═══ TOOL — Search-bar style ═══ */}
        <section className="px-4 -mt-16 md:-mt-20 relative z-20 pb-12">
          <div className="container mx-auto max-w-2xl">
            <div className="tool-input-card p-5 md:p-8">
              <label className="block text-sm font-semibold text-foreground mb-3">Enter your topic or niche</label>
              <div className="flex gap-3 mb-2">
                <div className="relative flex-1">
                  <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="e.g., home decor, vegan recipes, travel" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && generateHashtags()} className="rounded-xl text-base h-12 bg-muted/30 pl-9" />
                </div>
              </div>
              <div className="flex items-center justify-between mb-5">
                <div className="text-sm text-muted-foreground">
                  {isUnlimited ? (<span className="flex items-center gap-1 text-primary"><Crown className="w-4 h-4" /> Unlimited</span>) : (<span className="px-2.5 py-1 rounded-lg bg-muted text-xs font-medium">{usageCount}/{limit} today</span>)}
                </div>
              </div>
              <Button onClick={generateHashtags} disabled={isGenerating || isLoading || !canUse} size="lg" className="w-full gap-2 btn-primary text-base h-12 shimmer-btn">
                {isGenerating ? (<><RefreshCw className="w-4 h-4 animate-spin" /> Generating...</>) : (<><Hash className="w-4 h-4" /> Generate Hashtags</>)}
              </Button>
            </div>

            {/* ═══ TAG CLOUD RESULTS ═══ */}
            <div ref={resultRef} className="scroll-mt-24">
              {hashtags.length > 0 && (
                <div className="mt-10 result-enter">
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="text-xl font-bold text-foreground flex items-center gap-2"><Hash className="w-5 h-5 text-primary" /> Suggested Hashtags</h2>
                    <Button variant="outline" size="sm" onClick={copyAllHashtags} className="gap-1.5 text-xs"><Copy className="w-3.5 h-3.5" /> Copy All</Button>
                  </div>
                  <div className="bg-card rounded-3xl border p-8 shadow-lg">
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      {hashtags.map((hashtag, index) => (
                        <button
                          key={index}
                          className={`${tagSizes[index % tagSizes.length]} font-medium text-foreground hover:text-primary px-3 py-1.5 rounded-full hover:bg-primary/10 transition-all duration-200 hover:shadow-[0_0_15px_hsl(var(--primary)/0.2)] cursor-pointer`}
                          onClick={() => copyHashtag(hashtag)}
                        >
                          #{hashtag}
                        </button>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-6 text-center">Click any hashtag to copy individually</p>
                  </div>
                </div>
              )}
            </div>

            {!canUse && (
              <div className="mt-8 bg-card rounded-2xl p-6 text-center border border-primary/20 shadow-sm">
                {userType === "guest" ? (
                  <><LogIn className="w-8 h-8 mx-auto mb-3 text-primary" /><h3 className="font-semibold mb-2 text-foreground">Get 10 Free Uses Daily</h3><p className="text-muted-foreground mb-4 text-sm">Sign up for free to unlock more daily generations.</p><Button asChild><Link to="/auth">Sign Up Free</Link></Button></>
                ) : (
                  <><Crown className="w-8 h-8 mx-auto mb-3 text-primary" /><h3 className="font-semibold mb-2 text-foreground">Need More Hashtags?</h3><p className="text-muted-foreground mb-4 text-sm">Upgrade to Pro for unlimited hashtag generation.</p><Button asChild><Link to="/pricing">View Pro Plans</Link></Button></>
                )}
              </div>
            )}
          </div>
        </section>

        {/* ═══ DISCOVERY FUNNEL ═══ */}
        <section className="py-12 md:py-20 px-4 bg-muted/30">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-3 text-foreground">How Pinterest Hashtags Work</h2>
            <p className="text-muted-foreground text-center mb-8 md:mb-12">Hashtags create a discovery pathway from broad audiences to your content.</p>
            <div className="space-y-3 stagger-enter">
              {[
                { icon: Target, label: "Categorization", desc: "Pinterest uses hashtags to understand and categorize your content", width: "w-full", bg: "from-primary/5 to-transparent" },
                { icon: TrendingUp, label: "Discovery", desc: "Users click hashtags to find related content, giving you exposure", width: "w-11/12 mx-auto", bg: "from-primary/10 to-transparent" },
                { icon: BarChart3, label: "Trending Boost", desc: "Trending hashtags give pins a visibility boost during peak interest", width: "w-10/12 mx-auto", bg: "from-primary/15 to-transparent" },
              ].map((item, i) => (
                <div key={i} className={`${item.width} bg-gradient-to-r ${item.bg} rounded-2xl p-5 border flex items-center gap-4 hover:shadow-md transition-shadow`}>
                  <div className="bg-primary/10 w-10 h-10 rounded-xl flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-foreground">{item.label}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
              <div className="text-center pt-2"><ChevronDown className="w-5 h-5 text-primary mx-auto animate-bounce" /></div>
              <div className="w-8/12 mx-auto bg-primary/10 rounded-2xl p-5 border border-primary/20 text-center">
                <p className="text-sm font-semibold text-primary">🎯 Your Target Audience Finds You</p>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ STRATEGY BENTO GRID ═══ */}
        <section className="py-12 md:py-20 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-3 text-foreground">Hashtag Strategies</h2>
            <p className="text-muted-foreground text-center mb-8 md:mb-12">Master these strategies to maximize your hashtag impact.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {(() => { const FirstIcon = hashtagStrategies[0].icon; return (
              <div className="col-span-2 bg-card rounded-2xl p-6 border hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <FirstIcon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold mb-2 text-foreground">{hashtagStrategies[0].name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{hashtagStrategies[0].desc}</p>
              </div>); })()}
              {hashtagStrategies.slice(1).map((strategy, i) => (
                <div key={i} className="bg-card rounded-2xl p-5 border hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                    <strategy.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-sm mb-1.5 text-foreground">{strategy.name}</h3>
                  <p className="text-sm text-muted-foreground">{strategy.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ HASHTAGS VS KEYWORDS ═══ */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-10 text-foreground">Hashtags vs. Keywords</h2>
            <div className="grid md:grid-cols-2 gap-6 relative">
              {/* Center arrow */}
              <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-card border shadow-lg items-center justify-center z-10">
                <span className="text-lg">⚡</span>
              </div>
              <div className="bg-card rounded-2xl p-6 border">
                <div className="flex items-center gap-2 mb-4">
                  <div className="bg-primary/10 w-8 h-8 rounded-lg flex items-center justify-center"><Hash className="w-4 h-4 text-primary" /></div>
                  <h3 className="font-semibold text-foreground">Hashtags</h3>
                  <span className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground ml-auto">Secondary</span>
                </div>
                <ul className="space-y-2.5 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary/60" /> Help with categorization</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary/60" /> Clickable for discovery</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary/60" /> Use 2-5 per pin</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary/60" /> Place at end of description</li>
                </ul>
              </div>
              <div className="bg-card rounded-2xl p-6 border border-primary/20 ring-1 ring-primary/10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="bg-primary/10 w-8 h-8 rounded-lg flex items-center justify-center"><Target className="w-4 h-4 text-primary" /></div>
                  <h3 className="font-semibold text-foreground">Keywords</h3>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full ml-auto font-semibold">Primary ⭐</span>
                </div>
                <ul className="space-y-2.5 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Primary for Pinterest SEO</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Drive search rankings</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Match user search intent</li>
                  <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-primary" /> Front-load in first 50 chars</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ QUICK TIPS — Horizontal scroll ═══ */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold mb-8 text-foreground">Quick Hashtag Tips</h2>
            <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 scrollbar-thin">
              {["Use 2-5 hashtags per pin", "Mix broad and niche hashtags", "Keep hashtags relevant", "Place at end of descriptions", "Avoid 20+ hashtags (spammy)", "Update based on performance"].map((tip, index) => (
                <div key={index} className="bg-card rounded-2xl p-5 border min-w-[220px] shrink-0 hover:shadow-md transition-shadow">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                    <span className="text-xs font-bold text-primary">{index + 1}</span>
                  </div>
                  <p className="text-sm text-foreground font-medium">{tip}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ RELATED + FAQ + CTA ═══ */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold text-center mb-8 text-foreground">Related Free Tools</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { href: "/pinterest-title-generator", icon: Type, title: "Title Generator", desc: "Create click-worthy titles" },
                { href: "/pinterest-description-generator", icon: FileText, title: "Description Generator", desc: "Write engaging descriptions" },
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

        <section className="py-20 px-4">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-center mb-3 text-foreground">Frequently Asked Questions</h2>
            <p className="text-muted-foreground text-center mb-10">Everything about Pinterest hashtags</p>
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
            <p className="text-background/60 mb-8">Generate pins with titles, descriptions, and hashtags all in one place.</p>
            <Button size="lg" asChild className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"><Link to="/pinterest-pin-generator">Try Pin Generator <ArrowRight className="w-4 h-4" /></Link></Button>
          </div>
        </section>
      </main>
      
      <FooterNew />
    </>
  );
};

export default PinterestHashtagGenerator;
