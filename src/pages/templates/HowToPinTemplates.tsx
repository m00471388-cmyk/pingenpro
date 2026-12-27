import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, HelpCircle, Sparkles, ListOrdered, Layers, Wrench, Target, TrendingUp, Eye } from "lucide-react";
import { getTemplateImage } from "@/lib/templateCategoryImages";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";

const HowToPinTemplates = () => {
  const templates = [
    { name: "Step-by-Step Guide", style: "Numbered steps with progress indicators", category: "Tutorial" },
    { name: "Visual Walkthrough", style: "Photo sequence with captions", category: "Visual" },
    { name: "Quick Tutorial", style: "3-step summary with bold icons", category: "Quick" },
    { name: "DIY Instructions", style: "Craft-style layout with materials list", category: "DIY" },
    { name: "Process Breakdown", style: "Flowchart-inspired design", category: "Process" },
    { name: "Beginner's Guide", style: "Friendly layout with callout boxes", category: "Beginner" },
    { name: "Pro Tips", style: "Expert advice with numbered tips", category: "Advanced" },
    { name: "Before & After", style: "Split comparison with transformation", category: "Results" },
  ];

  const titleFormulas = [
    "How to [Action] in [Timeframe] (Step-by-Step)",
    "DIY [Project]: A Complete Beginner's Guide",
    "How I [Achieved Result] — And How You Can Too",
    "[Number] Simple Steps to [Desired Outcome]",
    "The Easiest Way to [Action] (With Pictures)",
  ];

  const faqs = [
    { question: "What makes a great how-to pin?", answer: "Clear numbered steps, a strong before/after visual, and a title that promises a specific result. Pinterest users search for solutions — show them you have the answer." },
    { question: "How many steps should I show on a pin?", answer: "Show 3-7 key steps on the pin itself. Keep it visual and scannable. Link to your full tutorial for detailed instructions." },
    { question: "Should I use photos or illustrations?", answer: "Real photos perform better for most how-to content. They build trust and show authentic results. Use illustrations for abstract concepts." },
    { question: "What's the best layout for how-to pins?", answer: "Vertical layouts with numbered sections work best. Use clear visual hierarchy: title at top, steps in the middle, CTA at bottom." },
  ];

  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } })) };

  return (
    <>
      <SEOHead pagePath="/pinterest-how-to-pin-templates" title="Pinterest How-To Pin Templates | Step-by-Step Designs" description="Create stunning how-to and tutorial pins for Pinterest. Step-by-step templates that drive clicks and saves. Free professional designs." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <main className="min-h-screen bg-background">
        {/* ═══ HERO — Steps visual ═══ */}
        <section className="landing-hero min-h-[50vh] md:min-h-[65vh] flex items-center justify-center relative pt-40 pb-16 md:pb-28 px-4">
          <div className="floating-blob w-72 h-72 bg-emerald-500/8 top-10 -left-20" />
          <div className="floating-blob w-56 h-56 bg-teal-500/6 bottom-10 -right-16" style={{ animationDelay: "-4s" }} />
          {/* Floating step indicators */}
          {[1, 2, 3].map((n, i) => (
            <div key={n} className="hidden lg:flex absolute items-center justify-center w-14 h-14 rounded-full bg-emerald-500/10 border-2 border-emerald-500/20 text-emerald-600 font-black text-xl animate-float pointer-events-none"
              style={{ top: `${25 + i * 20}%`, left: i % 2 === 0 ? "8%" : "auto", right: i % 2 !== 0 ? "8%" : "auto", animationDelay: `${i * -2}s` }}>
              {n}
            </div>
          ))}
          <div className="container mx-auto max-w-3xl text-center relative z-10">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-600 text-sm font-medium mb-6 border border-emerald-500/20">
              <ListOrdered className="w-4 h-4" /> How-To Templates
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-7xl font-black mb-6 text-foreground tracking-tight leading-[1.1]">
              How-To Pin<br /><span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">Templates</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto leading-relaxed">
              Step-by-step templates that turn your tutorials into scroll-stopping, save-worthy pins.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="gap-2 bg-emerald-600 hover:bg-emerald-700"><Link to="/templates">Browse Templates <ArrowRight className="w-4 h-4" /></Link></Button>
              <Button size="lg" variant="outline" asChild><Link to="/pinterest-pin-generator">Create a Pin</Link></Button>
            </div>
          </div>
        </section>

        {/* ═══ WHY HOW-TO PINS ═══ */}
        <section className="py-20 px-4 bg-emerald-50/30 dark:bg-emerald-950/10">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">Why How-To Pins Dominate Pinterest</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: Target, title: "High Intent", desc: "Users searching 'how to' are ready to learn and click." },
                { icon: TrendingUp, title: "Evergreen Value", desc: "Tutorials stay relevant for years, driving consistent traffic." },
                { icon: Eye, title: "Save-Worthy", desc: "Step-by-step content gets saved for later — boosting reach." },
              ].map((item, i) => (
                <div key={i} className="bg-card rounded-2xl p-6 border border-emerald-500/10 text-center hover:shadow-lg transition-all hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ TEMPLATE GRID — Emerald accent ═══ */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-2xl font-bold mb-8">How-To Pin Designs</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {templates.map((t, i) => (
                <div key={i} className="bg-card rounded-2xl overflow-hidden border border-emerald-500/10 hover:shadow-lg transition-all hover:-translate-y-1 group">
                  <div className="aspect-[2/3] relative overflow-hidden">
                    <img src={getTemplateImage("howto", i)} alt={t.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-emerald-500/80 text-white text-[10px] font-semibold">{t.category}</div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold mb-1">{t.name}</h3>
                    <p className="text-sm text-muted-foreground">{t.style}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ TITLE FORMULAS ═══ */}
        <section className="py-20 px-4 bg-emerald-50/30 dark:bg-emerald-950/10">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">How-To Title Formulas</h2>
            <div className="space-y-3">
              {titleFormulas.map((f, i) => (
                <div key={i} className="bg-card rounded-xl p-4 border border-emerald-500/10 flex items-center gap-3 hover:shadow-md transition-shadow">
                  <Sparkles className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span className="font-medium">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ DESIGN TIPS ═══ */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold mb-8">Design Tips for How-To Pins</h2>
            <div className="space-y-4">
              {["Number each step clearly with large, bold numbering", "Use arrows or visual flow to guide the eye", "Show the end result at the top to hook interest", "Keep text minimal — let images tell the story", "Include time estimates (e.g., '5 min', '30 min')", "Use a consistent color for step indicators"].map((tip, i) => (
                <div key={i} className="flex items-start gap-3 bg-card rounded-xl p-4 border border-emerald-500/10 hover:shadow-sm transition-shadow">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-foreground">{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ FAQ ═══ */}
        <section className="py-20 px-4 bg-emerald-50/30 dark:bg-emerald-950/10">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full space-y-2">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="bg-card rounded-xl border border-emerald-500/10 px-4">
                  <AccordionTrigger className="text-left text-sm"><div className="flex items-center gap-3"><HelpCircle className="w-4 h-4 text-emerald-500 shrink-0" />{faq.question}</div></AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm pl-7">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* ═══ CTA ═══ */}
        <section className="py-20 px-4 bg-gradient-to-br from-emerald-500/10 to-teal-500/10">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold mb-4">Create Your How-To Pins Now</h2>
            <p className="text-xl text-muted-foreground mb-8">Turn your tutorials into traffic-driving Pinterest pins.</p>
            <Button size="lg" asChild className="gap-2 bg-emerald-600 hover:bg-emerald-700"><Link to="/auth">Get Started Free <ArrowRight className="w-4 h-4" /></Link></Button>
          </div>
        </section>
      </main>
      <FooterNew />
    </>
  );
};

export default HowToPinTemplates;
