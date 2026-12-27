import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import PageLoader from "@/components/ui/PageLoader";

import MaintenanceGuard from "@/components/MaintenanceGuard";
import DynamicThemeProvider from "@/components/DynamicThemeProvider";

// Eagerly loaded pages (critical path)
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import ResetPassword from "./pages/ResetPassword";
import NotFound from "./pages/NotFound";

// Lazy loaded pages for better performance
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Features = lazy(() => import("./pages/Features"));
const PricingPage = lazy(() => import("./pages/PricingPage"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const CookiePolicy = lazy(() => import("./pages/CookiePolicy"));
const RefundPolicy = lazy(() => import("./pages/RefundPolicy"));

const Templates = lazy(() => import("./pages/Templates"));
const Profile = lazy(() => import("./pages/Profile"));
const Generate = lazy(() => import("./pages/Generate"));
const PaymentSuccess = lazy(() => import("./pages/PaymentSuccess"));
const PaymentCanceled = lazy(() => import("./pages/PaymentCanceled"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Scheduled = lazy(() => import("./pages/Scheduled"));
const Drafts = lazy(() => import("./pages/Drafts"));
const KeywordResearch = lazy(() => import("./pages/KeywordResearch"));
const PinterestCallback = lazy(() => import("./pages/PinterestCallback"));
const KeywordPinGenerator = lazy(() => import("./pages/KeywordPinGenerator"));
const ThirtyDayPlan = lazy(() => import("./pages/ThirtyDayPlan"));
const History = lazy(() => import("./pages/History"));

// SEO Landing Pages (lazy loaded - public facing)
const PinterestPinGenerator = lazy(() => import("./pages/seo/PinterestPinGenerator"));
const PinterestPinScheduler = lazy(() => import("./pages/seo/PinterestPinScheduler"));
const RssToPinterest = lazy(() => import("./pages/seo/RssToPinterest"));
const UrlToPinterest = lazy(() => import("./pages/seo/UrlToPinterest"));
const BlogToPinterest = lazy(() => import("./pages/seo/BlogToPinterest"));
const BulkPinterestPins = lazy(() => import("./pages/seo/BulkPinterestPins"));

// Free Tool Pages (lazy loaded - public facing)
const PinterestTitleGenerator = lazy(() => import("./pages/tools/PinterestTitleGenerator"));
const PinterestDescriptionGenerator = lazy(() => import("./pages/tools/PinterestDescriptionGenerator"));
const PinterestHashtagGenerator = lazy(() => import("./pages/tools/PinterestHashtagGenerator"));
const PinterestImageSizeChecker = lazy(() => import("./pages/tools/PinterestImageSizeChecker"));
const PinterestCharacterCounter = lazy(() => import("./pages/tools/PinterestCharacterCounter"));

// Template Category Pages (lazy loaded - public facing)
const BlogPinTemplates = lazy(() => import("./pages/templates/BlogPinTemplates"));
const AffiliatePinTemplates = lazy(() => import("./pages/templates/AffiliatePinTemplates"));
const QuotePinTemplates = lazy(() => import("./pages/templates/QuotePinTemplates"));
const RecipePinTemplates = lazy(() => import("./pages/templates/RecipePinTemplates"));
const HowToPinTemplates = lazy(() => import("./pages/templates/HowToPinTemplates"));
const ListiclePinTemplates = lazy(() => import("./pages/templates/ListiclePinTemplates"));
const ReviewPinTemplates = lazy(() => import("./pages/templates/ReviewPinTemplates"));
const TutorialPinTemplates = lazy(() => import("./pages/templates/TutorialPinTemplates"));
const FreebiePinTemplates = lazy(() => import("./pages/templates/FreebiePinTemplates"));
const ComparisonPinTemplates = lazy(() => import("./pages/templates/ComparisonPinTemplates"));

// Admin pages (direct imports - no lazy loading for faster admin access)
import AdminDashboard from "./pages/admin/Dashboard";
import AdminUsers from "./pages/admin/Users";
import AdminSubscriptions from "./pages/admin/Subscriptions";
import AdminSettings from "./pages/admin/Settings";
import AdminPlans from "./pages/admin/Plans";
import AdminBlog from "./pages/admin/BlogAdmin";
import AdminSEO from "./pages/admin/SEO";
import AdminAppearance from "./pages/admin/Appearance";
import AdminSetup from "./pages/admin/AdminSetup";
import FooterAdmin from "./pages/admin/FooterAdmin";
import SEOGenerator from "./pages/admin/SEOGenerator";
import ImageGenerator from "./pages/admin/ImageGenerator";
import ContactMessages from "./pages/admin/ContactMessages";
import HomepageAdmin from "./pages/admin/HomepageAdmin";
import PricingAdmin from "./pages/admin/PricingAdmin";
import AISettings from "./pages/admin/AISettings";
import PinterestSettings from "./pages/admin/PinterestSettings";
import AdminFeatureFlags from "./pages/admin/FeatureFlags";
import AdminReferrals from "./pages/admin/Referrals";
import AdminApiKeys from "./pages/admin/ApiKeys";
import ApiMonitoring from "./pages/admin/ApiMonitoring";

// Lazy loaded public pages
const ApiDocs = lazy(() => import("./pages/ApiDocs"));

// Protected Route (eagerly loaded for auth checks)
import ProtectedRoute from "@/components/auth/ProtectedRoute";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <DynamicThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <MaintenanceGuard>
            <Suspense fallback={<PageLoader message="Loading page..." />}>
              <Routes>
                {/* Core Public Pages */}
                <Route path="/" element={<Index />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/features" element={<Features />} />
                <Route path="/pricing" element={<PricingPage />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/cookie-policy" element={<CookiePolicy />} />
                <Route path="/refund-policy" element={<RefundPolicy />} />
                <Route path="/templates" element={<Templates />} />
                
                <Route path="/payment-success" element={<PaymentSuccess />} />
                <Route path="/payment-canceled" element={<PaymentCanceled />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogPost />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route path="/api-docs" element={<ApiDocs />} />
                <Route path="/pinterest-callback" element={<PinterestCallback />} />

                {/* SEO Landing Pages (Public, Indexed) */}
                <Route path="/pinterest-pin-generator" element={<PinterestPinGenerator />} />
                <Route path="/pinterest-pin-scheduler" element={<PinterestPinScheduler />} />
                <Route path="/rss-to-pinterest" element={<RssToPinterest />} />
                <Route path="/url-to-pinterest" element={<UrlToPinterest />} />
                <Route path="/blog-to-pinterest" element={<BlogToPinterest />} />
                <Route path="/bulk-pinterest-pins" element={<BulkPinterestPins />} />

                {/* Free Tool Pages (Public, Indexed) */}
                <Route path="/pinterest-title-generator" element={<PinterestTitleGenerator />} />
                <Route path="/pinterest-description-generator" element={<PinterestDescriptionGenerator />} />
                <Route path="/pinterest-hashtag-generator" element={<PinterestHashtagGenerator />} />
                <Route path="/pinterest-image-size-checker" element={<PinterestImageSizeChecker />} />
                <Route path="/pinterest-character-counter" element={<PinterestCharacterCounter />} />

                {/* Template Category Pages (Public, Indexed) */}
                <Route path="/pinterest-blog-pin-templates" element={<BlogPinTemplates />} />
                <Route path="/pinterest-affiliate-pin-templates" element={<AffiliatePinTemplates />} />
                <Route path="/pinterest-quote-pin-templates" element={<QuotePinTemplates />} />
                <Route path="/pinterest-recipe-pin-templates" element={<RecipePinTemplates />} />
                <Route path="/pinterest-how-to-pin-templates" element={<HowToPinTemplates />} />
                <Route path="/pinterest-listicle-pin-templates" element={<ListiclePinTemplates />} />
                <Route path="/pinterest-review-pin-templates" element={<ReviewPinTemplates />} />
                <Route path="/pinterest-tutorial-pin-templates" element={<TutorialPinTemplates />} />
                <Route path="/pinterest-freebie-pin-templates" element={<FreebiePinTemplates />} />
                <Route path="/pinterest-comparison-pin-templates" element={<ComparisonPinTemplates />} />

                {/* Protected User Routes */}
                <Route
                  path="/keyword-research"
                  element={
                    <ProtectedRoute>
                      <KeywordResearch />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/keyword-pins"
                  element={
                    <ProtectedRoute>
                      <KeywordPinGenerator />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/30-day-plan"
                  element={
                    <ProtectedRoute>
                      <ThirtyDayPlan />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/generate"
                  element={
                    <ProtectedRoute>
                      <Generate />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/scheduled"
                  element={
                    <ProtectedRoute>
                      <Scheduled />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/drafts"
                  element={
                    <ProtectedRoute>
                      <Drafts />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/history"
                  element={
                    <ProtectedRoute>
                      <History />
                    </ProtectedRoute>
                  }
                />

                {/* Admin Routes (No lazy loading) */}
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute requireAdmin>
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/users"
                  element={
                    <ProtectedRoute requireAdmin>
                      <AdminUsers />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/subscriptions"
                  element={
                    <ProtectedRoute requireAdmin>
                      <AdminSubscriptions />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/settings"
                  element={
                    <ProtectedRoute requireAdmin>
                      <AdminSettings />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/plans"
                  element={
                    <ProtectedRoute requireAdmin>
                      <AdminPlans />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/blog"
                  element={
                    <ProtectedRoute requireAdmin>
                      <AdminBlog />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/seo"
                  element={
                    <ProtectedRoute requireAdmin>
                      <AdminSEO />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/appearance"
                  element={
                    <ProtectedRoute requireAdmin>
                      <AdminAppearance />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/setup"
                  element={
                    <ProtectedRoute requireAdmin>
                      <AdminSetup />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/footer"
                  element={
                    <ProtectedRoute requireAdmin>
                      <FooterAdmin />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/seo-generator"
                  element={
                    <ProtectedRoute requireAdmin>
                      <SEOGenerator />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/image-generator"
                  element={
                    <ProtectedRoute requireAdmin>
                      <ImageGenerator />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/contact-messages"
                  element={
                    <ProtectedRoute requireAdmin>
                      <ContactMessages />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/homepage"
                  element={
                    <ProtectedRoute requireAdmin>
                      <HomepageAdmin />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/pricing"
                  element={
                    <ProtectedRoute requireAdmin>
                      <PricingAdmin />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/ai-settings"
                  element={
                    <ProtectedRoute requireAdmin>
                      <AISettings />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/pinterest"
                  element={
                    <ProtectedRoute requireAdmin>
                      <PinterestSettings />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/feature-flags"
                  element={
                    <ProtectedRoute requireAdmin>
                      <AdminFeatureFlags />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/referrals"
                  element={
                    <ProtectedRoute requireAdmin>
                      <AdminReferrals />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/api-keys"
                  element={
                    <ProtectedRoute requireAdmin>
                      <AdminApiKeys />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin/api-monitoring"
                  element={
                    <ProtectedRoute requireAdmin>
                      <ApiMonitoring />
                    </ProtectedRoute>
                  }
                />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </MaintenanceGuard>
        </BrowserRouter>
      </TooltipProvider>
      </DynamicThemeProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
