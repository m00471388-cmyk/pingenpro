import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, HelpCircle, Sparkles, ArrowLeftRight, Scale, SplitSquareVertical, Target, TrendingUp, Zap } from "lucide-react";
import { getTemplateImage } from "@/lib/templateCategoryImages";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";

const ComparisonPinTemplates = () => {
  const templates = [
    { name: "Side-by-Side", style: "Split layout comparing two options", category: "VS" },
    { name: "Feature Matrix", style: "Checklist grid comparing features", category: "Features" },
    { name: "Before vs After", style: "Dramatic transformation split", category: "Transform" },
    { name: "Price Compare", style: "Cost breakdown with value ratings", category: "Price" },
    { name: "This vs That", style: "Bold typography with key differences", category: "Quick" },
    { name: "Winner Pick", style: "Trophy/badge with verdict", category: "Verdict" },
    { name: "Triple Compare", style: "Three-column product showdown", category: "Multi" },
    { name: "Spec Sheet", style: "Technical specs comparison table", category: "Specs" },
  ];

  const titleFormulas = [
    "[Product A] vs [Product B]: Which Is Better in [Year]?",
    "[Number] Key Differences Between [A] and [B]",
    "[Product A] or [Product B]? Here's the Answer",
    "I Tested Both — [Product A] vs [Product B] Results",
    "[Topic]: [Option A] vs [Option B] (Honest Comparison)",
  ];

  const faqs = [
    { question: "Why do comparison pins get so many clicks?", answer: "People search '[product] vs [product]' constantly. Comparison pins directly answer this question, making them some of the highest-intent content on Pinterest." },
    { question: "How should I structure a comparison pin?", answer: "Use a clear split layout. Show both options equally, highlight key differences, and give a clear verdict or recommendation at the bottom." },
    { question: "Should I pick a winner in my comparison?", answer: "Yes! Users want a clear recommendation. State your pick and explain why. This drives more clicks to read your full analysis." },
    { question: "Can comparison pins work for non-products?", answer: "Absolutely. Compare methods, tools, strategies, recipes, or lifestyle choices. Any A-vs-B format works great on Pinterest." },
  ];

  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } })) };

  return (
    <>
      <SEOHead pagePath="/pinterest-comparison-pin-templates" title="Pinterest Comparison Pin Templates | VS & Side-by-Side Designs" description="Create compelling comparison and versus pins for Pinterest. Side-by-side templates, feature matrices, and product showdowns that drive clicks." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <main className="min-h-screen bg-background">
        {/* ═══ HERO — Cyan/teal accent ═══ */}
        <section className="landing-hero min-h-[50vh] md:min-h-[65vh] flex items-center justify-center relative pt-40 pb-16 md:pb-28 px-4">
          <div className="floating-blob w-72 h-72 bg-cyan-500/8 top-10 -left-20" />
          <div className="floating-blob w-56 h-56 bg-teal-500/6 bottom-10 -right-16" style={{ animationDelay: "-4s" }} />
          {/* Floating VS badges */}
          {["VS", "OR", "≠"].map((txt, i) => (
            <span key={i} className="hidden lg:flex absolute items-center justify-center w-14 h-14 rounded-full bg-cyan-500/10 border-2 border-cyan-500/20 text-cyan-600 font-black text-sm animate-float pointer-events-none"
              style={{ top: `${20 + i * 25}%`, left: i % 2 === 0 ? "6%" : "auto", right: i % 2 !== 0 ? "6%" : "auto", animationDelay: `${i * -2.5}s` }}>
              {txt}
            </span>
          ))}
          <div className="container mx-auto max-w-3xl text-center relative z-10">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-600 text-sm font-medium mb-6 border border-cyan-500/20">
              <ArrowLeftRight className="w-4 h-4" /> Comparison Templates
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-7xl font-black mb-6 text-foreground tracking-tight leading-[1.1]">
              Comparison Pin<br /><span className="bg-gradient-to-r from-cyan-500 to-teal-500 bg-clip-text text-transparent">Templates</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto leading-relaxed">
              Side-by-side comparison templates that help users decide — and click through for your full analysis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="gap-2 bg-cyan-600 hover:bg-cyan-700"><Link to="/templates">Browse Templates <ArrowRight className="w-4 h-4" /></Link></Button>
              <Button size="lg" variant="outline" asChild><Link to="/pinterest-pin-generator">Create a Pin</Link></Button>
            </div>
          </div>
        </section>

        {/* ═══ WHY COMPARISONS ═══ */}
        <section className="py-20 px-4 bg-cyan-50/30 dark:bg-cyan-950/10">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">Why Comparison Pins Convert</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: Scale, title: "Decision Helpers", desc: "Users searching comparisons are ready to make a choice." },
                { icon: Target, title: "High Search Volume", desc: "'X vs Y' queries are among the most common on Pinterest." },
                { icon: Zap, title: "Shareability", desc: "People share comparisons to help friends make decisions." },
              ].map((item, i) => (
                <div key={i} className="bg-card rounded-2xl p-6 border border-cyan-500/10 text-center hover:shadow-lg transition-all hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center mx-auto mb-4"><item.icon className="w-6 h-6 text-cyan-600" /></div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ TEMPLATE GRID ═══ */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-2xl font-bold mb-8">Comparison Pin Designs</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {templates.map((t, i) => (
                <div key={i} className="bg-card rounded-2xl overflow-hidden border border-cyan-500/10 hover:shadow-lg transition-all hover:-translate-y-1 group">
                  <div className="aspect-[2/3] relative overflow-hidden">
                    <img src={getTemplateImage("comparison", i)} alt={t.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-cyan-500/80 text-white text-[10px] font-semibold">{t.category}</div>
                  </div>
                  <div className="p-4"><h3 className="font-semibold mb-1">{t.name}</h3><p className="text-sm text-muted-foreground">{t.style}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ TITLE FORMULAS ═══ */}
        <section className="py-20 px-4 bg-cyan-50/30 dark:bg-cyan-950/10">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">Comparison Title Formulas</h2>
            <div className="space-y-3">
              {titleFormulas.map((f, i) => (
                <div key={i} className="bg-card rounded-xl p-4 border border-cyan-500/10 flex items-center gap-3"><Sparkles className="w-5 h-5 text-cyan-500 shrink-0" /><span className="font-medium">{f}</span></div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ FAQ ═══ */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full space-y-2">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="bg-card rounded-xl border border-cyan-500/10 px-4">
                  <AccordionTrigger className="text-left text-sm"><div className="flex items-center gap-3"><HelpCircle className="w-4 h-4 text-cyan-500 shrink-0" />{faq.question}</div></AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm pl-7">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* ═══ CTA ═══ */}
        <section className="py-20 px-4 bg-gradient-to-br from-cyan-500/10 to-teal-500/10">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold mb-4">Create Comparison Pins That Decide</h2>
            <p className="text-xl text-muted-foreground mb-8">Help users choose — and drive them to your in-depth analysis.</p>
            <Button size="lg" asChild className="gap-2 bg-cyan-600 hover:bg-cyan-700"><Link to="/auth">Get Started Free <ArrowRight className="w-4 h-4" /></Link></Button>
          </div>
        </section>
      </main>
      <FooterNew />
    </>
  );
};

export default ComparisonPinTemplates;
