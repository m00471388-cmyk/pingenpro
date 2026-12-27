import { useState } from "react";
import { Copy, Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { templates } from "@/components/generate/AllTemplates/index";
import type { PinTemplateProps } from "@/components/generate/AllTemplates/types";
import { captureFullSizePin } from "@/lib/pinCapture";
import { toast } from "@/hooks/use-toast";

interface PinResultCardProps {
  text: string;
  index: number;
  type: "title" | "description";
  onCopy: (text: string) => void;
}

const SAMPLE_IMAGE = "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&h=900&fit=crop";

export const PinResultCard = ({ text, index, type, onCopy }: PinResultCardProps) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const maxVariant = Object.keys(templates).length;
  const templateVariant = ((index % maxVariant) + 1);
  const TemplateComponent = templates[templateVariant];

  const props: PinTemplateProps = {
    title: type === "title" ? text : "Pinterest Pin",
    siteName: "PinCreator",
    siteURL: "pincreator.com",
    image: SAMPLE_IMAGE,
    cta: "Read More",
  };

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      const blob = await captureFullSizePin({
        templateVariant,
        title: props.title,
        siteName: props.siteName,
        siteUrl: "pincreator.com",
        imageUrl: SAMPLE_IMAGE,
        ctaText: "Read More",
      });

      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `pin-${type}-${index + 1}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast({ title: "Pin downloaded!", description: "1000×1500px pin image saved." });
    } catch (err) {
      console.error("Download failed:", err);
      toast({ title: "Download failed", description: "Please try again.", variant: "destructive" });
    } finally {
      setIsDownloading(false);
    }
  };

  if (!TemplateComponent) return null;

  return (
    <div className="relative group">
      {/* Render template exactly like Templates page — no ratio, no wrapper, natural size */}
      <TemplateComponent {...props} />

      {/* Overlay actions on hover */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent p-4 pt-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <p className={`text-white truncate mb-2 ${type === "title" ? "font-semibold text-sm" : "text-xs"}`}>
          {text}
        </p>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={() => onCopy(text)} className="gap-1.5 text-xs h-8 px-3">
            <Copy className="w-3.5 h-3.5" /> Copy
          </Button>
          <Button
            size="sm"
            onClick={handleDownload}
            disabled={isDownloading}
            className="gap-1.5 text-xs h-8 px-3 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {isDownloading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
            Download
          </Button>
        </div>
      </div>
    </div>
  );
};
