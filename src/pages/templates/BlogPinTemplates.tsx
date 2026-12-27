import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, HelpCircle, Sparkles, BookOpen, Palette, TrendingUp, Target, Eye, Pencil } from "lucide-react";
import { getTemplateImage } from "@/lib/templateCategoryImages";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";

const BlogPinTemplates = () => {
  const templates = [
    { name: "Blog Post Classic", style: "Clean serif fonts with elegant layout", category: "General" },
    { name: "How-To Guide", style: "Step-by-step visual with numbered sections", category: "Tutorial" },
    { name: "List Post", style: "Numbered list with eye-catching header", category: "Listicle" },
    { name: "Tutorial Pin", style: "Modern layout with image and text overlay", category: "Tutorial" },
    { name: "Ultimate Guide", style: "Premium look with gradient background", category: "Long-form" },
    { name: "Tips & Tricks", style: "Bold typography with tip icons", category: "Tips" },
    { name: "Minimalist Blog", style: "Clean white space with modern fonts", category: "General" },
    { name: "Bold Statement", style: "Large text with impactful messaging", category: "Engagement" },
  ];

  const titleFormulas = [
    "How to [Result] in [Timeframe]",
    "[Number] [Adjective] Ways to [Action]",
    "The Complete Guide to [Topic]",
    "[Number] Things I Wish I Knew About [Topic]",
    "Why [Action] Will Change Your [Area]",
  ];

  const bestNiches = [
    { niche: "Personal Finance", desc: "Budget tips, saving strategies, investment guides" },
    { niche: "Lifestyle", desc: "Productivity, organization, self-improvement" },
    { niche: "Parenting", desc: "Tips, activities, developmental milestones" },
    { niche: "Career & Business", desc: "Professional tips, side hustles, remote work" },
    { niche: "Health & Wellness", desc: "Fitness, mental health, nutrition guides" },
    { niche: "Education", desc: "Study tips, learning resources, skill development" },
  ];

  const faqs = [
    { question: "What are blog pin templates?", answer: "Blog pin templates are pre-designed Pinterest graphics specifically optimized for promoting blog content. They include spaces for compelling headlines, featured images, and branding elements—all sized correctly for Pinterest's 2:3 ratio." },
    { question: "Do blog pins perform better than other pin types?", answer: "Blog pins often perform well because they promise valuable, in-depth content. Pinterest users actively search for solutions and ideas, which blog posts deliver." },
    { question: "How many pins should I create per blog post?", answer: "Create 3-5 different pins per blog post. Use different templates, titles, and images for each. This gives you more chances to be discovered." },
    { question: "Are these templates editable?", answer: "Yes! All templates are fully customizable. Change colors, fonts, images, and text to match your brand." },
    { question: "Can I reuse the same template for multiple posts?", answer: "Absolutely — using consistent templates helps build brand recognition. Just change the title, image, and colors to keep pins fresh." },
  ];

  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } })) };

  return (
    <>
      <SEOHead pagePath="/pinterest-blog-pin-templates" title="Pinterest Blog Pin Templates | Free Blog Post Designs" description="Beautiful Pinterest templates designed for bloggers. Create stunning pins for your blog posts, how-to guides, and tutorials. Professional designs that drive traffic." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <main className="min-h-screen bg-background">
        {/* ═══ HERO — Teal/green accent ═══ */}
        <section className="landing-hero min-h-[50vh] md:min-h-[65vh] flex items-center justify-center relative pt-40 pb-16 md:pb-28 px-4">
          <div className="floating-blob w-72 h-72 bg-teal-500/8 top-10 -left-20" />
          <div className="floating-blob w-56 h-56 bg-emerald-500/6 bottom-10 -right-16" style={{ animationDelay: "-4s" }} />
          {/* Floating blog icons */}
          {[BookOpen, Pencil, Palette].map((Icon, i) => (
            <div key={i} className="hidden lg:flex absolute items-center justify-center w-14 h-14 rounded-full bg-teal-500/10 border border-teal-500/20 animate-float pointer-events-none"
              style={{ top: `${22 + i * 22}%`, left: i % 2 === 0 ? "7%" : "auto", right: i % 2 !== 0 ? "7%" : "auto", animationDelay: `${i * -2}s` }}>
              <Icon className="w-6 h-6 text-teal-500/40" />
            </div>
          ))}
          <div className="container mx-auto max-w-3xl text-center relative z-10">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 text-teal-600 text-sm font-medium mb-6 border border-teal-500/20">
              <BookOpen className="w-4 h-4" /> Blog Templates
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-7xl font-black mb-6 text-foreground tracking-tight leading-[1.1]">
              Blog Pin<br /><span className="bg-gradient-to-r from-teal-500 to-emerald-500 bg-clip-text text-transparent">Templates</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto leading-relaxed">
              Professional templates designed for bloggers. Turn your blog posts into scroll-stopping pins that drive traffic.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="gap-2 bg-teal-600 hover:bg-teal-700"><Link to="/templates">Browse Templates <ArrowRight className="w-4 h-4" /></Link></Button>
              <Button size="lg" variant="outline" asChild><Link to="/pinterest-pin-generator">Create a Pin</Link></Button>
            </div>
          </div>
        </section>

        {/* ═══ WHY BLOG PINS ═══ */}
        <section className="py-20 px-4 bg-teal-50/30 dark:bg-teal-950/10">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">Blog Pin Strategy Overview</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: TrendingUp, title: "Evergreen Traffic", desc: "Unlike social posts, pins drive traffic for years, not hours." },
                { icon: Target, title: "Intent-Based Users", desc: "Pinterest users actively search for solutions your blog provides." },
                { icon: Eye, title: "Visual Discovery", desc: "Stand out with professional designs that stop the scroll." },
              ].map((item, i) => (
                <div key={i} className="bg-card rounded-2xl p-6 border border-teal-500/10 text-center hover:shadow-lg transition-all hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center mx-auto mb-4"><item.icon className="w-6 h-6 text-teal-600" /></div>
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
            <h2 className="text-2xl font-bold mb-8">Popular Blog Pin Designs</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {templates.map((t, i) => (
                <div key={i} className="bg-card rounded-2xl overflow-hidden border border-teal-500/10 hover:shadow-lg transition-all hover:-translate-y-1 group">
                  <div className="aspect-[2/3] relative overflow-hidden">
                    <img src={getTemplateImage("blog", i)} alt={t.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-teal-500/80 text-white text-[10px] font-semibold">{t.category}</div>
                  </div>
                  <div className="p-4"><h3 className="font-semibold mb-1">{t.name}</h3><p className="text-sm text-muted-foreground">{t.style}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ BEST NICHES ═══ */}
        <section className="py-20 px-4 bg-teal-50/30 dark:bg-teal-950/10">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-4">Best Blog Niches for Pinterest</h2>
            <p className="text-muted-foreground text-center mb-12">These blog niches perform exceptionally well on Pinterest.</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {bestNiches.map((item, i) => (
                <div key={i} className="bg-card rounded-2xl p-5 border border-teal-500/10 hover:shadow-md transition-all hover:-translate-y-0.5">
                  <h3 className="font-semibold mb-1">{item.niche}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ TITLE FORMULAS ═══ */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">Blog Pin Title Formulas</h2>
            <div className="space-y-3">
              {titleFormulas.map((f, i) => (
                <div key={i} className="bg-card rounded-xl p-4 border border-teal-500/10 flex items-center gap-3"><Sparkles className="w-5 h-5 text-teal-500 shrink-0" /><span className="font-medium">{f}</span></div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ DESIGN TIPS ═══ */}
        <section className="py-20 px-4 bg-teal-50/30 dark:bg-teal-950/10">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold mb-8">Design Tips for Blog Pins</h2>
            <div className="space-y-4">
              {["Use high-contrast, readable fonts for headlines", "Include your blog logo for brand recognition", "Add a subtle call-to-action at the bottom", "Use lifestyle images that represent your content", "Keep a consistent color palette across all pins", "Test different templates for the same post"].map((tip, i) => (
                <div key={i} className="flex items-start gap-3 bg-card rounded-xl p-4 border border-teal-500/10 hover:shadow-sm transition-shadow">
                  <CheckCircle2 className="w-5 h-5 text-teal-500 shrink-0 mt-0.5" />
                  <span className="text-foreground">{tip}</span>
                </div>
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
                <AccordionItem key={i} value={`item-${i}`} className="bg-card rounded-xl border border-teal-500/10 px-4">
                  <AccordionTrigger className="text-left text-sm"><div className="flex items-center gap-3"><HelpCircle className="w-4 h-4 text-teal-500 shrink-0" />{faq.question}</div></AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm pl-7">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* ═══ CTA ═══ */}
        <section className="py-20 px-4 bg-gradient-to-br from-teal-500/10 to-emerald-500/10">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold mb-4">Start Creating Blog Pins Now</h2>
            <p className="text-xl text-muted-foreground mb-8">Use our templates to create pins that drive traffic to your blog.</p>
            <Button size="lg" asChild className="gap-2 bg-teal-600 hover:bg-teal-700"><Link to="/auth">Get Started Free <ArrowRight className="w-4 h-4" /></Link></Button>
          </div>
        </section>
      </main>
      <FooterNew />
    </>
  );
};

export default BlogPinTemplates;
