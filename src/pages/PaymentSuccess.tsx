import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle, ArrowRight, Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useSubscription } from "@/hooks/useSubscription";
import Navbar from "@/components/Navbar";
import { useToast } from "@/hooks/use-toast";
import { SEOHead } from "@/components/seo/SEOHead";

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { refetch } = useSubscription();
  const { toast } = useToast();
  const [syncing, setSyncing] = useState(true);
  const [planName, setPlanName] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  const syncSubscription = async () => {
    if (!user) {
      setSyncing(false);
      return;
    }

    try {
      const { data, error } = await supabase.functions.invoke("check-subscription");
      
      if (error) {
        console.error("Error syncing subscription:", error);
        toast({
          title: "Sync Error",
          description: "Failed to sync subscription. Try refreshing.",
          variant: "destructive",
        });
      } else if (data?.plan_id && data.plan_id !== "free") {
        setPlanName(data.plan_id);
        // Refetch subscription data in the hook
        if (refetch) {
          await refetch();
        }
        toast({
          title: "Subscription Activated!",
          description: `Your ${data.plan_id.toUpperCase()} plan is now active.`,
        });
      } else if (retryCount < 3) {
        // Stripe webhook might not have processed yet, retry
        setRetryCount(prev => prev + 1);
        setTimeout(syncSubscription, 2000);
        return;
      }
    } catch (error) {
      console.error("Error syncing subscription:", error);
    } finally {
      setSyncing(false);
    }
  };

  useEffect(() => {
    // Delay to allow Stripe webhook to process
    const timer = setTimeout(syncSubscription, 2000);
    return () => clearTimeout(timer);
  }, [user]);

  const handleManualRefresh = async () => {
    setSyncing(true);
    setRetryCount(0);
    await syncSubscription();
  };

  return (
    <div className="min-h-screen bg-background">
      <SEOHead pagePath="/payment-success" title="Payment Successful | PinGen Pro" description="Your payment was successful." noIndex={true} />
      <Navbar />
      
      <main className="container mx-auto px-4 pt-32 pb-16">
        <div className="max-w-md mx-auto text-center space-y-6">
          <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Payment Successful!</h1>
            <p className="text-muted-foreground">
              {syncing ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Activating your subscription...
                </span>
              ) : planName ? (
                `Your ${planName.toUpperCase()} plan is now active!`
              ) : (
                "Thank you for your purchase. Your subscription has been activated."
              )}
            </p>
          </div>

          {!syncing && !planName && (
            <Button
              onClick={handleManualRefresh}
              variant="outline"
              className="gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              Refresh Subscription Status
            </Button>
          )}

          <div className="space-y-3 pt-4">
            <Button
              onClick={() => navigate("/generate")}
              className="w-full bg-gradient-to-r from-primary to-accent"
            >
              Start Generating Pins
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            
            <Button
              onClick={() => navigate("/profile")}
              variant="outline"
              className="w-full"
            >
              View My Profile
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PaymentSuccess;
