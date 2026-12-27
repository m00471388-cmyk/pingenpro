import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Sparkles, RefreshCw, Image, Target, TrendingUp, CheckCircle2, HelpCircle, Rss, Link2, Wand2, Clock, BarChart3, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";

const BlogToPinterest = () => {
  const stats = [
    { value: "445M+", label: "Monthly Pinterest Users" },
    { value: "83%", label: "Use Pinterest to Plan Purchases" },
    { value: "2-4x", label: "Longer Content Lifespan vs Social" },
    { value: "5x", label: "More Referral Traffic Than Twitter" }
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: "10x Your Blog Traffic",
      description: "Pinterest sends massive referral traffic to blogs. Many bloggers report Pinterest as their #1 traffic source—and pins keep driving visitors for years, not hours like social posts."
    },
    {
      icon: Target,
      title: "SEO-First Approach",
      description: "Our AI writes titles optimized for Pinterest search, not just clicks. This means your pins get discovered by users actively searching for content in your niche."
    },
    {
      icon: RefreshCw,
      title: "Evergreen Content",
      description: "Unlike tweets or Instagram posts that disappear in hours, pins continue driving traffic for months or even years. Your blog archive becomes a perpetual traffic machine."
    },
    {
      icon: Image,
      title: "Professional Designs",
      description: "No design skills needed. Our templates make every pin look professional, ensuring your blog posts get the visual appeal they deserve on Pinterest."
    }
  ];

  const methods = [
    {
      title: "RSS Feed Automation",
      description: "Connect your blog's RSS feed and automatically create pins for every new post. Set it once and forget—new posts get new pins without any manual work.",
      icon: Rss,
      cta: "Set Up RSS",
      link: "/rss-to-pinterest"
    },
    {
      title: "Single Post to Pin",
      description: "Paste any blog post URL and create a stunning pin in seconds. Perfect for promoting older posts or when you want more control over individual pins.",
      icon: Link2,
      cta: "URL to Pin",
      link: "/url-to-pinterest"
    },
    {
      title: "Manual Pin Creation",
      description: "Use our AI-powered generator with professional templates for full creative control. Enter your title, choose a template, and customize everything.",
      icon: Wand2,
      cta: "Create Pin",
      link: "/pinterest-pin-generator"
    }
  ];

  const templateStyles = [
    { name: "Blog Post Classic", description: "Clean layout with headline and call-to-action" },
    { name: "How-To Guide", description: "Numbered steps with visual hierarchy" },
    { name: "List Post", description: "\"10 Ways to...\" style formatting" },
    { name: "Ultimate Guide", description: "Premium look for comprehensive content" },
    { name: "Tutorial Pin", description: "Step-by-step visual instructions" },
    { name: "Tips & Tricks", description: "Bold typography with tip icons" }
  ];

  const faqs = [
    {
      question: "How do I connect my blog to Pinterest?",
      answer: "There are three ways: 1) Connect your RSS feed for automatic pin creation, 2) Paste individual blog post URLs to create pins on-demand, or 3) Use our manual generator to create pins from scratch. Most bloggers use RSS automation for new posts and URL-to-pin for promoting older content."
    },
    {
      question: "Should I create multiple pins per blog post?",
      answer: "Yes! Pinterest recommends creating 3-5 different pins per blog post. Each pin can have a different title angle, template, or image. This gives you more chances to be discovered and helps you test what resonates with your audience."
    },
    {
      question: "What's the best pin format for blog posts?",
      answer: "The standard Pinterest size is 1000x1500px (2:3 ratio). For blog posts, use templates with a clear headline, your brand colors, and a compelling call-to-action. Include a relevant image and keep text readable on mobile devices."
    },
    {
      question: "How often should I pin blog content?",
      answer: "Pinterest rewards consistency. Aim for 15-25 pins per day, including a mix of new and repinned content. With our scheduler, you can batch-create pins and schedule them to post automatically throughout the week."
    },
    {
      question: "Will Pinterest help my blog SEO?",
      answer: "While Pinterest links are nofollow, they do help SEO indirectly. Pinterest drives traffic, which signals to Google that your content is valuable. Plus, Pinterest pins often rank in Google Image search, giving you another discovery channel."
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
        pagePath="/blog-to-pinterest"
        title="Blog to Pinterest | Convert Blog Posts to Viral Pins"
        description="Turn your blog posts into Pinterest pins that drive traffic. Automate pin creation with AI, use professional templates, and grow your blog audience from Pinterest."
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />
      
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="pt-32 pb-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <BookOpen className="w-4 h-4" />
                For Bloggers
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6">
                Blog to Pinterest Automation Tool
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                Every blog post deserves a Pinterest pin. Automate your Pinterest marketing, 
                create stunning pins in seconds, and let your content work harder for you. 
                Pinterest is waiting—your audience is searching.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild className="gap-2">
                  <Link to="/auth">
                    Connect Your Blog <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/rss-to-pinterest">RSS Feed Setup</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 px-4 bg-primary/5">
          <div className="container mx-auto max-w-5xl">
            <h2 className="text-2xl font-bold text-center mb-8">
              The Pinterest Traffic Opportunity
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center bg-background rounded-xl p-6 border">
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Every Blogger Needs Pinterest */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-center mb-4">
              Why Every Blogger Needs Pinterest
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
              While social media posts disappear in hours, Pinterest pins drive traffic for years. Here's why bloggers are prioritizing Pinterest.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-muted/30 rounded-xl p-6 border hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <benefit.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Three Ways Section */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-4">
              Three Ways to Create Pins from Your Blog
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12">
              Choose the method that works best for your workflow
            </p>
            <div className="space-y-6">
              {methods.map((method, index) => (
                <div key={index} className="bg-background rounded-xl p-6 border">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <method.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2">{method.title}</h3>
                      <p className="text-muted-foreground mb-4">{method.description}</p>
                      <Button variant="outline" size="sm" asChild>
                        <Link to={method.link}>{method.cta} →</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Mid-page */}
        <section className="py-12 px-4 bg-primary/5">
          <div className="container mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold mb-4">Ready to Grow Your Blog with Pinterest?</h2>
            <p className="text-muted-foreground mb-6">Join thousands of bloggers who use PinGenerator to drive traffic from Pinterest.</p>
            <Button size="lg" asChild className="gap-2">
              <Link to="/auth">
                Get Started Free <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* Creating Multiple Pins */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-4">
              Creating Multiple Pins Per Article
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-8">
              Pinterest recommends 3-5 pins per blog post. Here's why and how.
            </p>
            <div className="bg-muted/30 rounded-xl p-8 border">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold mb-4">Why Multiple Pins?</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                      <span>Different titles attract different searchers</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                      <span>Test which designs perform best</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                      <span>More pins = more discovery opportunities</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                      <span>Pinterest's algorithm favors fresh content</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-4">How We Make It Easy</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <Sparkles className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span>AI generates 5 unique title variations</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Sparkles className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span>One-click to apply different templates</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Sparkles className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span>Bulk download all pin variations</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Sparkles className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span>Schedule to different boards automatically</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Template Styles */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-4">
              Best Template Styles for Blog Posts
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12">
              Professional templates designed specifically for blog content
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {templateStyles.map((template, index) => (
                <div key={index} className="bg-background rounded-xl p-5 border text-center hover:shadow-md transition-shadow">
                  <h3 className="font-semibold mb-1">{template.name}</h3>
                  <p className="text-sm text-muted-foreground">{template.description}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button asChild>
                <Link to="/pinterest-blog-pin-templates">View All Blog Templates</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Scheduling Section */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-4">
                  Scheduling Your Blog Pins
                </h2>
                <p className="text-muted-foreground mb-6">
                  Consistency is key on Pinterest. Our scheduler lets you queue pins weeks in advance, 
                  post at optimal times, and maintain a steady content flow—even when you're not working.
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-primary" />
                    <span>Schedule pins at best times for your audience</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <BarChart3 className="w-5 h-5 text-primary" />
                    <span>Track which pins drive the most traffic</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-primary" />
                    <span>Post to multiple boards simultaneously</span>
                  </li>
                </ul>
                <Button asChild>
                  <Link to="/pinterest-pin-scheduler">Learn About Scheduling</Link>
                </Button>
              </div>
              <div className="flex-1 flex justify-center">
                <div className="w-64 h-64 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <Clock className="w-16 h-16 text-primary" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonial */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-3xl text-center">
            <div className="bg-background rounded-2xl p-8 border">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <blockquote className="text-xl italic text-muted-foreground mb-6">
                "Pinterest now drives 40% of my blog traffic. PinGenerator made it easy to create pins 
                for my entire blog archive in one afternoon. The RSS automation means I never miss promoting a new post."
              </blockquote>
              <p className="font-medium">— Food Blogger, 100k monthly pageviews</p>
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
              Everything you need to know about blog to Pinterest automation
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
              Ready to Grow Your Blog with Pinterest?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Start creating pins from your blog posts today. Free to start—no credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="gap-2">
                <Link to="/auth">
                  Get Started Free <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/rss-to-pinterest">Set Up RSS Feed</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <FooterNew />
    </>
  );
};

export default BlogToPinterest;
