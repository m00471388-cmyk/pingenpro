import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShieldCheck } from "lucide-react";
import AuthForm from "./AuthForm";
import { usePromotions } from "@/hooks/usePromotions";
import GoogleButton from "./GoogleButton";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { useAuth } from "@/contexts/AuthContext";

export interface PlanContext {
  name: string;
  price: number;
  interval: string;
}

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: "login" | "signup";
  planContext?: PlanContext | null;
}

const AuthModal = ({ isOpen, onClose, defaultTab = "login", planContext }: AuthModalProps) => {
  const [activeTab, setActiveTab] = useState<string>(defaultTab);
  const { user } = useAuth();
  const { isActive: promoActive, discountPercent, showBadgeOnAuth, couponCode } = usePromotions();

  useEffect(() => {
    if (isOpen && user) {
      onClose();
    }
  }, [user, isOpen, onClose]);

  const hasPlan = planContext && planContext.price > 0;
  const showPromoBadge = promoActive && showBadgeOnAuth;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[440px] p-0 overflow-hidden">
        {/* Pinterest-style access grant header */}
        <div className="bg-gradient-to-br from-primary/5 to-accent/5 p-6 pb-4">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-2">
              {hasPlan ? (
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                  <ShieldCheck className="w-5 h-5 text-white" />
                </div>
              ) : (
                <BrandIcon size="md" />
              )}
              <div className="flex-1">
                <DialogTitle className="text-xl font-bold">
                  {hasPlan
                    ? "Sign in to continue"
                    : activeTab === "login"
                    ? "Welcome Back"
                    : "Get Started"}
                </DialogTitle>
              </div>
              {showPromoBadge && (
                <span className="inline-flex items-center gap-1 bg-gradient-to-r from-primary to-accent text-primary-foreground text-xs font-bold px-2.5 py-1 rounded-full animate-pulse">
                  {discountPercent}% OFF
                </span>
              )}
            </div>
            {hasPlan ? (
              <div className="mt-2">
                <p className="text-muted-foreground text-sm">
                  Sign in to subscribe to{" "}
                  <span className="font-semibold text-foreground">{planContext.name}</span>
                  {" — "}
                  <span className="font-bold text-primary">
                    ${planContext.price}/{planContext.interval}
                  </span>
                </p>
                <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <ShieldCheck className="w-3.5 h-3.5 text-green-500" />
                  <span>Secure checkout via Stripe</span>
                </div>
              </div>
            ) : (
              <p className="text-muted-foreground text-sm">
                {activeTab === "login"
                  ? "Sign in to continue creating amazing pins"
                  : "Create your account and start designing"}
                {showPromoBadge && couponCode && (
                  <span className="block mt-1 text-primary font-semibold">
                    Use code <span className="font-mono">{couponCode}</span> for {discountPercent}% off!
                  </span>
                )}
              </p>
            )}
          </DialogHeader>
        </div>

        <div className="p-6 pt-2">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-5">
              <TabsTrigger value="login">Log In</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="space-y-4">
              <GoogleButton mode="login" onSuccess={onClose} />
              
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    Or continue with email
                  </span>
                </div>
              </div>

              <AuthForm mode="login" onSuccess={onClose} />
            </TabsContent>

            <TabsContent value="signup" className="space-y-4">
              <GoogleButton mode="signup" onSuccess={onClose} />
              
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    Or continue with email
                  </span>
                </div>
              </div>

              <AuthForm mode="signup" onSuccess={onClose} />
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal;
