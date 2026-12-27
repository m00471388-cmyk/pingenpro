import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, HelpCircle, Sparkles, Star, ThumbsUp, ShieldCheck, Target, TrendingUp } from "lucide-react";
import { getTemplateImage } from "@/lib/templateCategoryImages";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";

const ReviewPinTemplates = () => {
  const templates = [
    { name: "Product Review", style: "Star rating with pros/cons layout", category: "Product" },
    { name: "Honest Review", style: "Verdict badge with key points", category: "Honest" },
    { name: "Comparison Review", style: "Side-by-side product analysis", category: "Comparison" },
    { name: "Star Rating Card", style: "Large star display with summary", category: "Rating" },
    { name: "User Testimonial", style: "Quote-style with reviewer photo", category: "Social Proof" },
    { name: "Pros & Cons", style: "Split green/red layout", category: "Analysis" },
    { name: "Top Pick", style: "Award badge with feature highlights", category: "Best Of" },
    { name: "Mini Review", style: "Compact card with score", category: "Quick" },
  ];

  const titleFormulas = [
    "[Product Name] Review: Is It Worth It in [Year]?",
    "I Tried [Product] for [Time] — Here's My Honest Take",
    "[Product] vs [Product]: Which One Actually Works?",
    "[Number] Reasons [Product] Is Worth the Hype",
    "The Truth About [Product] (Real User Review)",
  ];

  const faqs = [
    { question: "Do review pins convert well on Pinterest?", answer: "Yes! Review pins rank highly because users search for product opinions before purchasing. They drive high-intent traffic to your affiliate or blog content." },
    { question: "Should I include star ratings on the pin?", answer: "Absolutely. Visual star ratings immediately communicate quality and attract attention in the feed. Use large, clear stars." },
    { question: "How do I make review pins trustworthy?", answer: "Include real photos, specific details (not generic praise), and both pros and cons. Honest reviews build trust and get more saves." },
    { question: "Can I use review pins for affiliate marketing?", answer: "Review pins are one of the best formats for affiliate marketing. They attract users who are already in buying mode." },
  ];

  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } })) };

  return (
    <>
      <SEOHead pagePath="/pinterest-review-pin-templates" title="Pinterest Review Pin Templates | Product Review Designs" description="Create compelling product review pins for Pinterest. Star ratings, pros/cons layouts, and honest review templates that drive affiliate sales." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <main className="min-h-screen bg-background">
        {/* ═══ HERO — Amber/gold accent ═══ */}
        <section className="landing-hero min-h-[50vh] md:min-h-[65vh] flex items-center justify-center relative pt-40 pb-16 md:pb-28 px-4">
          <div className="floating-blob w-72 h-72 bg-amber-500/8 top-10 -left-20" />
          <div className="floating-blob w-56 h-56 bg-yellow-500/6 bottom-10 -right-16" style={{ animationDelay: "-4s" }} />
          {/* Floating stars */}
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="hidden lg:block absolute text-amber-500/15 animate-float pointer-events-none fill-amber-500/10"
              style={{ width: 28 + i * 6, height: 28 + i * 6, top: `${20 + i * 12}%`, left: `${8 + (i * 18) % 75}%`, animationDelay: `${i * -1.5}s` }} />
          ))}
          <div className="container mx-auto max-w-3xl text-center relative z-10">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 text-amber-600 text-sm font-medium mb-6 border border-amber-500/20">
              <Star className="w-4 h-4 fill-amber-500" /> Review Templates
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-7xl font-black mb-6 text-foreground tracking-tight leading-[1.1]">
              Review Pin<br /><span className="bg-gradient-to-r from-amber-500 to-yellow-500 bg-clip-text text-transparent">Templates</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto leading-relaxed">
              Professional review templates with star ratings, pros/cons, and verdicts that build trust and drive sales.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="gap-2 bg-amber-600 hover:bg-amber-700"><Link to="/templates">Browse Templates <ArrowRight className="w-4 h-4" /></Link></Button>
              <Button size="lg" variant="outline" asChild><Link to="/pinterest-pin-generator">Create a Pin</Link></Button>
            </div>
          </div>
        </section>

        {/* ═══ WHY REVIEWS ═══ */}
        <section className="py-20 px-4 bg-amber-50/30 dark:bg-amber-950/10">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">Why Review Pins Convert</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: ShieldCheck, title: "Trust Building", desc: "Honest reviews establish authority and credibility." },
                { icon: Target, title: "Purchase Intent", desc: "Users reading reviews are ready to buy — highest conversion." },
                { icon: ThumbsUp, title: "Social Proof", desc: "Real experiences are more persuasive than any ad." },
              ].map((item, i) => (
                <div key={i} className="bg-card rounded-2xl p-6 border border-amber-500/10 text-center hover:shadow-lg transition-all hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mx-auto mb-4"><item.icon className="w-6 h-6 text-amber-600" /></div>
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
            <h2 className="text-2xl font-bold mb-8">Review Pin Designs</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {templates.map((t, i) => (
                <div key={i} className="bg-card rounded-2xl overflow-hidden border border-amber-500/10 hover:shadow-lg transition-all hover:-translate-y-1 group">
                  <div className="aspect-[2/3] relative overflow-hidden">
                    <img src={getTemplateImage("review", i)} alt={t.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-amber-500/80 text-white text-[10px] font-semibold">{t.category}</div>
                  </div>
                  <div className="p-4"><h3 className="font-semibold mb-1">{t.name}</h3><p className="text-sm text-muted-foreground">{t.style}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ TITLE FORMULAS ═══ */}
        <section className="py-20 px-4 bg-amber-50/30 dark:bg-amber-950/10">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">Review Title Formulas</h2>
            <div className="space-y-3">
              {titleFormulas.map((f, i) => (
                <div key={i} className="bg-card rounded-xl p-4 border border-amber-500/10 flex items-center gap-3"><Sparkles className="w-5 h-5 text-amber-500 shrink-0" /><span className="font-medium">{f}</span></div>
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
                <AccordionItem key={i} value={`item-${i}`} className="bg-card rounded-xl border border-amber-500/10 px-4">
                  <AccordionTrigger className="text-left text-sm"><div className="flex items-center gap-3"><HelpCircle className="w-4 h-4 text-amber-500 shrink-0" />{faq.question}</div></AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm pl-7">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* ═══ CTA ═══ */}
        <section className="py-20 px-4 bg-gradient-to-br from-amber-500/10 to-yellow-500/10">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold mb-4">Create Review Pins That Sell</h2>
            <p className="text-xl text-muted-foreground mb-8">Turn your product reviews into high-converting Pinterest pins.</p>
            <Button size="lg" asChild className="gap-2 bg-amber-600 hover:bg-amber-700"><Link to="/auth">Get Started Free <ArrowRight className="w-4 h-4" /></Link></Button>
          </div>
        </section>
      </main>
      <FooterNew />
    </>
  );
};

export default ReviewPinTemplates;
