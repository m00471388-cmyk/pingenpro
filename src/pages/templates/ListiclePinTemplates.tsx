import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, HelpCircle, Sparkles, List, Hash, BarChart3, Target, TrendingUp } from "lucide-react";
import { getTemplateImage } from "@/lib/templateCategoryImages";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";

const ListiclePinTemplates = () => {
  const templates = [
    { name: "Top 10 List", style: "Bold numbering with clean grid", category: "Ranked" },
    { name: "Roundup Post", style: "Product/idea collage layout", category: "Roundup" },
    { name: "Checklist Pin", style: "Checkbox-style items", category: "Checklist" },
    { name: "Countdown", style: "Reverse-numbered dramatic reveal", category: "Countdown" },
    { name: "Quick Tips", style: "Bullet-point style with icons", category: "Tips" },
    { name: "Resource List", style: "Clean links/resource showcase", category: "Resources" },
    { name: "Favorites Grid", style: "Photo grid with captions", category: "Favorites" },
    { name: "Must-Haves", style: "Product showcase with labels", category: "Products" },
  ];

  const titleFormulas = [
    "[Number] [Adjective] [Items] You Need to Try",
    "Top [Number] [Topic] for [Year/Season]",
    "[Number] Things I Wish I Knew About [Topic]",
    "The [Number] Best [Items] for [Audience]",
    "[Number] [Topic] Ideas That Actually Work",
  ];

  const faqs = [
    { question: "Why do listicle pins perform so well?", answer: "Numbers in titles attract attention and set expectations. Users know exactly what they'll get, which increases both clicks and saves." },
    { question: "What's the ideal number for a list pin?", answer: "5-15 items work best. Odd numbers (7, 9, 11) tend to get more clicks. Avoid going above 25 as it can feel overwhelming." },
    { question: "Should I show all items on the pin?", answer: "Show 3-5 preview items on the pin to create curiosity, then drive traffic to see the full list on your site." },
    { question: "How do I make my list pin stand out?", answer: "Use bold numbers, contrasting colors for each item, and include a mix of text and images. Avoid walls of text." },
  ];

  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } })) };

  return (
    <>
      <SEOHead pagePath="/pinterest-listicle-pin-templates" title="Pinterest Listicle Pin Templates | List & Roundup Designs" description="Create eye-catching listicle and roundup pins for Pinterest. Numbered list templates that drive massive clicks and saves. Free designs." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <main className="min-h-screen bg-background">
        {/* ═══ HERO — Violet/purple accent ═══ */}
        <section className="landing-hero min-h-[50vh] md:min-h-[65vh] flex items-center justify-center relative pt-40 pb-16 md:pb-28 px-4">
          <div className="floating-blob w-72 h-72 bg-violet-500/8 top-10 -left-20" />
          <div className="floating-blob w-56 h-56 bg-purple-500/6 bottom-10 -right-16" style={{ animationDelay: "-4s" }} />
          {/* Floating numbers */}
          {["5", "10", "15", "7"].map((n, i) => (
            <span key={i} className="hidden lg:block absolute text-violet-500/10 font-black animate-float pointer-events-none select-none"
              style={{ top: `${20 + i * 15}%`, left: `${5 + (i * 22) % 80}%`, fontSize: `${48 + i * 12}px`, animationDelay: `${i * -2}s` }}>
              {n}
            </span>
          ))}
          <div className="container mx-auto max-w-3xl text-center relative z-10">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 text-violet-600 text-sm font-medium mb-6 border border-violet-500/20">
              <List className="w-4 h-4" /> Listicle Templates
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-7xl font-black mb-6 text-foreground tracking-tight leading-[1.1]">
              Listicle Pin<br /><span className="bg-gradient-to-r from-violet-500 to-purple-500 bg-clip-text text-transparent">Templates</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto leading-relaxed">
              Numbered lists, roundups, and top-10 templates that Pinterest users can't resist clicking.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="gap-2 bg-violet-600 hover:bg-violet-700"><Link to="/templates">Browse Templates <ArrowRight className="w-4 h-4" /></Link></Button>
              <Button size="lg" variant="outline" asChild><Link to="/pinterest-pin-generator">Create a Pin</Link></Button>
            </div>
          </div>
        </section>

        {/* ═══ WHY LISTS WORK ═══ */}
        <section className="py-20 px-4 bg-violet-50/30 dark:bg-violet-950/10">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">Why List Pins Get More Clicks</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: Hash, title: "Numbers Hook Attention", desc: "Titles with numbers get 36% more clicks than those without." },
                { icon: Target, title: "Clear Expectations", desc: "Users know exactly what they'll get before clicking." },
                { icon: BarChart3, title: "Scannable Content", desc: "Lists are easy to save and reference later — boosting save rates." },
              ].map((item, i) => (
                <div key={i} className="bg-card rounded-2xl p-6 border border-violet-500/10 text-center hover:shadow-lg transition-all hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-6 h-6 text-violet-600" />
                  </div>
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
            <h2 className="text-2xl font-bold mb-8">Listicle Pin Designs</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {templates.map((t, i) => (
                <div key={i} className="bg-card rounded-2xl overflow-hidden border border-violet-500/10 hover:shadow-lg transition-all hover:-translate-y-1 group">
                  <div className="aspect-[2/3] relative overflow-hidden">
                    <img src={getTemplateImage("listicle", i)} alt={t.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-violet-500/80 text-white text-[10px] font-semibold">{t.category}</div>
                  </div>
                  <div className="p-4"><h3 className="font-semibold mb-1">{t.name}</h3><p className="text-sm text-muted-foreground">{t.style}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ TITLE FORMULAS ═══ */}
        <section className="py-20 px-4 bg-violet-50/30 dark:bg-violet-950/10">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">Listicle Title Formulas</h2>
            <div className="space-y-3">
              {titleFormulas.map((f, i) => (
                <div key={i} className="bg-card rounded-xl p-4 border border-violet-500/10 flex items-center gap-3"><Sparkles className="w-5 h-5 text-violet-500 shrink-0" /><span className="font-medium">{f}</span></div>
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
                <AccordionItem key={i} value={`item-${i}`} className="bg-card rounded-xl border border-violet-500/10 px-4">
                  <AccordionTrigger className="text-left text-sm"><div className="flex items-center gap-3"><HelpCircle className="w-4 h-4 text-violet-500 shrink-0" />{faq.question}</div></AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm pl-7">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* ═══ CTA ═══ */}
        <section className="py-20 px-4 bg-gradient-to-br from-violet-500/10 to-purple-500/10">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold mb-4">Create List Pins That Go Viral</h2>
            <p className="text-xl text-muted-foreground mb-8">Numbers sell. Start creating listicle pins that drive traffic.</p>
            <Button size="lg" asChild className="gap-2 bg-violet-600 hover:bg-violet-700"><Link to="/auth">Get Started Free <ArrowRight className="w-4 h-4" /></Link></Button>
          </div>
        </section>
      </main>
      <FooterNew />
    </>
  );
};

export default ListiclePinTemplates;
