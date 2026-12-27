import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Type, CheckCircle2, AlertCircle, HelpCircle, Target, FileText, Hash, Image } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";
import StructuredData from "@/components/seo/StructuredData";
import { buildWebApplication } from "@/lib/structuredData";

const PinterestCharacterCounter = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [altText, setAltText] = useState("");

  const TITLE_LIMIT = 100;
  const TITLE_OPTIMAL = 60;
  const DESC_LIMIT = 500;
  const DESC_OPTIMAL = 200;
  const ALT_LIMIT = 500;
  const ALT_OPTIMAL = 100;

  const getStatus = (len: number, optimal: number, limit: number) => {
    if (len === 0) return { color: "text-muted-foreground", ringColor: "hsl(var(--muted-foreground))", message: "Start typing...", pct: 0, glow: "" };
    if (len <= optimal) return { color: "text-emerald-500", ringColor: "#10b981", message: "Perfect length!", pct: (len / optimal) * 100, glow: "shadow-[0_0_20px_rgba(16,185,129,0.15)]" };
    if (len <= limit) return { color: "text-amber-500", ringColor: "#f59e0b", message: "Good, but shorter is better", pct: (len / limit) * 100, glow: "shadow-[0_0_20px_rgba(245,158,11,0.15)]" };
    return { color: "text-destructive", ringColor: "#ef4444", message: "Too long — will be truncated", pct: 100, glow: "shadow-[0_0_20px_rgba(239,68,68,0.15)]" };
  };

  const titleStatus = getStatus(title.length, TITLE_OPTIMAL, TITLE_LIMIT);
  const descStatus = getStatus(description.length, DESC_OPTIMAL, DESC_LIMIT);
  const altStatus = getStatus(altText.length, ALT_OPTIMAL, ALT_LIMIT);

  const ProgressRing = ({ pct, color, size = 96, strokeWidth = 6 }: { pct: number; color: string; size?: number; strokeWidth?: number }) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const offset = circumference - (pct / 100) * circumference;
    return (
      <svg className="progress-ring" width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="hsl(var(--border))" strokeWidth={strokeWidth} />
        <circle
          className="progress-ring-circle"
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke={color} strokeWidth={strokeWidth}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={offset} strokeLinecap="round"
        />
      </svg>
    );
  };

  const faqs = [
    { question: "What is the Pinterest title character limit?", answer: "Pinterest titles can be up to 100 characters, but only the first 30-40 characters appear in the feed. Keep titles under 60 characters." },
    { question: "How long should my pin description be?", answer: "Pinterest allows up to 500 characters. 100-200 characters is the sweet spot." },
    { question: "Does Pinterest count spaces in character limits?", answer: "Yes, Pinterest counts all characters including spaces, punctuation, and hashtag symbols." },
    { question: "What is alt text and why does it matter?", answer: "Alt text describes your image for screen readers and helps Pinterest understand your content for SEO." },
    { question: "Should I use all available characters?", answer: "Not necessarily. Shorter, punchier content often performs better." }
  ];

  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } })) };

  return (
    <>
      <SEOHead pagePath="/pinterest-character-counter" title="Pinterest Character Counter | Free Title & Description Tool" description="Count characters for Pinterest titles and descriptions. See optimal lengths, get real-time feedback, and ensure your pins don't get truncated." />
      <StructuredData data={buildWebApplication({ name: "Pinterest Character Counter", description: "Count characters for Pinterest titles and descriptions. Free tool with real-time feedback.", url: `${window.location.origin}/pinterest-character-counter`, category: "UtilityApplication" })} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />
      
      <main className="min-h-screen bg-background">
        {/* ═══ INTERACTIVE HERO WITH LIVE COUNTER ═══ */}
        <section className="landing-hero min-h-[40vh] md:min-h-[50vh] flex items-center justify-center relative pt-40 md:pt-44 pb-20 md:pb-28 px-4">
          <div className="floating-blob w-64 h-64 bg-primary/10 top-10 -right-20 hidden md:block" />
          <div className="container mx-auto max-w-3xl text-center relative z-10">
            <span className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-card/80 backdrop-blur-sm text-primary text-xs md:text-sm font-medium mb-4 md:mb-6 border border-primary/20 shadow-sm">
              <Type className="w-4 h-4" /> Free Tool — No Sign-up Required
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-7xl font-black mb-4 md:mb-6 text-foreground tracking-tight leading-[1.1]">
              Character<br /><span className="gradient-text">Counter</span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground mb-6 md:mb-8 max-w-xl mx-auto leading-relaxed px-2">
              Check your pin title, description, and alt text length in real time. Never get truncated again.
            </p>
            {/* Mini live counter in hero */}
            <div className="inline-flex items-center gap-3 bg-card/80 backdrop-blur-sm rounded-2xl px-4 md:px-5 py-2.5 md:py-3 border shadow-lg">
              <span className={`text-3xl md:text-4xl font-black font-mono ${titleStatus.color}`}>{title.length}</span>
              <span className="text-xs text-muted-foreground text-left">characters<br />in title</span>
            </div>
          </div>
        </section>

        {/* ═══ COUNTER DASHBOARD — Horizontal row ═══ */}
        <section className="px-4 -mt-8 md:-mt-12 relative z-20 pb-12 md:pb-16">
          <div className="container mx-auto max-w-5xl">
            <div className="grid md:grid-cols-3 gap-4 md:gap-5">
              {[
                { label: "Pin Title", value: title, onChange: setTitle, optimal: TITLE_OPTIMAL, limit: TITLE_LIMIT, status: titleStatus, isTextarea: false, maxLen: 150 },
                { label: "Pin Description", value: description, onChange: setDescription, optimal: DESC_OPTIMAL, limit: DESC_LIMIT, status: descStatus, isTextarea: true, maxLen: 600 },
                { label: "Alt Text", value: altText, onChange: setAltText, optimal: ALT_OPTIMAL, limit: ALT_LIMIT, status: altStatus, isTextarea: true, maxLen: 600 },
              ].map((field, i) => (
                <div key={i} className={`tool-input-card p-4 md:p-6 ${field.status.glow}`}>
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-sm font-bold text-foreground">{field.label}</label>
                    <span className={`text-xs font-mono ${field.status.color}`}>{field.value.length}/{field.limit}</span>
                  </div>
                  <div className="flex justify-center mb-4">
                    <div className="relative">
                      <ProgressRing pct={field.status.pct} color={field.status.ringColor} />
                      <span className={`absolute inset-0 flex items-center justify-center text-lg font-black ${field.status.color}`}>
                        {field.value.length}
                      </span>
                    </div>
                  </div>
                  {field.isTextarea ? (
                    <Textarea placeholder={`Enter your ${field.label.toLowerCase()}...`} value={field.value} onChange={(e) => field.onChange(e.target.value)} className="min-h-[80px] mb-2 rounded-xl text-sm resize-none" maxLength={field.maxLen} />
                  ) : (
                    <Input placeholder={`Enter your ${field.label.toLowerCase()}...`} value={field.value} onChange={(e) => field.onChange(e.target.value)} className="mb-2 rounded-xl text-sm" maxLength={field.maxLen} />
                  )}
                  <div className="flex items-center gap-2">
                    {field.value.length > 0 && (field.value.length <= field.optimal ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <AlertCircle className={`w-3.5 h-3.5 ${field.value.length > field.limit ? "text-destructive" : "text-amber-500"}`} />)}
                    <span className={`text-xs ${field.status.color}`}>{field.status.message}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ PHONE MOCKUP — Enhanced ═══ */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-3 text-foreground">How Pinterest Truncates Text</h2>
            <p className="text-muted-foreground text-center mb-12">See exactly where your text gets cut off on different surfaces.</p>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="flex justify-center">
                <div className="w-64 bg-card rounded-[2rem] border-4 border-foreground/10 p-4 shadow-2xl">
                  <div className="bg-muted rounded-xl h-40 mb-3 flex items-center justify-center">
                    <Image className="w-8 h-8 text-muted-foreground/30" />
                  </div>
                  <div className="space-y-1.5 px-1">
                    <p className="text-xs font-semibold text-foreground truncate">{title || "Your pin title appears here..."}</p>
                    <div className="relative">
                      <p className="text-xs text-muted-foreground line-clamp-2">{description || "Your description text will show here in the feed..."}</p>
                      {description.length > 60 && (
                        <div className="absolute bottom-0 right-0 border-b-2 border-dashed border-destructive w-4" />
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-center text-muted-foreground mt-3">Mobile Feed Preview</p>
                </div>
              </div>
              {/* Truncation ruler */}
              <div className="space-y-2">
                {[
                  { area: "Feed Title", chars: "~30-40", tip: "Put your hook and main keyword here", color: "bg-primary", pct: 35 },
                  { area: "Expanded Title", chars: "up to 100", tip: "Seen when users click to expand", color: "bg-amber-500", pct: 100 },
                  { area: "Feed Description", chars: "~50-60", tip: "First line visible in feed", color: "bg-blue-500", pct: 12 },
                  { area: "Full Description", chars: "up to 500", tip: "Visible on pin detail page", color: "bg-emerald-500", pct: 100 }
                ].map((item, index) => (
                  <div key={index} className="bg-card rounded-xl p-4 border">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-semibold text-foreground">{item.area}</h3>
                      <span className="text-xs font-mono text-muted-foreground">{item.chars} chars</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden mb-1">
                      <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }} />
                    </div>
                    <p className="text-xs text-muted-foreground">{item.tip}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ CHARACTER LIMITS — Visual bar chart ═══ */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold mb-8 text-foreground">Pinterest Character Limits</h2>
            <div className="space-y-5">
              {[
                { title: "Pin Title", opt: 60, max: 100 },
                { title: "Pin Description", opt: 200, max: 500 },
                { title: "Alt Text", opt: 100, max: 500 },
                { title: "Board Name", opt: 30, max: 50 },
              ].map((item, i) => (
                <div key={i} className="bg-card rounded-2xl p-5 border">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-semibold text-sm text-foreground">{item.title}</span>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Optimal: {item.opt}</span>
                      <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500" /> Max: {item.max}</span>
                    </div>
                  </div>
                  <div className="h-4 bg-muted rounded-full overflow-hidden relative">
                    <div className="absolute h-full bg-emerald-500/30 rounded-full" style={{ width: `${(item.opt / item.max) * 100}%` }} />
                    <div className="absolute h-full bg-amber-500/20 rounded-full" style={{ width: '100%' }} />
                    <div className="absolute h-full w-0.5 bg-emerald-600" style={{ left: `${(item.opt / item.max) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ WRITING TIPS — Numbered grid ═══ */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold mb-8 text-foreground">Writing Tips for Pinterest</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {["Front-load keywords in the first 30 characters", "Use action words that drive clicks", "Avoid filler words and redundancy", "Include numbers for specificity", "Save hashtags for description end", "Test different lengths for performance"].map((tip, index) => (
                <div key={index} className="bg-card rounded-2xl p-5 border hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="text-xs font-bold text-primary">{index + 1}</span>
                  </div>
                  <span className="text-sm text-foreground font-medium">{tip}</span>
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

        {/* ═══ FAQ ═══ */}
        <section className="py-20 px-4 bg-muted/30">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-center mb-3 text-foreground">Frequently Asked Questions</h2>
            <p className="text-muted-foreground text-center mb-10">Everything about Pinterest character limits</p>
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

        {/* ═══ CTA ═══ */}
        <section className="py-20 px-4 bg-foreground">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              <span className="text-background">Let AI Write Your </span><span className="gradient-text">Pin Content</span>
            </h2>
            <p className="text-background/60 mb-8">Generate SEO-optimized titles and descriptions automatically — perfect length every time.</p>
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

export default PinterestCharacterCounter;
