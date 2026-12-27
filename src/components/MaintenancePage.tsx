import { useEffect } from "react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";

const MaintenancePage = () => {
  const handleRefresh = () => {
    window.location.reload();
  };

  useEffect(() => {
    const timer = setTimeout(() => window.location.reload(), 30000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-background to-muted px-4">
      <div className="text-center max-w-md space-y-6">
        <div className="animate-pulse">
          <BrandIcon size="xl" className="mx-auto mb-2" />
        </div>
        <h1 className="text-3xl font-bold text-foreground">
          We'll Be Right Back
        </h1>
        <p className="text-muted-foreground text-lg">
          We're performing scheduled maintenance to improve your experience. Check back in a few minutes.
        </p>
        <Button onClick={handleRefresh} variant="outline" size="lg" className="gap-2">
          <RefreshCw className="h-4 w-4" />
          Try Again
        </Button>
        <p className="text-xs text-muted-foreground/60">
          This page refreshes automatically every 30 seconds
        </p>
      </div>
    </div>
  );
};

export default MaintenancePage;
