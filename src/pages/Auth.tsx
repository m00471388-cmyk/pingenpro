import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import AuthForm from "@/components/auth/AuthForm";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";
import GoogleButton from "@/components/auth/GoogleButton";
import { CompactLoader } from "@/components/ui/PageLoader";
import { Sparkles, Pin, Zap, Star, Quote } from "lucide-react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSiteBranding } from "@/hooks/useSiteBranding";
import { SEOHead } from "@/components/seo/SEOHead";

const Auth = () => {
  const { siteName } = useSiteBranding();
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) {
      window.location.href = "/";
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-50 via-white to-pink-50">
        <CompactLoader message="Checking your session..." />
      </div>
    );
  }

  if (user) return null;

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-rose-50 via-white to-pink-50 relative overflow-hidden">
      <SEOHead pagePath="/auth" title="Sign In | PinGen Pro" description="Sign in or create your PinGen Pro account to start generating Pinterest pins with AI." noIndex={true} />
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 text-primary/10 animate-bounce" style={{ animationDuration: "3s" }}>
          <Pin className="w-12 h-12 rotate-12" />
        </div>
        <div className="absolute top-40 right-20 text-accent/10 animate-bounce" style={{ animationDuration: "4s", animationDelay: "1s" }}>
          <Pin className="w-8 h-8 -rotate-12" />
        </div>
        <div className="absolute bottom-32 left-20 text-primary/10 animate-bounce" style={{ animationDuration: "3.5s", animationDelay: "0.5s" }}>
          <Pin className="w-10 h-10 rotate-45" />
        </div>
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-accent/20 to-primary/20 rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-1/4 text-amber-400/30">
          <Star className="w-4 h-4 fill-current" />
        </div>
      </div>

      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 items-center justify-center p-12 relative">
        {/* Animated gradient mesh */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_20%_50%,hsl(var(--primary)/0.08),transparent_70%)]" />
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_80%_20%,hsl(var(--accent)/0.06),transparent_60%)]" />
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_50%_80%,hsl(var(--primary)/0.04),transparent_50%)]" />
        </div>

        <div className="max-w-md text-center relative z-10">
          {/* Logo */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <BrandIcon size="xl" className="shadow-2xl shadow-primary/40 transform hover:scale-105 transition-transform duration-300" />
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center animate-pulse">
                <Zap className="w-3 h-3 text-white fill-white" />
              </div>
            </div>
          </div>
          
           <h1 className="text-4xl font-bold text-foreground mb-3">
            {siteName}
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            AI-Powered Pinterest Pin Generator
          </p>
          
          {/* Features */}
          <div className="space-y-4 text-left">
            {[
              { icon: Sparkles, title: "AI-Powered Generation", desc: "Create stunning pins in seconds", color: "primary" },
              { icon: Pin, title: "100+ Templates", desc: "Professional designs ready to use", color: "accent" },
              { icon: Zap, title: "RSS Auto-Import", desc: "Turn blog posts into pins automatically", color: "amber-500" },
            ].map((feat, i) => (
              <div
                key={i}
                className="flex items-center gap-4 p-4 bg-white/60 rounded-xl backdrop-blur-sm border border-white/80 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className={`w-10 h-10 rounded-lg bg-${feat.color}/10 flex items-center justify-center`}>
                  <feat.icon className={`w-5 h-5 text-${feat.color}`} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{feat.title}</h3>
                  <p className="text-sm text-muted-foreground">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div className="mt-8 p-4 bg-white/40 backdrop-blur-sm rounded-xl border border-white/60 text-left">
            <Quote className="w-4 h-4 text-primary/40 mb-2" />
            <p className="text-sm text-muted-foreground italic leading-relaxed">
              "{siteName} saved me 10+ hours a week. My Pinterest traffic tripled in just 2 months!"
            </p>
            <p className="text-xs text-primary font-semibold mt-2">— Sarah M., Content Creator</p>
          </div>
        </div>
      </div>

      {/* Right Side - Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden mb-8 text-center">
            <a href="/" className="inline-flex items-center gap-3 group">
              <div className="relative">
                <BrandIcon size="lg" className="shadow-xl shadow-primary/30 group-hover:shadow-primary/50 transition-all duration-300 group-hover:scale-105" />
              </div>
              <div className="flex flex-col text-left">
                 <span className="font-bold text-2xl text-foreground tracking-tight">
                    {siteName}
                  </span>
                <span className="text-xs text-muted-foreground font-medium tracking-wide">
                  AI Pinterest Studio
                </span>
              </div>
            </a>
          </div>

          {/* Auth Card */}
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/80 p-8 lg:p-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary" />
            
            {/* Welcome */}
            <div className="text-center mb-6">
              <div className="hidden lg:flex justify-center mb-4">
                <a href="/" className="group">
                  <BrandIcon size="lg" className="shadow-lg shadow-primary/25 group-hover:shadow-primary/40 transition-all duration-300 group-hover:scale-105" />
                </a>
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
                {activeTab === "login" ? "Welcome Back!" : "Get Started"}
              </h2>
              <p className="text-muted-foreground text-sm">
                {activeTab === "login" 
                  ? "Sign in to continue creating amazing pins" 
                  : "Create your free account and start designing"}
              </p>
            </div>

            {showForgotPassword ? (
              <ForgotPasswordForm onBack={() => setShowForgotPassword(false)} />
            ) : (
              <>
                {/* Google Button */}
                <GoogleButton mode={activeTab} onSuccess={() => window.location.href = "/"} />

                {/* Divider */}
                <div className="relative my-5">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border/50" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-white/80 px-3 text-muted-foreground">
                      or continue with email
                    </span>
                  </div>
                </div>

                {/* Tabs */}
                <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "login" | "signup")}>
                  <TabsList className="grid w-full grid-cols-2 mb-5 bg-muted/50 p-1 rounded-xl">
                    <TabsTrigger 
                      value="login" 
                      className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm transition-all"
                    >
                      Sign In
                    </TabsTrigger>
                    <TabsTrigger 
                      value="signup" 
                      className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm transition-all"
                    >
                      Sign Up
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="login" className="mt-0">
                    <AuthForm mode="login" onSuccess={() => window.location.href = "/"} onForgotPassword={() => setShowForgotPassword(true)} />
                  </TabsContent>

                  <TabsContent value="signup" className="mt-0">
                    <AuthForm mode="signup" onSuccess={() => window.location.href = "/"} />
                  </TabsContent>
                </Tabs>
              </>
            )}
          </div>

          {/* Footer */}
          <div className="mt-6 text-center text-sm text-muted-foreground">
            <p>
              By continuing, you agree to our{" "}
              <a href="/terms" className="text-primary hover:underline font-medium">Terms</a>
              {" "}and{" "}
              <a href="/privacy" className="text-primary hover:underline font-medium">Privacy Policy</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
