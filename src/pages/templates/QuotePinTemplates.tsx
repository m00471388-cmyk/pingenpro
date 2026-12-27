import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, HelpCircle, Sparkles, Quote, Heart, MessageCircle, Target, TrendingUp } from "lucide-react";
import { getTemplateImage } from "@/lib/templateCategoryImages";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";

const QuotePinTemplates = () => {
  const templates = [
    { name: "Minimal Quote", style: "Clean background with centered text", category: "Minimal" },
    { name: "Photo Overlay", style: "Quote over beautiful imagery", category: "Photo" },
    { name: "Gradient Quote", style: "Bold gradients with modern fonts", category: "Gradient" },
    { name: "Handwritten", style: "Script fonts with elegant styling", category: "Script" },
    { name: "Bold Statement", style: "Large typography, high impact", category: "Bold" },
    { name: "Dual Tone", style: "Two-color split design", category: "Split" },
    { name: "Watercolor", style: "Soft artistic background wash", category: "Artistic" },
    { name: "Dark Mode", style: "Moody aesthetic with light text", category: "Dark" },
  ];

  const titleFormulas = [
    "\"[Quote]\" — [Author] | [Topic] Inspiration",
    "[Number] [Adjective] Quotes About [Topic]",
    "Daily [Topic] Affirmation: [Short Quote]",
    "[Topic] Motivation — Words to Live By",
    "\"[Quote]\" | Pin This for [Emotion/Action]",
  ];

  const faqs = [
    { question: "Why do quote pins get so many saves?", answer: "Quote pins are the most saved content type on Pinterest. People collect inspirational quotes for motivation, share them with friends, and revisit them regularly — giving your pin extended reach." },
    { question: "What font styles work best for quotes?", answer: "Serif fonts convey elegance, script fonts feel personal, and bold sans-serif fonts create impact. Mix a decorative font for the quote with a clean font for attribution." },
    { question: "Should I include the author on quote pins?", answer: "Yes — attributed quotes feel more credible and get more saves. If it's your own quote, use your brand name or 'Unknown' for universal quotes." },
    { question: "What backgrounds work best for quote pins?", answer: "Nature photos, solid gradients, and textured backgrounds all perform well. The key is contrast — make sure your text is easily readable against the background." },
  ];

  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } })) };

  return (
    <>
      <SEOHead pagePath="/pinterest-quote-pin-templates" title="Pinterest Quote Pin Templates | Inspirational Designs" description="Beautiful Pinterest templates for quotes and inspiration. Create stunning motivational pins, affirmations, and quote graphics that get saved and shared." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <main className="min-h-screen bg-background">
        {/* ═══ HERO — Indigo/purple accent ═══ */}
        <section className="landing-hero min-h-[50vh] md:min-h-[65vh] flex items-center justify-center relative pt-40 pb-16 md:pb-28 px-4">
          <div className="floating-blob w-72 h-72 bg-indigo-500/8 top-10 -left-20" />
          <div className="floating-blob w-56 h-56 bg-purple-500/6 bottom-10 -right-16" style={{ animationDelay: "-4s" }} />
          {/* Floating quote marks */}
          {["\u201C", "\u275D", "\u201E"].map((txt, i) => (
            <span key={i} className="hidden lg:block absolute text-indigo-500/10 font-serif animate-float pointer-events-none select-none"
              style={{ top: `${18 + i * 22}%`, left: i % 2 === 0 ? "5%" : "auto", right: i % 2 !== 0 ? "5%" : "auto", fontSize: `${64 + i * 16}px`, animationDelay: `${i * -2.5}s` }}>
              {txt}
            </span>
          ))}
          <div className="container mx-auto max-w-3xl text-center relative z-10">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 text-indigo-600 text-sm font-medium mb-6 border border-indigo-500/20">
              <Quote className="w-4 h-4" /> Quote Templates
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-7xl font-black mb-6 text-foreground tracking-tight leading-[1.1]">
              Quote Pin<br /><span className="bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">Templates</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto leading-relaxed">
              Beautiful templates for motivational quotes, affirmations, and inspiration that get saved and shared endlessly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="gap-2 bg-indigo-600 hover:bg-indigo-700"><Link to="/templates">Browse Templates <ArrowRight className="w-4 h-4" /></Link></Button>
              <Button size="lg" variant="outline" asChild><Link to="/pinterest-pin-generator">Create a Pin</Link></Button>
            </div>
          </div>
        </section>

        {/* ═══ WHY QUOTES ═══ */}
        <section className="py-20 px-4 bg-indigo-50/30 dark:bg-indigo-950/10">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">Why Quote Pins Dominate Pinterest</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: Heart, title: "Most Saved Type", desc: "Quote pins are the #1 most saved content category on Pinterest." },
                { icon: MessageCircle, title: "Highly Shareable", desc: "People love sharing inspiring words with friends and followers." },
                { icon: TrendingUp, title: "Viral Potential", desc: "A single quote pin can reach millions with the right message." },
              ].map((item, i) => (
                <div key={i} className="bg-card rounded-2xl p-6 border border-indigo-500/10 text-center hover:shadow-lg transition-all hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mx-auto mb-4"><item.icon className="w-6 h-6 text-indigo-600" /></div>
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
            <h2 className="text-2xl font-bold mb-8">Quote Pin Designs</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {templates.map((t, i) => (
                <div key={i} className="bg-card rounded-2xl overflow-hidden border border-indigo-500/10 hover:shadow-lg transition-all hover:-translate-y-1 group">
                  <div className="aspect-[2/3] relative overflow-hidden">
                    <img src={getTemplateImage("quote", i)} alt={t.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-indigo-500/80 text-white text-[10px] font-semibold">{t.category}</div>
                  </div>
                  <div className="p-4"><h3 className="font-semibold mb-1">{t.name}</h3><p className="text-sm text-muted-foreground">{t.style}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ TITLE FORMULAS ═══ */}
        <section className="py-20 px-4 bg-indigo-50/30 dark:bg-indigo-950/10">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">Quote Pin Title Formulas</h2>
            <div className="space-y-3">
              {titleFormulas.map((f, i) => (
                <div key={i} className="bg-card rounded-xl p-4 border border-indigo-500/10 flex items-center gap-3"><Sparkles className="w-5 h-5 text-indigo-500 shrink-0" /><span className="font-medium">{f}</span></div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ DESIGN TIPS ═══ */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold mb-8">Design Tips for Quote Pins</h2>
            <div className="space-y-4">
              {["Use high contrast between text and background", "Limit to 1-2 sentences for maximum impact", "Add author attribution for credibility", "Use serif or script fonts for elegance", "Include your brand handle for recognition", "Test different color moods for different emotions"].map((tip, i) => (
                <div key={i} className="flex items-start gap-3 bg-card rounded-xl p-4 border border-indigo-500/10 hover:shadow-sm transition-shadow">
                  <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                  <span className="text-foreground">{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ FAQ ═══ */}
        <section className="py-20 px-4 bg-indigo-50/30 dark:bg-indigo-950/10">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full space-y-2">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="bg-card rounded-xl border border-indigo-500/10 px-4">
                  <AccordionTrigger className="text-left text-sm"><div className="flex items-center gap-3"><HelpCircle className="w-4 h-4 text-indigo-500 shrink-0" />{faq.question}</div></AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm pl-7">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* ═══ CTA ═══ */}
        <section className="py-20 px-4 bg-gradient-to-br from-indigo-500/10 to-purple-500/10">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold mb-4">Create Inspiring Quote Pins</h2>
            <p className="text-xl text-muted-foreground mb-8">Start creating beautiful quote pins that resonate with your audience.</p>
            <Button size="lg" asChild className="gap-2 bg-indigo-600 hover:bg-indigo-700"><Link to="/auth">Get Started Free <ArrowRight className="w-4 h-4" /></Link></Button>
          </div>
        </section>
      </main>
      <FooterNew />
    </>
  );
};

export default QuotePinTemplates;
