import { cn } from "@/lib/utils";
import { useSiteBranding } from "@/hooks/useSiteBranding";

interface BrandIconProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeMap = {
  sm: { container: "w-8 h-8", text: "text-sm", dot: "w-1.5 h-1.5 top-0.5 right-0.5", radius: "rounded-lg" },
  md: { container: "w-10 h-10", text: "text-lg", dot: "w-2 h-2 top-0.5 right-0.5", radius: "rounded-xl" },
  lg: { container: "w-14 h-14", text: "text-2xl", dot: "w-2.5 h-2.5 top-1 right-1", radius: "rounded-2xl" },
  xl: { container: "w-20 h-20", text: "text-4xl", dot: "w-3 h-3 top-1.5 right-1.5", radius: "rounded-3xl" },
};

export const BrandIcon = ({ size = "md", className }: BrandIconProps) => {
  const s = sizeMap[size];
  const { logoUrl, siteName } = useSiteBranding();

  // If admin has uploaded a custom logo, render it
  if (logoUrl) {
    return (
      <img
        src={logoUrl}
        alt={siteName || "Logo"}
        className={cn(s.container, s.radius, "object-contain", className)}
      />
    );
  }

  // Default: stylized "P" gradient icon
  return (
    <div
      className={cn(
        "relative flex items-center justify-center bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/25",
        s.container,
        s.radius,
        className
      )}
    >
      <span className={cn("font-extrabold text-white leading-none select-none", s.text)}>
        P
      </span>
      <div className={cn("absolute bg-gradient-to-r from-amber-400 to-orange-500 rounded-full", s.dot)} />
    </div>
  );
};

export default BrandIcon;
