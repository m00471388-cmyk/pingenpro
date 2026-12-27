import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock, BarChart3, Repeat, Bell, Zap, CheckCircle2, Users, Shield, HelpCircle, TrendingUp, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";

const PinterestPinScheduler = () => {
  const features = [
    {
      icon: Calendar,
      title: "Visual Calendar",
      description: "See all your scheduled pins in an intuitive calendar view. Drag and drop to reschedule, and get a bird's eye view of your content strategy."
    },
    {
      icon: Clock,
      title: "Optimal Timing",
      description: "Our AI analyzes Pinterest engagement data to suggest the best times to post for your specific audience and niche."
    },
    {
      icon: Repeat,
      title: "Auto-Scheduling",
      description: "Set it and forget it. Configure your posting schedule once and let our system automatically queue and publish your pins."
    },
    {
      icon: BarChart3,
      title: "Analytics Dashboard",
      description: "Track pin performance, engagement rates, and traffic generated. Use data to optimize your Pinterest strategy."
    },
    {
      icon: Bell,
      title: "Smart Notifications",
      description: "Get alerts when pins are posted, when you're running low on scheduled content, or when there's an issue that needs attention."
    },
    {
      icon: Zap,
      title: "Bulk Scheduling",
      description: "Upload dozens of pins at once and schedule them across days or weeks. Perfect for batch content creation."
    }
  ];

  const whySchedule = [
    {
      title: "Consistency Wins",
      description: "Pinterest rewards consistent pinners. Scheduling ensures you never miss a day, even when you're busy.",
      icon: TrendingUp
    },
    {
      title: "Reach Peak Times",
      description: "Your audience isn't online 24/7. Schedule pins when they're most active to maximize engagement.",
      icon: Target
    },
    {
      title: "Work Smarter",
      description: "Batch your content creation and scheduling. Spend one afternoon setting up a month's worth of pins.",
      icon: Zap
    },
    {
      title: "Global Reach",
      description: "Schedule pins to publish at optimal times for different time zones, reaching a global audience.",
      icon: Users
    }
  ];

  const useCases = [
    { title: "Bloggers", description: "Schedule pins for each blog post at multiple times to maximize exposure." },
    { title: "E-commerce", description: "Automate product pins across seasons and promotions." },
    { title: "Affiliates", description: "Maintain a steady stream of affiliate content without manual work." },
    { title: "Agencies", description: "Manage multiple client accounts from one dashboard." }
  ];

  const comparisonData = [
    { feature: "Scheduled Pins", free: "50/month", pro: "Unlimited" },
    { feature: "Connected Accounts", free: "1", pro: "5" },
    { feature: "Bulk Upload", free: "10 pins", pro: "100+ pins" },
    { feature: "Analytics", free: "Basic", pro: "Advanced" },
    { feature: "Optimal Time Suggestions", free: "❌", pro: "✓" },
    { feature: "Auto-Republishing", free: "❌", pro: "✓" },
  ];

  const faqs = [
    {
      question: "Can I schedule pins in advance?",
      answer: "Yes! You can schedule pins days, weeks, or even months in advance. Simply create or upload your pins, select your target boards, and choose when you want them published. Our system handles the rest."
    },
    {
      question: "Is auto posting allowed by Pinterest?",
      answer: "Yes, Pinterest allows scheduling and auto-posting through approved third-party tools. We use Pinterest's official API, which means your account is safe. Just avoid spammy behavior like posting the same pin repeatedly."
    },
    {
      question: "How many pins can I schedule per day?",
      answer: "Pinterest recommends posting 15-25 pins per day for optimal growth. Our free plan allows up to 50 scheduled pins per month, while Pro users get unlimited scheduling. We also suggest safe posting intervals to protect your account."
    },
    {
      question: "Does scheduling affect my reach?",
      answer: "Not at all—in fact, it often improves reach. Scheduled posts through our API are treated the same as manual posts by Pinterest. The key advantage is consistency and optimal timing, which can significantly boost your engagement."
    },
    {
      question: "Do I need to keep my browser open?",
      answer: "No! Once you schedule a pin, our servers handle the posting. You can close your browser, shut down your computer, and even go on vacation. Your pins will publish exactly when scheduled."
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
        pagePath="/pinterest-pin-scheduler"
        title="Pinterest Pin Scheduler | Auto-Schedule Pins Free"
        description="Schedule your Pinterest pins at the perfect time. Use our free scheduler to automate posting, track analytics, and grow your Pinterest audience on autopilot."
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Navbar />
      
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="pt-32 pb-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Calendar className="w-4 h-4" />
                Smart Scheduling
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-6">
                Pinterest Pin Scheduler to Automate Your Posting
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                Stop manually posting pins every day. Our Pinterest scheduler lets you queue weeks of content, 
                post at optimal times, and grow your audience on autopilot—while you focus on creating great content.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild className="gap-2">
                  <Link to="/auth">
                    Start Scheduling Free <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/pricing">View Plans</Link>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-4">50 free scheduled pins/month • No credit card required</p>
            </div>
            
            {/* Preview Image */}
            <div className="relative rounded-2xl overflow-hidden border shadow-2xl">
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <div className="text-center p-8">
                  <Calendar className="w-16 h-16 text-primary mx-auto mb-4" />
                  <p className="text-lg text-muted-foreground">Scheduler Calendar Preview</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Scheduling Matters */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-center mb-4">
              Why Scheduling Matters on Pinterest
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
              Pinterest's algorithm rewards consistency. Here's why scheduling is essential for Pinterest growth.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {whySchedule.map((item, index) => (
                <div key={index} className="bg-background rounded-xl p-6 border text-center hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-center mb-4">
              Powerful Scheduling Features
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
              Everything you need to automate your Pinterest marketing and save hours every week.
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
            <h2 className="text-2xl font-bold mb-4">Ready to Put Your Pinterest on Autopilot?</h2>
            <p className="text-muted-foreground mb-6">Join creators who save 10+ hours per week with automated scheduling.</p>
            <Button size="lg" asChild className="gap-2">
              <Link to="/auth">
                Start Free Trial <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* How Scheduling Works */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-4">
              How Scheduling Works
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12">
              Three simple ways to schedule your Pinterest content
            </p>
            <div className="space-y-6">
              <div className="bg-muted/30 rounded-xl p-6 border">
                <h3 className="text-xl font-semibold mb-2">1. Queue & Time-Based Scheduling</h3>
                <p className="text-muted-foreground mb-3">
                  Set up time slots for each day of the week. Add pins to your queue and they'll automatically 
                  publish at your next available slot. Perfect for maintaining a consistent posting schedule.
                </p>
              </div>
              <div className="bg-muted/30 rounded-xl p-6 border">
                <h3 className="text-xl font-semibold mb-2">2. Calendar-Based Scheduling</h3>
                <p className="text-muted-foreground mb-3">
                  Pick specific dates and times for each pin. Ideal for seasonal content, product launches, 
                  or aligning pins with your blog publishing calendar.
                </p>
              </div>
              <div className="bg-muted/30 rounded-xl p-6 border">
                <h3 className="text-xl font-semibold mb-2">3. Bulk Upload & Auto-Schedule</h3>
                <p className="text-muted-foreground mb-3">
                  Upload 100+ pins at once and let our AI distribute them optimally over days or weeks. 
                  Great for batch content creation sessions.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Safe Posting */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-4xl">
            <div className="flex items-start gap-6 bg-background rounded-2xl p-8 border">
              <Shield className="w-12 h-12 text-green-500 shrink-0" />
              <div>
                <h2 className="text-2xl font-bold mb-4">
                  Safe Posting Limits (Pinterest Guidelines)
                </h2>
                <p className="text-muted-foreground mb-4">
                  We've built safety features into our scheduler to protect your Pinterest account:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <span>Automatic spacing between pins (no spam)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <span>Daily posting limits to stay within safe ranges</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <span>Duplicate content detection</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <span>Official Pinterest API integration</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-4">
              Use Cases
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12">
              Our scheduler is perfect for bloggers, e-commerce stores, affiliates, and agencies.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {useCases.map((useCase, index) => (
                <div key={index} className="bg-muted/30 rounded-xl p-6 border">
                  <h3 className="font-semibold mb-2">{useCase.title}</h3>
                  <p className="text-muted-foreground">{useCase.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-4">
              Free vs Pro Scheduling
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12">
              Start free and upgrade as your Pinterest grows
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
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center mb-12">
              Why Schedule Your Pins?
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Post consistently without manual work",
                "Reach your audience at peak times",
                "Maintain a steady content flow",
                "Track what works and optimize",
                "Free up time for content creation",
                "Grow your following faster"
              ].map((benefit, index) => (
                <div key={index} className="flex items-center gap-3 bg-muted/30 rounded-lg p-4 border">
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                  <span>{benefit}</span>
                </div>
              ))}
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
              Everything you need to know about Pinterest scheduling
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
              Start Scheduling Your Pins Today
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join creators who save 10+ hours per week with automated scheduling. 
              Start with 50 free scheduled pins—no credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="gap-2">
                <Link to="/auth">
                  Get Started Free <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/pinterest-pin-generator">Create Pins First</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <FooterNew />
    </>
  );
};

export default PinterestPinScheduler;
