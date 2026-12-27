import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, HelpCircle, Sparkles, DollarSign, ShoppingBag, TrendingUp, Target, Zap, Star } from "lucide-react";
import { getTemplateImage } from "@/lib/templateCategoryImages";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";

const AffiliatePinTemplates = () => {
  const templates = [
    { name: "Product Review", style: "Star ratings with product image", category: "Review" },
    { name: "Comparison", style: "Side-by-side product comparison", category: "VS" },
    { name: "Best Of", style: "Numbered list of top products", category: "Roundup" },
    { name: "Deal Alert", style: "Eye-catching sale announcement", category: "Sale" },
    { name: "Gift Guide", style: "Curated product collection", category: "Gift" },
    { name: "Amazon Finds", style: "Product showcase grid layout", category: "Finds" },
    { name: "Unboxing", style: "Product reveal with first impressions", category: "Unbox" },
    { name: "Must-Haves", style: "Essential items showcase", category: "Essentials" },
  ];

  const titleFormulas = [
    "[Number] Best [Products] for [Audience] ([Year])",
    "[Product] Review: Is It Worth $[Price]?",
    "Amazon Finds You Didn't Know You Needed",
    "[Number] [Adjective] Gifts Under $[Amount]",
    "I Tried [Product] for [Time] — Here's the Truth",
  ];

  const faqs = [
    { question: "Why are affiliate pins effective on Pinterest?", answer: "Pinterest users are in discovery and shopping mode. They actively search for product recommendations, making affiliate pins one of the highest-converting content types on the platform." },
    { question: "How do I disclose affiliate links on pins?", answer: "Add '#affiliate' or '#ad' in your pin description. Be transparent — it builds trust and is required by FTC guidelines. Most pinners appreciate honesty." },
    { question: "What products convert best as affiliate pins?", answer: "Products under $50 with strong visual appeal convert best. Home decor, beauty products, kitchen gadgets, and fashion accessories are top performers on Pinterest." },
    { question: "How many products should I feature per pin?", answer: "For roundups, 3-7 products works best. For individual reviews, focus on one product with detailed pros/cons. Keep it scannable and visually clean." },
  ];

  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } })) };

  return (
    <>
      <SEOHead pagePath="/pinterest-affiliate-pin-templates" title="Pinterest Affiliate Pin Templates | Product & Review Designs" description="High-converting Pinterest templates for affiliate marketers. Create stunning product pins, review pins, and comparison pins that drive sales and commissions." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <main className="min-h-screen bg-background">
        {/* ═══ HERO — Orange/amber accent ═══ */}
        <section className="landing-hero min-h-[50vh] md:min-h-[65vh] flex items-center justify-center relative pt-40 pb-16 md:pb-28 px-4">
          <div className="floating-blob w-72 h-72 bg-orange-500/8 top-10 -left-20" />
          <div className="floating-blob w-56 h-56 bg-amber-500/6 bottom-10 -right-16" style={{ animationDelay: "-4s" }} />
          {/* Floating dollar signs */}
          {["$", "★", "$"].map((txt, i) => (
            <span key={i} className="hidden lg:flex absolute items-center justify-center w-14 h-14 rounded-full bg-orange-500/10 border-2 border-orange-500/20 text-orange-600 font-black text-lg animate-float pointer-events-none"
              style={{ top: `${20 + i * 25}%`, left: i % 2 === 0 ? "6%" : "auto", right: i % 2 !== 0 ? "6%" : "auto", animationDelay: `${i * -2.5}s` }}>
              {txt}
            </span>
          ))}
          <div className="container mx-auto max-w-3xl text-center relative z-10">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 text-orange-600 text-sm font-medium mb-6 border border-orange-500/20">
              <DollarSign className="w-4 h-4" /> Affiliate Templates
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-7xl font-black mb-6 text-foreground tracking-tight leading-[1.1]">
              Affiliate Pin<br /><span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">Templates</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto leading-relaxed">
              High-converting templates designed for affiliate marketers. Create product pins that showcase and sell.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="gap-2 bg-orange-600 hover:bg-orange-700"><Link to="/templates">Browse Templates <ArrowRight className="w-4 h-4" /></Link></Button>
              <Button size="lg" variant="outline" asChild><Link to="/pinterest-pin-generator">Create a Pin</Link></Button>
            </div>
          </div>
        </section>

        {/* ═══ WHY AFFILIATE ═══ */}
        <section className="py-20 px-4 bg-orange-50/30 dark:bg-orange-950/10">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">Why Affiliate Pins Convert</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: ShoppingBag, title: "Shopping Intent", desc: "Pinterest users are 2x more likely to purchase than other platforms." },
                { icon: Target, title: "Product Discovery", desc: "85% of pinners use Pinterest to plan purchases." },
                { icon: TrendingUp, title: "Evergreen Revenue", desc: "Affiliate pins keep earning commissions for months." },
              ].map((item, i) => (
                <div key={i} className="bg-card rounded-2xl p-6 border border-orange-500/10 text-center hover:shadow-lg transition-all hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center mx-auto mb-4"><item.icon className="w-6 h-6 text-orange-600" /></div>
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
            <h2 className="text-2xl font-bold mb-8">Affiliate Pin Designs</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {templates.map((t, i) => (
                <div key={i} className="bg-card rounded-2xl overflow-hidden border border-orange-500/10 hover:shadow-lg transition-all hover:-translate-y-1 group">
                  <div className="aspect-[2/3] relative overflow-hidden">
                    <img src={getTemplateImage("affiliate", i)} alt={t.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-orange-500/80 text-white text-[10px] font-semibold">{t.category}</div>
                  </div>
                  <div className="p-4"><h3 className="font-semibold mb-1">{t.name}</h3><p className="text-sm text-muted-foreground">{t.style}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ TITLE FORMULAS ═══ */}
        <section className="py-20 px-4 bg-orange-50/30 dark:bg-orange-950/10">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">Affiliate Title Formulas</h2>
            <div className="space-y-3">
              {titleFormulas.map((f, i) => (
                <div key={i} className="bg-card rounded-xl p-4 border border-orange-500/10 flex items-center gap-3"><Sparkles className="w-5 h-5 text-orange-500 shrink-0" /><span className="font-medium">{f}</span></div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ DESIGN TIPS ═══ */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold mb-8">Design Tips for Affiliate Pins</h2>
            <div className="space-y-4">
              {["Show the product in use, not just the packaging", "Include price or 'under $X' for immediate context", "Use star ratings to build visual trust", "Add a clear CTA like 'Shop Now' or 'See Deal'", "Keep branding consistent across all affiliate pins", "Use lifestyle images over plain product shots"].map((tip, i) => (
                <div key={i} className="flex items-start gap-3 bg-card rounded-xl p-4 border border-orange-500/10 hover:shadow-sm transition-shadow">
                  <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <span className="text-foreground">{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ FAQ ═══ */}
        <section className="py-20 px-4 bg-orange-50/30 dark:bg-orange-950/10">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full space-y-2">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="bg-card rounded-xl border border-orange-500/10 px-4">
                  <AccordionTrigger className="text-left text-sm"><div className="flex items-center gap-3"><HelpCircle className="w-4 h-4 text-orange-500 shrink-0" />{faq.question}</div></AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm pl-7">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* ═══ CTA ═══ */}
        <section className="py-20 px-4 bg-gradient-to-br from-orange-500/10 to-amber-500/10">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold mb-4">Boost Your Affiliate Earnings</h2>
            <p className="text-xl text-muted-foreground mb-8">Create product pins that convert browsers into buyers.</p>
            <Button size="lg" asChild className="gap-2 bg-orange-600 hover:bg-orange-700"><Link to="/auth">Get Started Free <ArrowRight className="w-4 h-4" /></Link></Button>
          </div>
        </section>
      </main>
      <FooterNew />
    </>
  );
};

export default AffiliatePinTemplates;
