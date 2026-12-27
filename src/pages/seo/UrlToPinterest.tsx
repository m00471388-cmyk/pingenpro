import { Link } from "react-router-dom";
import { ArrowRight, Link2, Sparkles, Image, FileText, Palette, Download, CheckCircle2, HelpCircle, Zap, Target, Eye, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";

const UrlToPinterest = () => {
  const features = [
    {
      icon: Link2,
      title: "Any URL Works",
      description: "Blog posts, news articles, product pages, recipes, reviews—paste any URL and create a pin instantly."
    },
    {
      icon: FileText,
      title: "Smart Content Extraction",
      description: "Our AI automatically pulls the title, meta description, and Open Graph data from your page."
    },
    {
      icon: Sparkles,
      title: "AI Title Enhancement",
      description: "Generate Pinterest-optimized titles that include keywords and drive clicks, based on your content."
    },
    {
      icon: Image,
      title: "Automatic Image Detection",
      description: "We find the best image from your page—featured image, OG image, or first content image."
    },
    {
      icon: Palette,
      title: "Template Library",
      description: "Apply any of our 100+ professional templates to make your content look stunning on Pinterest."
    },
    {
      icon: Download,
      title: "Instant Download",
      description: "Download your pin in high resolution, ready to upload to Pinterest or schedule for later."
    }
  ];

  const useCases = [
    { 
      title: "Blog Posts & Articles", 
      description: "Turn any blog post URL into a Pinterest-ready graphic in seconds.",
      icon: FileText
    },
    { 
      title: "Product Pages", 
      description: "Create product pins from e-commerce URLs for your shop.",
      icon: Target
    },
    { 
      title: "News & Trending Content", 
      description: "Quickly create pins for trending topics and news stories.",
      icon: Zap
    },
    { 
      title: "Reviews & Comparisons", 
      description: "Generate pins for affiliate reviews and comparison articles.",
      icon: Eye
    },
    { 
      title: "Recipes & How-Tos", 
      description: "Perfect for food bloggers and tutorial creators.",
      icon: Clock
    },
    { 
      title: "Landing Pages & Offers", 
      description: "Promote your lead magnets and special offers on Pinterest.",
      icon: Sparkles
    }
  ];

  const howItWorks = [
    { step: 1, title: "Paste Any URL", description: "Copy the URL of any blog post, article, or product page you want to promote on Pinterest." },
    { step: 2, title: "Auto-Extract Content", description: "Our system fetches your page and extracts the title, description, and images automatically." },
    { step: 3, title: "AI Optimization", description: "Get Pinterest-optimized title suggestions and choose from relevant hashtags and keywords." },
    { step: 4, title: "Choose Template & Customize", description: "Select a template that fits your brand, adjust colors, fonts, and layout as needed." },
    { step: 5, title: "Download or Schedule", description: "Export your pin in high resolution or add it directly to your Pinterest schedule." }
  ];

  const faqs = [
    {
      question: "Can I create pins from any URL?",
      answer: "Yes! Our tool works with virtually any public URL—blog posts, news articles, product pages, recipes, reviews, and more. The URL just needs to be publicly accessible (not behind a login or paywall)."
    },
    {
      question: "Does it work with news sites and product pages?",
      answer: "Absolutely. We support e-commerce product pages (Shopify, WooCommerce, Amazon), news sites, recipe blogs, review sites, and any other content with proper meta tags. The better your page's SEO, the better our extraction works."
    },
    {
      question: "How are images automatically selected?",
      answer: "Our system looks for images in this order: 1) Open Graph (OG) image, 2) Featured image in structured data, 3) First large image in content, 4) Twitter card image. You can also upload your own image or choose from stock photos."
    },
    {
      question: "Can I edit the generated content?",
      answer: "Yes! Everything is fully editable. You can modify the title, description, and image selection. Our AI provides suggestions, but you have complete control over the final pin."
    },
    {
      question: "Is login required to use this tool?",
      answer: "You can preview our URL-to-pin feature without logging in, but you'll need a free account to download pins or schedule them. Creating an account takes less than 30 seconds."
    }
  ];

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
        pagePath="/url-to-pinterest"
        title="URL to Pinterest Pin | Convert Any Article to a Pin"
        description="Turn any URL into a beautiful Pinterest pin instantly. Our AI extracts content, generates SEO titles, and creates stunning pins from your articles, products, and blog posts."
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />
      
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="pt-32 pb-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Link2 className="w-4 h-4" />
                Instant Pin Creation
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6">
                Convert Any Website URL into Pinterest Pins
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                Paste any URL and create a beautiful Pinterest pin in seconds. Our AI extracts your 
                content, generates click-worthy titles, and applies professional templates—no design 
                skills required.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild className="gap-2">
                  <Link to="/auth">
                    Try It Free <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/rss-to-pinterest">Bulk from RSS</Link>
                </Button>
              </div>
            </div>

            {/* Demo Input */}
            <div className="max-w-2xl mx-auto">
              <div className="bg-muted/30 rounded-2xl p-8 border">
                <label className="block text-sm font-medium mb-3">Paste any article URL:</label>
                <div className="flex gap-3">
                  <input
                    type="url"
                    placeholder="https://yourblog.com/amazing-article"
                    className="flex-1 px-4 py-3 rounded-lg border bg-background text-foreground"
                    disabled
                  />
                  <Button asChild>
                    <Link to="/auth">Create Pin</Link>
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground mt-3">
                  Sign up free to start creating pins from URLs
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-4">
              Single URL Pinning Explained
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12">
              Turn any web page into a Pinterest pin in 5 simple steps
            </p>
            <div className="space-y-4">
              {howItWorks.map((item) => (
                <div key={item.step} className="flex gap-4 items-start bg-background rounded-xl p-5 border">
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-center mb-4">
              How URL to Pin Works
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
              Our intelligent system handles content extraction, AI optimization, and professional design.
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
            <p className="text-muted-foreground mb-6">Paste any URL and get a beautiful Pinterest pin in seconds.</p>
            <Button size="lg" asChild className="gap-2">
              <Link to="/auth">
                Try It Free <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-center mb-4">
              Perfect For
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12">
              Our URL to pin tool works with any type of content
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {useCases.map((useCase, index) => (
                <div key={index} className="bg-muted/30 rounded-xl p-6 border hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <useCase.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{useCase.title}</h3>
                  <p className="text-muted-foreground">{useCase.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Image Selection Info */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-8">
              Automatic Image Detection
            </h2>
            <div className="bg-background rounded-2xl p-8 border">
              <p className="text-lg text-muted-foreground mb-6">
                Our system intelligently selects the best image from your URL using this priority:
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">1</span>
                  <span><strong>Open Graph Image</strong> — The image set specifically for social sharing</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="w-8 h-8 rounded-full bg-primary/80 text-primary-foreground flex items-center justify-center font-bold text-sm">2</span>
                  <span><strong>Featured Image</strong> — The main image in structured data (Schema.org)</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="w-8 h-8 rounded-full bg-primary/60 text-primary-foreground flex items-center justify-center font-bold text-sm">3</span>
                  <span><strong>First Content Image</strong> — The largest image in your article body</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="w-8 h-8 rounded-full bg-primary/40 text-primary-foreground flex items-center justify-center font-bold text-sm">4</span>
                  <span><strong>Stock Photo Option</strong> — Choose from millions of free stock images</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-6">
                You can always override the automatic selection and upload your own image or search our stock library.
              </p>
            </div>
          </div>
        </section>

        {/* Preview Before Posting */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-8">
              Preview Before Posting
            </h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-xl font-semibold mb-4">Full Control Over Your Pins</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span>Edit titles, descriptions, and hashtags</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span>Change templates and color schemes</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span>Swap images with stock photos</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span>See exactly how your pin will look</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span>Download or schedule with one click</span>
                  </li>
                </ul>
              </div>
              <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl p-8 flex items-center justify-center aspect-square">
                <Eye className="w-16 h-16 text-primary" />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-center mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12">
              Everything you need to know about URL to Pinterest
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

        {/* CTA Section */}
        <section className="py-20 px-4 bg-gradient-to-br from-primary/10 to-accent/10">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Turn Any URL Into a Pin
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Start creating Pinterest pins from your content in seconds. 
              Free to try—no credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="gap-2">
                <Link to="/auth">
                  Get Started Free <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/rss-to-pinterest">Bulk from RSS</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <FooterNew />
    </>
  );
};

export default UrlToPinterest;
