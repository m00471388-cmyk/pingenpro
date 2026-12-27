import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import Pricing from "@/components/Pricing";
import SEOHead from "@/components/seo/SEOHead";
import { Button } from "@/components/ui/button";
import BackToTop from "@/components/ui/BackToTop";
import { Check, X, ArrowRight, Loader2 } from "lucide-react";
import { usePricingComparison, usePricingFAQ } from "@/hooks/usePricingContent";
import { useSiteBranding } from "@/hooks/useSiteBranding";

const PricingPage = () => {
  const { siteName } = useSiteBranding();
  const { data: comparisonFeatures, isLoading: loadingComparison } = usePricingComparison();
  const { data: pricingFAQ, isLoading: loadingFAQ } = usePricingFAQ();

  return (
    <div className="min-h-screen bg-background">
      <SEOHead 
        pagePath="/pricing" 
        title={`Pricing - Affordable Pinterest Automation Plans | ${siteName}`}
        description={`Simple, transparent pricing for ${siteName}. Choose the perfect plan for your Pinterest marketing needs. Start free, upgrade anytime.`}
      />
      <Navbar />
      <main className="pt-32">
        {/* Hero Section */}
        <section className="relative py-12 md:py-16 overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
          </div>
          
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-full text-sm font-medium text-primary mb-6">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 11H9v-2h2v2zm0-4H9V5h2v4z"/>
                </svg>
                Pricing Plans
              </div>
              
              {/* Title with gradient */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                <span className="bg-gradient-to-r from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent">
                  Simple, Transparent
                </span>
                <br />
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Pricing
                </span>
              </h1>
              
              {/* Description */}
              <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
                Choose the perfect plan for your needs. Start free, upgrade anytime.
                No hidden fees, cancel whenever.
              </p>
              
              {/* Trust indicators */}
              <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center">
                    <Check className="w-3 h-3 text-green-500" />
                  </div>
                  <span>14-day free trial</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center">
                    <Check className="w-3 h-3 text-green-500" />
                  </div>
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center">
                    <Check className="w-3 h-3 text-green-500" />
                  </div>
                  <span>Cancel anytime</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Cards */}
        <Pricing hideHeader />

        {/* Feature Comparison Table */}
        <section className="py-16 md:py-20 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl font-bold text-foreground text-center mb-12">
                Compare Plans
              </h2>
              {loadingComparison ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full bg-background rounded-2xl overflow-hidden shadow-sm border border-border/50">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left p-6 font-semibold text-foreground">Feature</th>
                        <th className="text-center p-6 font-semibold text-foreground">Starter</th>
                        <th className="text-center p-6 font-semibold text-primary bg-primary/5">Pro</th>
                        <th className="text-center p-6 font-semibold text-foreground">Business</th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonFeatures?.map((row, index) => (
                        <tr key={row.feature} className={index % 2 === 0 ? "bg-secondary/20" : ""}>
                          <td className="p-6 text-foreground font-medium">{row.feature}</td>
                          <td className="p-6 text-center">
                            {typeof row.starter === "boolean" ? (
                              row.starter ? (
                                <Check className="w-5 h-5 text-emerald-500 mx-auto" />
                              ) : (
                                <X className="w-5 h-5 text-muted-foreground/50 mx-auto" />
                              )
                            ) : (
                              <span className="text-muted-foreground">{row.starter}</span>
                            )}
                          </td>
                          <td className="p-6 text-center bg-primary/5">
                            {typeof row.pro === "boolean" ? (
                              row.pro ? (
                                <Check className="w-5 h-5 text-emerald-500 mx-auto" />
                              ) : (
                                <X className="w-5 h-5 text-muted-foreground/50 mx-auto" />
                              )
                            ) : (
                              <span className="text-foreground font-medium">{row.pro}</span>
                            )}
                          </td>
                          <td className="p-6 text-center">
                            {typeof row.business === "boolean" ? (
                              row.business ? (
                                <Check className="w-5 h-5 text-emerald-500 mx-auto" />
                              ) : (
                                <X className="w-5 h-5 text-muted-foreground/50 mx-auto" />
                              )
                            ) : (
                              <span className="text-muted-foreground">{row.business}</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Pricing FAQ */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold text-foreground text-center mb-12">
                Frequently Asked Questions
              </h2>
              {loadingFAQ ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : (
                <div className="space-y-6">
                  {pricingFAQ?.map((item) => (
                    <div key={item.question} className="bg-secondary/30 rounded-2xl p-6 border border-border/50">
                      <h3 className="font-semibold text-foreground mb-2">{item.question}</h3>
                      <p className="text-muted-foreground">{item.answer}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-20 bg-gradient-to-b from-background to-secondary/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Still Have Questions?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our team is here to help. Contact us for personalized recommendations 
                or to discuss enterprise solutions.
              </p>
              <a href="/contact">
                <Button className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-semibold px-8 py-6 rounded-xl shadow-lg group">
                  <span>Contact Sales</span>
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
          </div>
        </section>
      </main>
      <FooterNew />
      <BackToTop />
    </div>
  );
};

export default PricingPage;