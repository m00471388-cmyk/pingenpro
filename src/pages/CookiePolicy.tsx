import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";
import BackToTop from "@/components/ui/BackToTop";
import { useSiteBranding } from "@/hooks/useSiteBranding";

const CookiePolicy = () => {
  const { siteName } = useSiteBranding();

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        pagePath="/cookie-policy"
        title={`Cookie Policy - ${siteName}`}
        description={`Learn how ${siteName} uses cookies to improve your experience on our Pinterest automation platform.`}
      />
      <Navbar />
      <main className="pt-32">
        <section className="py-16 md:py-20 bg-gradient-to-b from-secondary/50 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Cookie Policy</h1>
              <p className="text-muted-foreground">Last updated: February 12, 2026</p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto space-y-8 text-foreground">
              <div>
                <h2 className="text-2xl font-bold mb-4">1. What Are Cookies</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Cookies are small text files stored on your device when you visit a website. They help 
                  the site remember your preferences and improve your browsing experience. {siteName} uses 
                  cookies to provide essential functionality and understand how our platform is used.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">2. How We Use Cookies</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">We use the following types of cookies:</p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                  <li><strong className="text-foreground">Essential Cookies:</strong> Required for authentication, session management, and core platform features. Without these, {siteName} cannot function properly.</li>
                  <li><strong className="text-foreground">Preference Cookies:</strong> Remember your settings such as theme preferences and language choices.</li>
                  <li><strong className="text-foreground">Analytics Cookies:</strong> Help us understand how visitors interact with our platform so we can improve the user experience.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">3. Third-Party Cookies</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Some cookies are placed by third-party services that appear on our pages. These include:
                </p>
                <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4 mt-4">
                  <li><strong className="text-foreground">Stripe:</strong> For secure payment processing and fraud prevention.</li>
                  <li><strong className="text-foreground">Pinterest:</strong> When you connect your Pinterest account for pin scheduling.</li>
                  <li><strong className="text-foreground">Authentication Providers:</strong> When using Google Sign-In or other social login options.</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">4. Managing Cookies</h2>
                <p className="text-muted-foreground leading-relaxed">
                  You can control and manage cookies through your browser settings. Most browsers allow you 
                  to refuse or delete cookies. Please note that disabling essential cookies may affect the 
                  functionality of {siteName}. Refer to your browser's help documentation for instructions 
                  on how to manage cookies.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">5. Updates to This Policy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may update this Cookie Policy from time to time to reflect changes in our practices 
                  or for other operational, legal, or regulatory reasons. We encourage you to review this 
                  page periodically.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-4">6. Contact Us</h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you have questions about our use of cookies, please contact us at:
                </p>
                <p className="text-muted-foreground mt-4">
                  <strong className="text-foreground">Email:</strong> support@pingen.pro
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <FooterNew />
      <BackToTop />
    </div>
  );
};

export default CookiePolicy;
