import { useNavigate } from "react-router-dom";
import { XCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { SEOHead } from "@/components/seo/SEOHead";

const PaymentCanceled = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <SEOHead pagePath="/payment-canceled" title="Payment Canceled | PinGen Pro" description="Your payment was canceled." noIndex={true} />
      <Navbar />
      
      <main className="container mx-auto px-4 pt-32 pb-16">
        <div className="max-w-md mx-auto text-center space-y-6">
          <div className="w-20 h-20 mx-auto bg-red-100 rounded-full flex items-center justify-center">
            <XCircle className="h-10 w-10 text-red-600" />
          </div>
          
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">Payment Canceled</h1>
            <p className="text-muted-foreground">
              Your payment was canceled. No charges were made.
            </p>
          </div>

          <div className="space-y-3 pt-4">
            <Button
              onClick={() => navigate("/pricing")}
              className="w-full bg-gradient-to-r from-primary to-accent"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Pricing
            </Button>
            
            <Button
              onClick={() => navigate("/")}
              variant="outline"
              className="w-full"
            >
              Go to Homepage
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PaymentCanceled;
