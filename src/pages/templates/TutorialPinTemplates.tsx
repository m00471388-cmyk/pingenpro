import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, HelpCircle, Sparkles, GraduationCap, Play, BookOpen, Target, Lightbulb } from "lucide-react";
import { getTemplateImage } from "@/lib/templateCategoryImages";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";

const TutorialPinTemplates = () => {
  const templates = [
    { name: "Video Tutorial", style: "Play button overlay with preview", category: "Video" },
    { name: "Course Preview", style: "Module list with progress bar", category: "Course" },
    { name: "Skill Builder", style: "Difficulty levels with badges", category: "Skill" },
    { name: "Quick Lesson", style: "Single concept with visual example", category: "Quick" },
    { name: "Workshop Style", style: "Hands-on activity with materials", category: "Workshop" },
    { name: "Software Tutorial", style: "Screenshot walkthrough layout", category: "Tech" },
    { name: "Creative Tutorial", style: "Art/craft process showcase", category: "Creative" },
    { name: "Masterclass", style: "Premium look with expert branding", category: "Premium" },
  ];

  const titleFormulas = [
    "[Topic] Tutorial for Beginners ([Year] Guide)",
    "Learn [Skill] in [Timeframe] — Free Tutorial",
    "Complete [Topic] Tutorial (No Experience Needed)",
    "[Topic] 101: Everything You Need to Know",
    "Master [Skill] with This Simple Tutorial",
  ];

  const faqs = [
    { question: "How are tutorial pins different from how-to pins?", answer: "Tutorial pins focus on teaching a skill or concept in depth, while how-to pins are more about completing a specific task. Tutorials are often part of a series." },
    { question: "Should I link to a video or written tutorial?", answer: "Both work well. Video tutorials get higher engagement, but written tutorials are better for SEO. Consider creating both and testing what your audience prefers." },
    { question: "What tutorial topics perform best on Pinterest?", answer: "DIY crafts, cooking techniques, software tutorials, beauty tutorials, and creative skills consistently rank among the top-performing categories." },
    { question: "How do I show complexity level on a pin?", answer: "Use badges like 'Beginner', 'Intermediate', or 'Advanced'. Include estimated time and any prerequisites. This helps users self-select." },
  ];

  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } })) };

  return (
    <>
      <SEOHead pagePath="/pinterest-tutorial-pin-templates" title="Pinterest Tutorial Pin Templates | Educational Designs" description="Create engaging tutorial and educational pins for Pinterest. Professional templates for courses, workshops, and skill-building content." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <main className="min-h-screen bg-background">
        {/* ═══ HERO — Blue accent ═══ */}
        <section className="landing-hero min-h-[50vh] md:min-h-[65vh] flex items-center justify-center relative pt-40 pb-16 md:pb-28 px-4">
          <div className="floating-blob w-72 h-72 bg-blue-500/8 top-10 -left-20" />
          <div className="floating-blob w-56 h-56 bg-sky-500/6 bottom-10 -right-16" style={{ animationDelay: "-4s" }} />
          {/* Floating play buttons */}
          {[...Array(3)].map((_, i) => (
            <div key={i} className="hidden lg:flex absolute items-center justify-center w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/20 animate-float pointer-events-none"
              style={{ top: `${25 + i * 20}%`, left: i % 2 === 0 ? "7%" : "auto", right: i % 2 !== 0 ? "7%" : "auto", animationDelay: `${i * -2}s` }}>
              <Play className="w-5 h-5 text-blue-500 fill-blue-500/30 ml-0.5" />
            </div>
          ))}
          <div className="container mx-auto max-w-3xl text-center relative z-10">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 text-blue-600 text-sm font-medium mb-6 border border-blue-500/20">
              <GraduationCap className="w-4 h-4" /> Tutorial Templates
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-7xl font-black mb-6 text-foreground tracking-tight leading-[1.1]">
              Tutorial Pin<br /><span className="bg-gradient-to-r from-blue-500 to-sky-500 bg-clip-text text-transparent">Templates</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto leading-relaxed">
              Educational templates that position you as an expert and drive traffic to your courses and tutorials.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="gap-2 bg-blue-600 hover:bg-blue-700"><Link to="/templates">Browse Templates <ArrowRight className="w-4 h-4" /></Link></Button>
              <Button size="lg" variant="outline" asChild><Link to="/pinterest-pin-generator">Create a Pin</Link></Button>
            </div>
          </div>
        </section>

        {/* ═══ WHY TUTORIALS ═══ */}
        <section className="py-20 px-4 bg-blue-50/30 dark:bg-blue-950/10">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">Why Tutorial Pins Build Authority</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: GraduationCap, title: "Expert Positioning", desc: "Teaching establishes you as the go-to expert in your niche." },
                { icon: Target, title: "High-Value Traffic", desc: "Tutorial seekers spend more time on your site and convert better." },
                { icon: Lightbulb, title: "Shareable Content", desc: "People love sharing valuable knowledge with their network." },
              ].map((item, i) => (
                <div key={i} className="bg-card rounded-2xl p-6 border border-blue-500/10 text-center hover:shadow-lg transition-all hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mx-auto mb-4"><item.icon className="w-6 h-6 text-blue-600" /></div>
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
            <h2 className="text-2xl font-bold mb-8">Tutorial Pin Designs</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {templates.map((t, i) => (
                <div key={i} className="bg-card rounded-2xl overflow-hidden border border-blue-500/10 hover:shadow-lg transition-all hover:-translate-y-1 group">
                  <div className="aspect-[2/3] relative overflow-hidden">
                    <img src={getTemplateImage("tutorial", i)} alt={t.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-blue-500/80 text-white text-[10px] font-semibold">{t.category}</div>
                  </div>
                  <div className="p-4"><h3 className="font-semibold mb-1">{t.name}</h3><p className="text-sm text-muted-foreground">{t.style}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ TITLE FORMULAS ═══ */}
        <section className="py-20 px-4 bg-blue-50/30 dark:bg-blue-950/10">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">Tutorial Title Formulas</h2>
            <div className="space-y-3">
              {titleFormulas.map((f, i) => (
                <div key={i} className="bg-card rounded-xl p-4 border border-blue-500/10 flex items-center gap-3"><Sparkles className="w-5 h-5 text-blue-500 shrink-0" /><span className="font-medium">{f}</span></div>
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
                <AccordionItem key={i} value={`item-${i}`} className="bg-card rounded-xl border border-blue-500/10 px-4">
                  <AccordionTrigger className="text-left text-sm"><div className="flex items-center gap-3"><HelpCircle className="w-4 h-4 text-blue-500 shrink-0" />{faq.question}</div></AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm pl-7">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* ═══ CTA ═══ */}
        <section className="py-20 px-4 bg-gradient-to-br from-blue-500/10 to-sky-500/10">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold mb-4">Share Your Knowledge on Pinterest</h2>
            <p className="text-xl text-muted-foreground mb-8">Create tutorial pins that establish you as an industry expert.</p>
            <Button size="lg" asChild className="gap-2 bg-blue-600 hover:bg-blue-700"><Link to="/auth">Get Started Free <ArrowRight className="w-4 h-4" /></Link></Button>
          </div>
        </section>
      </main>
      <FooterNew />
    </>
  );
};

export default TutorialPinTemplates;
