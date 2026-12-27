import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Zap, Target, Image, Clock, Download, CheckCircle2, Rss, Link2, Users, TrendingUp, Star, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";

const PinterestPinGenerator = () => {
  const features = [
    {
      icon: Sparkles,
      title: "AI-Powered Design",
      description: "Generate stunning Pinterest pins in seconds with advanced AI technology that understands visual aesthetics and Pinterest best practices."
    },
    {
      icon: Target,
      title: "SEO-Optimized Titles",
      description: "Get click-worthy titles optimized for Pinterest's search algorithm, helping your pins rank higher and get discovered by millions."
    },
    {
      icon: Image,
      title: "Professional Templates",
      description: "Choose from 100+ professionally designed templates for any niche, from food blogs to fashion, travel to tech."
    },
    {
      icon: Zap,
      title: "Bulk Generation",
      description: "Create multiple pins at once from RSS feeds or URLs. Perfect for bloggers who want to automate their Pinterest workflow."
    },
    {
      icon: Clock,
      title: "Smart Scheduling",
      description: "Schedule pins at optimal times for maximum engagement. Our AI analyzes your audience to suggest the best posting times."
    },
    {
      icon: Download,
      title: "High-Quality Export",
      description: "Download pins in PNG, JPG formats ready for upload. Perfect 2:3 aspect ratio optimized for Pinterest's algorithm."
    }
  ];

  const steps = [
    { step: 1, title: "Enter Your Content", description: "Paste a URL, connect your RSS feed, or enter your blog post title. Our AI will automatically extract images, titles, and descriptions from your content." },
    { step: 2, title: "Choose Your Template", description: "Select from our library of high-converting Pinterest templates. Filter by niche, style, or color scheme to find the perfect match for your brand." },
    { step: 3, title: "AI Optimization", description: "Let our AI generate SEO-optimized titles and descriptions automatically. Edit and customize to match your voice, or use as-is for instant publishing." },
    { step: 4, title: "Download & Share", description: "Export your pins in high resolution and schedule them directly to Pinterest. Track performance and iterate on what works best." }
  ];

  const useCases = [
    { title: "Bloggers", description: "Automate pin creation for every blog post and drive massive traffic from Pinterest.", icon: Users },
    { title: "E-commerce Stores", description: "Create product pins that showcase your inventory and drive sales.", icon: TrendingUp },
    { title: "Affiliate Marketers", description: "Generate pins that promote affiliate products with compelling visuals.", icon: Star },
    { title: "Content Creators", description: "Repurpose your content into Pinterest-ready graphics effortlessly.", icon: Sparkles }
  ];

  const faqs = [
    {
      question: "How does a Pinterest pin generator work?",
      answer: "Our Pinterest pin generator uses AI to analyze your content (from URLs, RSS feeds, or manual input) and automatically creates optimized pin designs. It extracts images, generates SEO-friendly titles and descriptions, and applies professional templates to create pins that are ready to share on Pinterest."
    },
    {
      question: "Can I generate pins from a blog URL?",
      answer: "Yes! Simply paste any blog post URL into our generator. Our AI will automatically extract the featured image, title, and meta description. You can then customize the design, edit the text, and download your pin in seconds."
    },
    {
      question: "Are the generated pins SEO optimized?",
      answer: "Absolutely. Our AI is trained on Pinterest's algorithm to generate titles and descriptions that include relevant keywords naturally. This helps your pins rank higher in Pinterest search results and get discovered by your target audience."
    },
    {
      question: "How many pins can I generate for free?",
      answer: "Our free plan allows you to generate up to 10 pins per month with access to basic templates. Upgrade to Pro for unlimited pin generation, premium templates, bulk creation, and advanced scheduling features."
    },
    {
      question: "Do generated pins actually work on Pinterest?",
      answer: "Yes! Our templates are designed based on what performs best on Pinterest—the 2:3 aspect ratio, readable fonts, compelling CTAs, and eye-catching colors. Many of our users report significant traffic increases after switching to our generator."
    }
  ];

  const comparisonData = [
    { feature: "Monthly Pin Generation", free: "10 pins", pro: "Unlimited" },
    { feature: "Template Library", free: "20 templates", pro: "100+ templates" },
    { feature: "RSS Feed Import", free: "1 feed", pro: "Unlimited feeds" },
    { feature: "Bulk Generation", free: "❌", pro: "✓" },
    { feature: "Smart Scheduling", free: "❌", pro: "✓" },
    { feature: "Priority Support", free: "❌", pro: "✓" },
  ];

  // FAQ Schema for SEO
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <>
      <SEOHead
        pagePath="/pinterest-pin-generator"
        title="Pinterest Pin Generator | Create Stunning Pins with AI"
        description="Create beautiful Pinterest pins in seconds with our AI-powered pin generator. Generate SEO-optimized titles, use professional templates, and grow your Pinterest traffic 10x faster."
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />
      
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="pt-32 pb-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                AI-Powered Pin Creator
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6">
                Pinterest Pin Generator to Create High-Converting Pins
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                Stop spending hours on pin design. Our AI-powered Pinterest pin generator creates scroll-stopping 
                pins in seconds—complete with SEO-optimized titles, stunning visuals, and professional templates 
                that drive traffic and engagement.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild className="gap-2">
                  <Link to="/auth">
                    Start Creating Free <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/templates">View Templates</Link>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-4">No credit card required • 10 free pins/month</p>
            </div>
            
            {/* Preview Image */}
            <div className="relative rounded-2xl overflow-hidden border shadow-2xl">
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <div className="text-center p-8">
                  <Sparkles className="w-16 h-16 text-primary mx-auto mb-4" />
                  <p className="text-lg text-muted-foreground">Pin Generator Preview</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What is Section */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-8">
              What is a Pinterest Pin Generator?
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-8">
              A Pinterest pin generator is an AI-powered tool that automates the creation of Pinterest graphics. 
              Instead of manually designing each pin in Canva or Photoshop, you can input your content (a URL, 
              blog post, or product) and get a beautiful, optimized pin in seconds.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-background rounded-xl border">
                <Link2 className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">URL to Pin</h3>
                <p className="text-sm text-muted-foreground">Paste any URL and create a pin instantly</p>
              </div>
              <div className="text-center p-6 bg-background rounded-xl border">
                <Rss className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">RSS Automation</h3>
                <p className="text-sm text-muted-foreground">Auto-generate pins from your blog feed</p>
              </div>
              <div className="text-center p-6 bg-background rounded-xl border">
                <Image className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Template Library</h3>
                <p className="text-sm text-muted-foreground">100+ professional designs to choose from</p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-center mb-4">
              Everything You Need to Create Perfect Pins
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
              Our AI pin generator combines design automation with Pinterest SEO to help you create pins that not only look great but also get discovered.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="bg-muted/30 rounded-xl p-6 border hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Mid-page */}
        <section className="py-12 px-4 bg-primary/5">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold mb-4">Ready to Create Your First Pin?</h2>
            <p className="text-muted-foreground mb-6">Join thousands of creators who save 10+ hours per week with our AI generator.</p>
            <Button size="lg" asChild className="gap-2">
              <Link to="/auth">
                Try It Free <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-4">
              How AI Pin Generation Works
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12">
              Create stunning Pinterest pins in 4 simple steps
            </p>
            <div className="space-y-6">
              {steps.map((item) => (
                <div key={item.step} className="flex gap-6 items-start bg-muted/30 rounded-xl p-6 border">
                  <div className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl shrink-0">
                    {item.step}
                  </div>
                  <div className="pt-2">
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-center mb-4">
              Who Should Use This Tool?
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12">
              Our Pinterest pin generator is perfect for anyone who wants to grow their Pinterest presence without spending hours on design.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {useCases.map((useCase, index) => (
                <div key={index} className="bg-background rounded-xl p-6 border text-center hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <useCase.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{useCase.title}</h3>
                  <p className="text-sm text-muted-foreground">{useCase.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-4">
              Free vs Pro Comparison
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12">
              Start free and upgrade when you need more power
            </p>
            <div className="overflow-x-auto">
              <table className="w-full bg-background rounded-xl border">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-4">Feature</th>
                    <th className="text-center p-4">Free</th>
                    <th className="text-center p-4 bg-primary/5">Pro</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <tr key={index} className="border-b last:border-b-0">
                      <td className="p-4 font-medium">{row.feature}</td>
                      <td className="p-4 text-center text-muted-foreground">{row.free}</td>
                      <td className="p-4 text-center bg-primary/5 font-medium">{row.pro}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="text-center mt-8">
              <Button size="lg" asChild>
                <Link to="/pricing">View Full Pricing</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 px-4 bg-primary/5">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">
              Why Creators Love Our Tool
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Save 10+ hours per week on pin creation",
                "Get 5x more engagement with AI-optimized titles",
                "Access 100+ professional templates",
                "Schedule pins at optimal times",
                "Bulk create pins from RSS feeds",
                "Export in multiple formats (PNG, JPG)",
                "No design skills required",
                "Pinterest SEO built-in"
              ].map((benefit, index) => (
                <div key={index} className="flex items-center gap-3 bg-background rounded-lg p-4 border">
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-center mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12">
              Everything you need to know about our Pinterest pin generator
            </p>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">
                    <div className="flex items-center gap-3">
                      <HelpCircle className="w-5 h-5 text-primary shrink-0" />
                      {faq.question}
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pl-8">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-20 px-4 bg-gradient-to-br from-primary/10 to-accent/10">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Create Stunning Pins?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of creators who use PinGen to grow their Pinterest traffic. 
              Start with 10 free pins today—no credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="gap-2">
                <Link to="/auth">
                  Get Started Free <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/pricing">View Pricing</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <FooterNew />
    </>
  );
};

export default PinterestPinGenerator;
