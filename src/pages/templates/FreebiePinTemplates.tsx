import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, HelpCircle, Sparkles, Gift, Download, Mail, Target, TrendingUp, Zap } from "lucide-react";
import { getTemplateImage } from "@/lib/templateCategoryImages";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";

const FreebiePinTemplates = () => {
  const templates = [
    { name: "Free Download", style: "Eye-catching download button with preview", category: "Download" },
    { name: "Lead Magnet", style: "Ebook/PDF mockup with CTA", category: "Lead Gen" },
    { name: "Printable", style: "Preview of printable content", category: "Printable" },
    { name: "Free Checklist", style: "Checkbox visual with teaser items", category: "Checklist" },
    { name: "Template Giveaway", style: "Template preview with 'Free' badge", category: "Template" },
    { name: "Workbook", style: "Interactive workbook mockup", category: "Workbook" },
    { name: "Free Course", style: "Course module preview", category: "Course" },
    { name: "Resource Pack", style: "Multiple items showcase", category: "Bundle" },
  ];

  const titleFormulas = [
    "Free [Resource Type]: [Specific Benefit]",
    "Download Your Free [Resource] — [Result]",
    "Get My [Adjective] [Resource] (Free PDF)",
    "Free [Resource] That [Number]K+ People Love",
    "[Topic] [Resource Type] — Instant Free Download",
  ];

  const faqs = [
    { question: "Why are freebie pins so effective?", answer: "Everyone loves free stuff. Freebie pins have some of the highest save and click rates because they offer immediate, tangible value with no risk to the user." },
    { question: "What types of freebies work best?", answer: "Checklists, printable planners, templates, and short guides perform best. They should be easy to use immediately and solve a specific problem." },
    { question: "Should I gate freebies behind an email signup?", answer: "Yes — freebies are the #1 way to build your email list from Pinterest. Create a simple landing page that collects an email before delivering the download." },
    { question: "How do I design freebie pins that stand out?", answer: "Show a mockup/preview of the freebie, use a large 'FREE' badge, and include the specific benefit. Make it feel premium even though it's free." },
  ];

  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } })) };

  return (
    <>
      <SEOHead pagePath="/pinterest-freebie-pin-templates" title="Pinterest Freebie Pin Templates | Lead Magnet Designs" description="Create irresistible freebie and lead magnet pins for Pinterest. Free download templates, printable designs, and opt-in graphics that grow your email list." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <main className="min-h-screen bg-background">
        {/* ═══ HERO — Rose/pink accent ═══ */}
        <section className="landing-hero min-h-[50vh] md:min-h-[65vh] flex items-center justify-center relative pt-40 pb-16 md:pb-28 px-4">
          <div className="floating-blob w-72 h-72 bg-rose-500/8 top-10 -left-20" />
          <div className="floating-blob w-56 h-56 bg-pink-500/6 bottom-10 -right-16" style={{ animationDelay: "-4s" }} />
          {/* Floating gift icons */}
          {[...Array(4)].map((_, i) => (
            <Gift key={i} className="hidden lg:block absolute text-rose-500/10 animate-float pointer-events-none"
              style={{ width: 24 + i * 8, height: 24 + i * 8, top: `${15 + i * 18}%`, left: `${6 + (i * 22) % 80}%`, animationDelay: `${i * -1.8}s` }} />
          ))}
          <div className="container mx-auto max-w-3xl text-center relative z-10">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 text-rose-600 text-sm font-medium mb-6 border border-rose-500/20">
              <Gift className="w-4 h-4" /> Freebie Templates
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-7xl font-black mb-6 text-foreground tracking-tight leading-[1.1]">
              Freebie Pin<br /><span className="bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">Templates</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto leading-relaxed">
              Lead magnet templates that grow your email list. Free download designs that users can't resist saving.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="gap-2 bg-rose-600 hover:bg-rose-700"><Link to="/templates">Browse Templates <ArrowRight className="w-4 h-4" /></Link></Button>
              <Button size="lg" variant="outline" asChild><Link to="/pinterest-pin-generator">Create a Pin</Link></Button>
            </div>
          </div>
        </section>

        {/* ═══ WHY FREEBIES ═══ */}
        <section className="py-20 px-4 bg-rose-50/30 dark:bg-rose-950/10">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">Why Freebie Pins Are Gold</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: Mail, title: "List Building", desc: "Grow your email list with every pin click." },
                { icon: TrendingUp, title: "Highest Save Rate", desc: "Free resources get saved 3x more than regular pins." },
                { icon: Zap, title: "Instant Value", desc: "Users get immediate value, building trust fast." },
              ].map((item, i) => (
                <div key={i} className="bg-card rounded-2xl p-6 border border-rose-500/10 text-center hover:shadow-lg transition-all hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center mx-auto mb-4"><item.icon className="w-6 h-6 text-rose-600" /></div>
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
            <h2 className="text-2xl font-bold mb-8">Freebie Pin Designs</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {templates.map((t, i) => (
                <div key={i} className="bg-card rounded-2xl overflow-hidden border border-rose-500/10 hover:shadow-lg transition-all hover:-translate-y-1 group">
                  <div className="aspect-[2/3] relative overflow-hidden">
                    <img src={getTemplateImage("freebie", i)} alt={t.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-rose-500/80 text-white text-[10px] font-semibold">{t.category}</div>
                  </div>
                  <div className="p-4"><h3 className="font-semibold mb-1">{t.name}</h3><p className="text-sm text-muted-foreground">{t.style}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ TITLE FORMULAS ═══ */}
        <section className="py-20 px-4 bg-rose-50/30 dark:bg-rose-950/10">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">Freebie Title Formulas</h2>
            <div className="space-y-3">
              {titleFormulas.map((f, i) => (
                <div key={i} className="bg-card rounded-xl p-4 border border-rose-500/10 flex items-center gap-3"><Sparkles className="w-5 h-5 text-rose-500 shrink-0" /><span className="font-medium">{f}</span></div>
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
                <AccordionItem key={i} value={`item-${i}`} className="bg-card rounded-xl border border-rose-500/10 px-4">
                  <AccordionTrigger className="text-left text-sm"><div className="flex items-center gap-3"><HelpCircle className="w-4 h-4 text-rose-500 shrink-0" />{faq.question}</div></AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm pl-7">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* ═══ CTA ═══ */}
        <section className="py-20 px-4 bg-gradient-to-br from-rose-500/10 to-pink-500/10">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold mb-4">Grow Your Email List with Pinterest</h2>
            <p className="text-xl text-muted-foreground mb-8">Create freebie pins that turn Pinterest browsers into email subscribers.</p>
            <Button size="lg" asChild className="gap-2 bg-rose-600 hover:bg-rose-700"><Link to="/auth">Get Started Free <ArrowRight className="w-4 h-4" /></Link></Button>
          </div>
        </section>
      </main>
      <FooterNew />
    </>
  );
};

export default FreebiePinTemplates;
