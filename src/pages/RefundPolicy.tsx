import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";
import { useSiteBranding } from "@/hooks/useSiteBranding";

const RefundPolicy = () => {
  const { siteName } = useSiteBranding();

  return (
    <div className="min-h-screen bg-background">
      <SEOHead 
        pagePath="/refund-policy" 
        title={`Refund Policy - ${siteName}`}
        description={`Read ${siteName}'s refund policy. Learn about our refund process, eligibility, and how to request a refund.`}
      />
      <Navbar />
      <main className="pt-32">
        <section className="py-16 md:py-20 bg-gradient-to-b from-secondary/50 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Refund Policy
              </h1>
              <p className="text-muted-foreground">
                Last updated: February 21, 2026
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto prose prose-lg">
              <div className="space-y-8 text-foreground">
                <div>
                  <h2 className="text-2xl font-bold mb-4">1. Overview</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    At {siteName}, we want you to be completely satisfied with your subscription. 
                    This Refund Policy outlines the terms and conditions under which refunds may be 
                    issued for our subscription-based services.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">2. Subscription Cancellation</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    You may cancel your subscription at any time through your account settings or 
                    the Stripe Customer Portal. Upon cancellation, you will retain access to your 
                    paid features until the end of your current billing period. No further charges 
                    will be applied after cancellation.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">3. Refund Eligibility</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We offer refunds under the following circumstances:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                    <li>You request a refund within 7 days of your initial subscription purchase</li>
                    <li>You were charged after a failed cancellation attempt due to a technical issue</li>
                    <li>You were charged incorrectly or duplicated charges occurred</li>
                    <li>The service was significantly unavailable during your billing period</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">4. Non-Refundable Items</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    The following are generally not eligible for refunds:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                    <li>Subscription fees after the 7-day refund window</li>
                    <li>Partial month refunds for mid-cycle cancellations</li>
                    <li>Credits or features already consumed during the billing period</li>
                    <li>Promotional or discounted subscriptions (unless required by law)</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">5. How to Request a Refund</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    To request a refund, please follow these steps:
                  </p>
                  <ol className="list-decimal list-inside text-muted-foreground space-y-2 ml-4">
                    <li>Contact our support team via the Contact page or email</li>
                    <li>Include your account email address and the reason for your refund request</li>
                    <li>Provide the transaction ID or invoice number if available</li>
                  </ol>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    We will review your request and respond within 3-5 business days. Approved 
                    refunds will be processed to the original payment method within 5-10 business days.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">6. Annual Subscriptions</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    For annual subscriptions, refunds are available within 14 days of the initial 
                    purchase. After this period, you may cancel your subscription, and it will remain 
                    active until the end of the annual billing cycle. Pro-rated refunds for annual 
                    plans may be considered on a case-by-case basis.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">7. Chargebacks</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We encourage you to contact us directly before initiating a chargeback with your 
                    bank or credit card company. We are committed to resolving any billing disputes 
                    promptly and fairly. Unauthorized chargebacks may result in account suspension.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">8. Changes to This Policy</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We reserve the right to modify this Refund Policy at any time. Changes will be 
                    posted on this page with an updated "Last updated" date. Continued use of the 
                    service after changes constitutes acceptance of the revised policy.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">9. Contact Us</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    If you have any questions about this Refund Policy, please contact us at:
                  </p>
                  <p className="text-muted-foreground mt-4">
                    <strong className="text-foreground">Email:</strong> support@pingen.pro<br />
                    <strong className="text-foreground">Contact Page:</strong> <a href="/contact" className="text-primary hover:underline">/contact</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <FooterNew />
    </div>
  );
};

export default RefundPolicy;
