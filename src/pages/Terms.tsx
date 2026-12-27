import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";
import { useSiteBranding } from "@/hooks/useSiteBranding";

const Terms = () => {
  const { siteName } = useSiteBranding();

  return (
    <div className="min-h-screen bg-background">
      <SEOHead 
        pagePath="/terms" 
        title={`Terms of Service - ${siteName}`}
        description={`Read ${siteName}'s terms of service. Understand your rights and responsibilities when using our Pinterest automation platform.`}
      />
      <Navbar />
      <main className="pt-32">
        {/* Hero Section */}
        <section className="py-16 md:py-20 bg-gradient-to-b from-secondary/50 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Terms of Service
              </h1>
              <p className="text-muted-foreground">
                Last updated: January 31, 2026
              </p>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="space-y-8 text-foreground">
                <div>
                  <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    By accessing or using {siteName} ("the Service"), you agree to be bound by 
                    these Terms of Service. If you do not agree to all the terms and conditions, you 
                    may not access or use the Service.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">2. Description of Service</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {siteName} is an AI-powered Pinterest pin generator and scheduler that helps 
                    users create, manage, and schedule Pinterest content. The Service includes features 
                    for AI pin generation, bulk creation, smart scheduling, and board management.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">3. User Accounts</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    To use certain features of the Service, you must create an account. You agree to:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                    <li>Provide accurate, current, and complete information</li>
                    <li>Maintain and update your information</li>
                    <li>Keep your password secure and confidential</li>
                    <li>Accept responsibility for all activities under your account</li>
                    <li>Notify us immediately of any unauthorized use</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">4. User Responsibilities</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    You agree not to:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                    <li>Violate any applicable laws or regulations</li>
                    <li>Infringe on intellectual property rights of others</li>
                    <li>Upload malicious code or attempt to hack the Service</li>
                    <li>Use the Service for spam or unauthorized advertising</li>
                    <li>Impersonate others or provide false information</li>
                    <li>Interfere with the proper functioning of the Service</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">5. Intellectual Property</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    The Service and its original content, features, and functionality are owned by 
                    {siteName} and are protected by international copyright, trademark, patent, 
                    trade secret, and other intellectual property laws. You retain ownership of content 
                    you create using the Service.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">6. Payment and Subscriptions</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Some features require a paid subscription. By subscribing, you agree to pay all 
                    applicable fees. Subscriptions automatically renew unless cancelled before the 
                    renewal date. Refunds are available within 14 days of purchase for paid plans.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">7. Service Limitations</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We strive to provide reliable service but cannot guarantee uninterrupted access. 
                    The Service may be subject to limitations, delays, and other problems inherent 
                    in internet and electronic communications. We are not responsible for any delays, 
                    delivery failures, or other damages resulting from such issues.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">8. Disclaimer of Warranties</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, 
                    EITHER EXPRESS OR IMPLIED. WE DO NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, 
                    TIMELY, SECURE, OR ERROR-FREE.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">9. Limitation of Liability</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    IN NO EVENT SHALL {siteName.toUpperCase()} BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, 
                    CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOSS OF PROFITS, DATA, OR OTHER 
                    INTANGIBLE LOSSES, RESULTING FROM YOUR USE OF THE SERVICE.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">10. Termination</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We may terminate or suspend your account immediately, without prior notice, for 
                    conduct that we believe violates these Terms or is harmful to other users, us, 
                    or third parties, or for any other reason at our sole discretion.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">11. Changes to Terms</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We reserve the right to modify these Terms at any time. We will notify users of 
                    material changes by posting the new Terms on this page. Your continued use of the 
                    Service after such changes constitutes acceptance of the new Terms.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">12. Contact Information</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    For questions about these Terms, please contact us at:
                  </p>
                  <p className="text-muted-foreground mt-4">
                    <strong className="text-foreground">Email:</strong> legal@pingen.pro<br />
                    <strong className="text-foreground">Address:</strong> {siteName}, Legal Department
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

export default Terms;
