import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";
import { useSiteBranding } from "@/hooks/useSiteBranding";

const Privacy = () => {
  const { siteName } = useSiteBranding();

  return (
    <div className="min-h-screen bg-background">
      <SEOHead 
        pagePath="/privacy" 
        title={`Privacy Policy - ${siteName}`}
        description={`Read ${siteName}'s privacy policy. Learn how we collect, use, and protect your personal information.`}
      />
      <Navbar />
      <main className="pt-32">
        {/* Hero Section */}
        <section className="py-16 md:py-20 bg-gradient-to-b from-secondary/50 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Privacy Policy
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
            <div className="max-w-3xl mx-auto prose prose-lg">
              <div className="space-y-8 text-foreground">
                <div>
                  <h2 className="text-2xl font-bold mb-4">1. Introduction</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {siteName} ("we," "our," or "us") is committed to protecting your privacy. 
                    This Privacy Policy explains how we collect, use, disclose, and safeguard your 
                    information when you use our Pinterest pin generator and scheduler service.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">2. Information We Collect</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We collect information you provide directly to us, including:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                    <li>Account information (name, email address, password)</li>
                    <li>Profile information and preferences</li>
                    <li>Pinterest account connection data</li>
                    <li>Content you create using our tools (pins, titles, descriptions)</li>
                    <li>Payment information (processed securely by our payment providers)</li>
                    <li>Communications with our support team</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">3. How We Use Your Information</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We use the information we collect to:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                    <li>Provide, maintain, and improve our services</li>
                    <li>Process transactions and send related information</li>
                    <li>Send technical notices, updates, and support messages</li>
                    <li>Respond to your comments, questions, and requests</li>
                    <li>Monitor and analyze usage trends and preferences</li>
                    <li>Personalize and improve your experience</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">4. Data Sharing</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We do not sell, trade, or otherwise transfer your personal information to outside 
                    parties except as described in this policy. We may share information with trusted 
                    third parties who assist us in operating our service, conducting our business, or 
                    serving you, so long as those parties agree to keep this information confidential.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">5. Data Security</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We implement appropriate security measures to protect your personal information 
                    against unauthorized access, alteration, disclosure, or destruction. However, no 
                    method of transmission over the Internet is 100% secure, and we cannot guarantee 
                    absolute security.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">6. Your Rights</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    You have the right to:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                    <li>Access and receive a copy of your personal data</li>
                    <li>Rectify or update your personal information</li>
                    <li>Request deletion of your personal data</li>
                    <li>Object to processing of your personal data</li>
                    <li>Data portability</li>
                    <li>Withdraw consent at any time</li>
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">7. Cookies</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We use cookies and similar tracking technologies to track activity on our service 
                    and store certain information. You can instruct your browser to refuse all cookies 
                    or to indicate when a cookie is being sent. However, if you do not accept cookies, 
                    you may not be able to use some portions of our service.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">8. Changes to This Policy</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We may update our Privacy Policy from time to time. We will notify you of any 
                    changes by posting the new Privacy Policy on this page and updating the "Last 
                    updated" date at the top of this policy.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold mb-4">9. Contact Us</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    If you have any questions about this Privacy Policy, please contact us at:
                  </p>
                  <p className="text-muted-foreground mt-4">
                    <strong className="text-foreground">Email:</strong> privacy@pingen.pro<br />
                    <strong className="text-foreground">Address:</strong> {siteName}, Privacy Team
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

export default Privacy;
