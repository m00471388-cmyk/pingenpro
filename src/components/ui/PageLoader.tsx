import { useEffect } from "react";
import { cn } from "@/lib/utils";
import { BrandIcon } from "@/components/ui/BrandIcon";

interface PageLoaderProps {
  message?: string;
  className?: string;
}

export const PageLoader = ({ message = "Loading...", className }: PageLoaderProps) => {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);

  return (
    <div className={cn(
      "fixed inset-0 z-[9999] isolate flex items-center justify-center overflow-hidden bg-background/80 backdrop-blur-md",
      className
    )}>
      <div className="flex flex-col items-center gap-6">
        <BrandIcon size="xl" className="animate-[scale-in_0.4s_ease-out] loader-glow" />
        <p className="text-base font-medium text-foreground">{message}</p>
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded-full bg-primary animate-[dot-bounce_1.4s_ease-in-out_infinite]" />
          <span className="w-3.5 h-3.5 rounded-full bg-primary animate-[dot-bounce_1.4s_ease-in-out_0.2s_infinite]" />
          <span className="w-3.5 h-3.5 rounded-full bg-primary animate-[dot-bounce_1.4s_ease-in-out_0.4s_infinite]" />
        </div>
      </div>
    </div>
  );
};

// Compact loader — inline version for sections
export const CompactLoader = ({ message = "Loading..." }: { message?: string }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-5">
      <BrandIcon size="lg" className="animate-pulse" />
      <p className="text-sm text-muted-foreground font-medium">{message}</p>
      <div className="flex items-center gap-2">
        <span className="w-3 h-3 rounded-full bg-primary animate-[dot-bounce_1.4s_ease-in-out_infinite]" />
        <span className="w-3 h-3 rounded-full bg-primary animate-[dot-bounce_1.4s_ease-in-out_0.2s_infinite]" />
        <span className="w-3 h-3 rounded-full bg-primary animate-[dot-bounce_1.4s_ease-in-out_0.4s_infinite]" />
      </div>
    </div>
  );
};

export default PageLoader;
