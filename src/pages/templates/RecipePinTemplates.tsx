import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, HelpCircle, Sparkles, UtensilsCrossed, Camera, ChefHat, Clock, Flame } from "lucide-react";
import { getTemplateImage } from "@/lib/templateCategoryImages";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";

const RecipePinTemplates = () => {
  const templates = [
    { name: "Recipe Card", style: "Classic recipe layout with image", category: "Standard" },
    { name: "Step-by-Step", style: "Process photos with instructions", category: "Tutorial" },
    { name: "Ingredient List", style: "Clean ingredient showcase", category: "Minimal" },
    { name: "Food Photo", style: "Full image with text overlay", category: "Visual" },
    { name: "Meal Prep", style: "Weekly meal planning layout", category: "Planning" },
    { name: "Quick Recipe", style: "30-minute meal highlight", category: "Quick" },
    { name: "Comfort Food", style: "Warm, cozy aesthetic", category: "Lifestyle" },
    { name: "Healthy Eating", style: "Fresh, vibrant colors", category: "Health" },
  ];

  const recipeCategories = [
    { name: "Quick Weeknight Dinners", desc: "30-minute meals for busy families" },
    { name: "Healthy & Clean Eating", desc: "Nutritious recipes with fresh ingredients" },
    { name: "Baking & Desserts", desc: "Sweet treats and homemade baked goods" },
    { name: "Meal Prep Ideas", desc: "Batch cooking and weekly planning" },
    { name: "Instant Pot & Air Fryer", desc: "Appliance-specific recipes" },
    { name: "Special Diets", desc: "Vegan, keto, gluten-free, paleo" },
  ];

  const titleFormulas = [
    "[Adjective] [Dish Name] Recipe (Ready in [Time]!)",
    "Easy [Dish Name] That [Benefit]",
    "The Best [Dish Name] Recipe You'll Ever Make",
    "[Number]-Ingredient [Dish Name] for Busy Nights",
    "How to Make Perfect [Dish Name] Every Time",
  ];

  const faqs = [
    { question: "What makes recipe pins perform well?", answer: "High-quality food photography is essential. Include cooking time, serving size, and key ingredients. Use titles that promise benefits like 'easy', 'quick', or 'the best ever'." },
    { question: "How many pins should I create per recipe?", answer: "Create 3-5 pins per recipe using different templates, images, and title angles to reach different audience segments." },
    { question: "What's the best pin format for recipes?", answer: "The 2:3 ratio (1000x1500px) works best. Include a hero image at the top, clear recipe title, and key info like prep time or dietary tags." },
    { question: "Should I show the finished dish or ingredients?", answer: "Finished dish photos typically get more saves and clicks. Show food in an appetizing, styled setting." },
    { question: "How do I optimize recipe pins for search?", answer: "Include the dish name and key ingredients in your title. Use descriptive terms like 'easy', 'healthy', 'quick', or diet-specific keywords." },
  ];

  const faqSchema = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": faqs.map(faq => ({ "@type": "Question", "name": faq.question, "acceptedAnswer": { "@type": "Answer", "text": faq.answer } })) };

  return (
    <>
      <SEOHead pagePath="/pinterest-recipe-pin-templates" title="Pinterest Recipe Pin Templates | Food Blog Designs" description="Delicious Pinterest templates for food bloggers and recipe creators. Create beautiful recipe pins, meal prep graphics, and cooking tutorials that drive traffic." />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />

      <main className="min-h-screen bg-background">
        {/* ═══ HERO — Red/warm accent ═══ */}
        <section className="landing-hero min-h-[50vh] md:min-h-[65vh] flex items-center justify-center relative pt-40 pb-16 md:pb-28 px-4">
          <div className="floating-blob w-72 h-72 bg-red-500/8 top-10 -left-20" />
          <div className="floating-blob w-56 h-56 bg-orange-500/6 bottom-10 -right-16" style={{ animationDelay: "-4s" }} />
          {/* Floating food icons */}
          {[UtensilsCrossed, ChefHat, Flame].map((Icon, i) => (
            <div key={i} className="hidden lg:flex absolute items-center justify-center w-14 h-14 rounded-full bg-red-500/10 border border-red-500/20 animate-float pointer-events-none"
              style={{ top: `${22 + i * 22}%`, left: i % 2 === 0 ? "7%" : "auto", right: i % 2 !== 0 ? "7%" : "auto", animationDelay: `${i * -2}s` }}>
              <Icon className="w-6 h-6 text-red-500/40" />
            </div>
          ))}
          <div className="container mx-auto max-w-3xl text-center relative z-10">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 text-red-600 text-sm font-medium mb-6 border border-red-500/20">
              <UtensilsCrossed className="w-4 h-4" /> Recipe Templates
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-7xl font-black mb-6 text-foreground tracking-tight leading-[1.1]">
              Recipe Pin<br /><span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">Templates</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto leading-relaxed">
              Mouth-watering templates for food bloggers. Create recipe pins that make people hungry and click.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="gap-2 bg-red-600 hover:bg-red-700"><Link to="/templates">Browse Templates <ArrowRight className="w-4 h-4" /></Link></Button>
              <Button size="lg" variant="outline" asChild><Link to="/pinterest-pin-generator">Create a Pin</Link></Button>
            </div>
          </div>
        </section>

        {/* ═══ WHY RECIPES ═══ */}
        <section className="py-20 px-4 bg-red-50/30 dark:bg-red-950/10">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">Why Recipes Dominate Pinterest</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: Camera, title: "Visual Platform", desc: "Food photography naturally shines on Pinterest's visual-first interface." },
                { icon: ChefHat, title: "Evergreen Content", desc: "Recipe pins get saved and remade year after year." },
                { icon: Clock, title: "Meal Planning", desc: "Users actively plan meals on Pinterest, making recipe pins highly actionable." },
              ].map((item, i) => (
                <div key={i} className="bg-card rounded-2xl p-6 border border-red-500/10 text-center hover:shadow-lg transition-all hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center mx-auto mb-4"><item.icon className="w-6 h-6 text-red-600" /></div>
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
            <h2 className="text-2xl font-bold mb-8">Recipe Pin Designs</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {templates.map((t, i) => (
                <div key={i} className="bg-card rounded-2xl overflow-hidden border border-red-500/10 hover:shadow-lg transition-all hover:-translate-y-1 group">
                  <div className="aspect-[2/3] relative overflow-hidden">
                    <img src={getTemplateImage("recipe", i)} alt={t.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-red-500/80 text-white text-[10px] font-semibold">{t.category}</div>
                  </div>
                  <div className="p-4"><h3 className="font-semibold mb-1">{t.name}</h3><p className="text-sm text-muted-foreground">{t.style}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ RECIPE CATEGORIES ═══ */}
        <section className="py-20 px-4 bg-red-50/30 dark:bg-red-950/10">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-4">Top Recipe Categories on Pinterest</h2>
            <p className="text-muted-foreground text-center mb-12">These recipe types get the most engagement and saves.</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {recipeCategories.map((item, i) => (
                <div key={i} className="bg-card rounded-2xl p-5 border border-red-500/10 hover:shadow-md transition-all hover:-translate-y-0.5">
                  <h3 className="font-semibold mb-1">{item.name}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ TITLE FORMULAS ═══ */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">Recipe Pin Title Formulas</h2>
            <div className="space-y-3">
              {titleFormulas.map((f, i) => (
                <div key={i} className="bg-card rounded-xl p-4 border border-red-500/10 flex items-center gap-3"><Sparkles className="w-5 h-5 text-red-500 shrink-0" /><span className="font-medium">{f}</span></div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ PHOTOGRAPHY TIPS ═══ */}
        <section className="py-20 px-4 bg-red-50/30 dark:bg-red-950/10">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-8">Food Photography Tips</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-card rounded-2xl p-6 border border-red-500/10">
                <h3 className="font-semibold mb-4 flex items-center gap-2"><Camera className="w-5 h-5 text-red-500" />Lighting</h3>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  <li>• Natural light is best (near a window)</li>
                  <li>• Avoid harsh direct sunlight</li>
                  <li>• Use a reflector to fill shadows</li>
                </ul>
              </div>
              <div className="bg-card rounded-2xl p-6 border border-red-500/10">
                <h3 className="font-semibold mb-4 flex items-center gap-2"><UtensilsCrossed className="w-5 h-5 text-red-500" />Styling</h3>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  <li>• Use props that complement the dish</li>
                  <li>• Show texture and layers</li>
                  <li>• Add fresh garnishes for color</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ DESIGN TIPS ═══ */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold mb-8">Why Recipe Templates Work</h2>
            <div className="space-y-4">
              {["Food photography friendly layouts with full-bleed images", "Clear recipe title display readable on mobile", "Cooking time indicators (15 min, 30 min, etc.)", "Diet label options (vegan, keto, gluten-free)", "Ingredient callouts and prep time badges", "Your blog branding for recognition"].map((tip, i) => (
                <div key={i} className="flex items-start gap-3 bg-card rounded-xl p-4 border border-red-500/10 hover:shadow-sm transition-shadow">
                  <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <span className="text-foreground">{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ FAQ ═══ */}
        <section className="py-20 px-4 bg-red-50/30 dark:bg-red-950/10">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full space-y-2">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="bg-card rounded-xl border border-red-500/10 px-4">
                  <AccordionTrigger className="text-left text-sm"><div className="flex items-center gap-3"><HelpCircle className="w-4 h-4 text-red-500 shrink-0" />{faq.question}</div></AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm pl-7">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* ═══ CTA ═══ */}
        <section className="py-20 px-4 bg-gradient-to-br from-red-500/10 to-orange-500/10">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold mb-4">Make Your Recipes Go Viral</h2>
            <p className="text-xl text-muted-foreground mb-8">Create recipe pins that make people save and click through to your blog.</p>
            <Button size="lg" asChild className="gap-2 bg-red-600 hover:bg-red-700"><Link to="/auth">Get Started Free <ArrowRight className="w-4 h-4" /></Link></Button>
          </div>
        </section>
      </main>
      <FooterNew />
    </>
  );
};

export default RecipePinTemplates;
