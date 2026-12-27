import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ValueProofBar from "@/components/ValueProofBar";
import ThirtyDayPlanHighlight from "@/components/ThirtyDayPlanHighlight";
import FeaturesGrid from "@/components/FeaturesGrid";
import TemplateGalleryPreview from "@/components/TemplateGalleryPreview";
import HowItWorks from "@/components/HowItWorks";
import TrustedBy from "@/components/TrustedBy";
import FreeToolsSection from "@/components/FreeToolsSection";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import FooterNew from "@/components/FooterNew";
import SEOHead from "@/components/seo/SEOHead";
import BackToTop from "@/components/ui/BackToTop";
import EmailPopup from "@/components/EmailPopup";
import StructuredData from "@/components/seo/StructuredData";
import { buildOrganization, buildWebApplication, buildFAQPage } from "@/lib/structuredData";
import { defaultFAQContent } from "@/hooks/useHomepageContent";

const homepageStructuredData = [
  buildOrganization("PinGen", "https://pingen.io"),
  buildWebApplication({
    name: "PinGen - Pinterest Pin Generator",
    description: "Create high-converting Pinterest pins in minutes. AI-powered pin generator to design, optimize, and schedule 30 days of content fast.",
    url: "https://pingen.io",
    category: "DesignApplication",
  }),
  buildFAQPage(defaultFAQContent),
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <SEOHead pagePath="/" />
      <StructuredData data={homepageStructuredData} />
      <Navbar />
      <main>
        <Hero />
        <ValueProofBar />
        <ThirtyDayPlanHighlight />
        <FeaturesGrid />
        <TemplateGalleryPreview />
        <HowItWorks />
        <TrustedBy />
        <FreeToolsSection />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTASection />
      </main>
      <FooterNew />
      <BackToTop />
      <EmailPopup currentPath="/" />
    </div>
  );
};

export default Index;
