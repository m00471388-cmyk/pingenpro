import { Sparkles } from "lucide-react";
import { PinData } from "@/components/generate/types";
import PinPreviewCard from "@/components/pin/PinPreviewCard";

interface MiniPinPreviewProps {
  pin: PinData | { 
    title: string; 
    description: string; 
    imageUrl?: string; 
    palette?: { bg: string; text: string; accent: string }; 
    templateElements?: any[];
    canvasSize?: { width: number; height: number };
    templateVariant?: number;
    brandName?: string;
    websiteDisplay?: string;
    websiteUrl?: string;
    items?: string[];
    ctaText?: string;
  };
  size?: "sm" | "lg";
}

const sizeClasses = {
  sm: { container: "w-16 h-24", icon: "h-6 w-6" },
  lg: { container: "w-[180px] h-[270px]", icon: "h-8 w-8" },
};

export function MiniPinPreview({ pin, size = "sm" }: MiniPinPreviewProps) {
  const palette = pin.palette || { bg: '#f0f0f0', text: '#333333', accent: '#666666' };
  const s = sizeClasses[size];
  const hasTemplate = 'templateVariant' in pin && pin.templateVariant;

  // Instant render using BundleTemplatePinCard for template pins
  if (hasTemplate) {
    return (
      <div className={`${s.container} rounded-lg overflow-hidden flex-shrink-0 border`}>
        <PinPreviewCard
          templateVariant={(pin as any).templateVariant}
          title={pin.title || "Untitled"}
          siteName={(pin as any).brandName || (pin as any).websiteDisplay || ""}
          siteUrl={(pin as any).websiteUrl || ""}
          image={pin.imageUrl || ""}
          cta={(pin as any).ctaText || "Read More"}
          items={(pin as any).items}
        />
      </div>
    );
  }

  // Image thumbnail - fast, lightweight
  if (pin.imageUrl) {
    return (
      <div className={`${s.container} rounded-lg overflow-hidden flex-shrink-0`}>
        <img
          src={pin.imageUrl}
          alt={pin.title || "Pin"}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }
  
  // Fallback: colored placeholder with title
  return (
    <div 
      className={`${s.container} rounded-lg flex flex-col items-center justify-center flex-shrink-0 p-1.5`}
      style={{ backgroundColor: palette.bg }}
    >
      <Sparkles className={s.icon} style={{ color: palette.text, opacity: 0.5 }} />
      <p 
        className="text-[8px] leading-tight text-center line-clamp-2 mt-1 font-medium"
        style={{ color: palette.text }}
      >
        {pin.title || "Untitled"}
      </p>
    </div>
  );
}
