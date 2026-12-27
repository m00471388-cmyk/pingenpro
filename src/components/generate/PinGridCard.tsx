import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { PinData, PinDesignSettings, themeToStyleOverrides } from "./types";
import { CanvasElement } from "@/components/template-builder/types";

import PinPreviewCard from "@/components/pin/PinPreviewCard";
import { 
  Pencil, 
  Clock, 
  Copy, 
  Trash2, 
  Sparkles,
  Pin,
  ExternalLink,
  ImagePlus,
  RefreshCw,
  Save,
  Download,
  Lock,
  Crown,
} from "lucide-react";
import { useSubscription } from "@/hooks/useSubscription";
import { useNavigate } from "react-router-dom";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface ElementVisibility {
  showLogo: boolean;
  showSubtitle: boolean;
  showWebsite: boolean;
  showReadMore: boolean;
}

interface PinGridCardProps {
  pin: PinData;
  onSelect: (pin: PinData) => void;
  onEdit: (pin: PinData) => void;
  onDelete: (id: string) => void;
  onDuplicate: (pin: PinData) => void;
  onRegenerate: (pin: PinData) => void;
  onDownload: (pin: PinData) => void;
  onSchedule?: (pin: PinData) => void;
  onPostNow?: (pin: PinData) => void;
  onImageDrop?: (pin: PinData, imageUrl: string) => void;
  onElementSelect?: (pin: PinData, element: CanvasElement | null) => void;
  onPinUpdate?: (updatedPin: PinData) => void;
  onShuffle?: (pin: PinData) => void;
  onSaveAsDraft?: (pin: PinData) => void;
  isSelected?: boolean;
  selectedElementId?: string | null;
  isMultiSelected?: boolean;
  onMultiSelectToggle?: (pin: PinData, checked: boolean) => void;
  showMultiSelect?: boolean;
  designSettings?: PinDesignSettings;
  elementVisibility?: ElementVisibility;
  isToolbarActive?: boolean;
}

export const PinGridCard = ({
  pin,
  onSelect,
  onEdit,
  onDelete,
  onDuplicate,
  onRegenerate,
  onDownload,
  onSchedule,
  onPostNow,
  onImageDrop,
  onPinUpdate,
  onShuffle,
  onSaveAsDraft,
  isSelected,
  isMultiSelected,
  onMultiSelectToggle,
  showMultiSelect = false,
}: PinGridCardProps) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const { isPro } = useSubscription();
  const navigate = useNavigate();
  
  const containerRef = useRef<HTMLDivElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.types.includes("application/x-stock-image") || e.dataTransfer.types.includes("text/plain")) {
      e.dataTransfer.dropEffect = "copy";
      setIsDragOver(true);
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    const imageUrl = e.dataTransfer.getData("application/x-stock-image") || e.dataTransfer.getData("text/plain");
    if (imageUrl && onImageDrop) {
      onImageDrop(pin, imageUrl);
    }
  };

  const handleCheckboxChange = (checked: boolean) => {
    onMultiSelectToggle?.(pin, checked);
  };

  const handleCardClick = () => {
    onEdit(pin);
  };


  // Build display URL
  let displayUrl = "";
  if (pin.websiteUrl) {
    try {
      const u = new URL(pin.websiteUrl.startsWith("http") ? pin.websiteUrl : `https://${pin.websiteUrl}`);
      displayUrl = u.hostname.replace("www.", "");
    } catch { displayUrl = pin.websiteUrl; }
  }

  return (
    <div 
      ref={containerRef}
      className={`group relative rounded-xl overflow-hidden border bg-card shadow-md hover:shadow-xl transition-all duration-300 ${
        isSelected ? "ring-2 ring-primary ring-offset-2 shadow-primary/20" : ""
      } ${isDragOver ? "ring-2 ring-accent ring-offset-2 scale-[1.02]" : ""} ${
        isMultiSelected ? "ring-2 ring-primary/60 ring-offset-1" : ""
      }`}
      onClick={handleCardClick}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Multi-select Checkbox */}
      {showMultiSelect && (
        <div className="absolute top-2 left-2 z-30" onClick={(e) => e.stopPropagation()}>
          <Checkbox
            checked={isMultiSelected}
            onCheckedChange={handleCheckboxChange}
            className="h-5 w-5 bg-background/90 border-2"
          />
        </div>
      )}

      {/* Drop overlay */}
      {isDragOver && (
        <div className="absolute inset-0 z-20 bg-accent/20 backdrop-blur-sm flex items-center justify-center">
          <div className="bg-background/90 rounded-lg px-4 py-2 flex items-center gap-2 shadow-lg">
            <ImagePlus className="h-5 w-5 text-accent" />
            <span className="text-sm font-medium">Drop to replace image</span>
          </div>
        </div>
      )}

      {/* Pin Preview - always uses new px-only system */}
      <div 
        className="relative overflow-hidden cursor-pointer"
        data-pin-id={pin.id}
        data-pin-render={pin.id}
      >
        {pin.templateVariant ? (
          <>
            <PinPreviewCard
              templateVariant={pin.templateVariant}
              title={pin.title}
              siteName={pin.brandName || pin.websiteDisplay || ""}
              siteUrl={displayUrl}
              image={pin.imageUrl || ""}
              cta={pin.ctaText || "Read More"}
              styleOverrides={pin.styleOverrides || (pin.theme ? themeToStyleOverrides(pin.theme) : undefined)}
            />
          </>
        ) : pin.imageUrl ? (
          <div className="w-full" style={{ aspectRatio: "2/3" }}>
            <img
              src={pin.imageUrl}
              alt={pin.title}
              className="w-full h-full object-cover"
              onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-3">
              <h3 className="font-bold text-white text-sm line-clamp-3 drop-shadow-lg break-words overflow-hidden">
                {pin.title}
              </h3>
              {pin.websiteDisplay && (
                <p className="text-white/80 text-[10px] mt-1 font-medium flex items-center gap-1">
                  <ExternalLink className="h-2.5 w-2.5" />
                  {pin.websiteDisplay}
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="w-full flex flex-col items-center justify-center p-4" style={{ aspectRatio: "2/3", backgroundColor: pin.palette?.bg || '#f8f8f8' }}>
            <Sparkles className="h-16 w-16 mb-3" style={{ color: pin.palette?.text || '#666', opacity: 0.3 }} />
            <h3 className="font-bold text-center text-sm line-clamp-3 break-words overflow-hidden" style={{ color: pin.palette?.text || '#333' }}>
              {pin.title}
            </h3>
          </div>
        )}

        {/* Selection indicator */}
        {isSelected && (
          <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
            <Pencil className="h-3 w-3 text-white" />
          </div>
        )}
      </div>

      {/* Action Icons Row */}
      <div className="flex items-center justify-center gap-1 p-2 border-t bg-background/95">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button size="icon" variant="ghost" 
              className={`h-7 w-7 relative ${isPro ? "text-primary hover:text-primary/80 hover:bg-primary/10" : "text-muted-foreground opacity-60"}`}
              onClick={(e) => { 
                e.stopPropagation(); 
                if (!isPro) { setShowUpgradeModal(true); return; }
                onPostNow?.(pin); 
              }}>
              <Pin className="h-3.5 w-3.5" />
              {!isPro && <Lock className="h-2.5 w-2.5 absolute -top-0.5 -right-0.5 text-amber-500" />}
            </Button>
          </TooltipTrigger>
          <TooltipContent>{isPro ? "Post Now to Pinterest" : "Pro — Upgrade to post"}</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button size="icon" variant="ghost" 
              className={`h-7 w-7 relative ${isPro ? "text-amber-600 hover:text-amber-700 hover:bg-amber-100 dark:hover:bg-amber-900/20" : "text-muted-foreground opacity-60"}`}
              onClick={(e) => { 
                e.stopPropagation(); 
                if (!isPro) { setShowUpgradeModal(true); return; }
                onSchedule?.(pin); 
              }}>
              <Clock className="h-3.5 w-3.5" />
              {!isPro && <Lock className="h-2.5 w-2.5 absolute -top-0.5 -right-0.5 text-amber-500" />}
            </Button>
          </TooltipTrigger>
          <TooltipContent>{isPro ? "Schedule Pin" : "Pro — Upgrade to schedule"}</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button size="icon" variant="ghost" className="h-7 w-7 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-100 dark:hover:bg-emerald-900/20"
              onClick={(e) => { e.stopPropagation(); onSaveAsDraft?.(pin); }}>
              <Save className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Save as Draft</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button size="icon" variant="ghost" className="h-7 w-7 text-accent hover:text-accent/80 hover:bg-accent/10"
              onClick={(e) => { e.stopPropagation(); onShuffle?.(pin); }}>
              <RefreshCw className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Shuffle Template</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button size="icon" variant="ghost" className="h-7 w-7 text-blue-600 hover:text-blue-700 hover:bg-blue-100 dark:hover:bg-blue-900/20"
              onClick={(e) => { e.stopPropagation(); onDownload(pin); }}>
              <Download className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Download</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button size="icon" variant="ghost" className="h-7 w-7"
              onClick={(e) => { e.stopPropagation(); onEdit(pin); }}>
              <Pencil className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Edit</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button size="icon" variant="ghost" className="h-7 w-7"
              onClick={(e) => { e.stopPropagation(); onDuplicate(pin); }}>
              <Copy className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Duplicate</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive hover:text-destructive"
              onClick={(e) => { e.stopPropagation(); onDelete(pin.id); }}>
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Delete</TooltipContent>
        </Tooltip>
      </div>

      {/* Pro Upgrade Overlay Modal */}
      <Dialog open={showUpgradeModal} onOpenChange={setShowUpgradeModal}>
        <DialogContent className="sm:max-w-[380px] p-0 overflow-hidden border-0" onClick={(e) => e.stopPropagation()}>
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 text-white">
            <div className="flex items-center justify-center mb-4">
              <div className="h-14 w-14 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/30">
                <Crown className="h-7 w-7 text-white" />
              </div>
            </div>
            <DialogHeader className="text-center">
              <DialogTitle className="text-xl font-bold text-white">Upgrade to Pro</DialogTitle>
              <DialogDescription className="text-slate-300 mt-2">
                Unlock posting & scheduling to grow your Pinterest presence automatically.
              </DialogDescription>
            </DialogHeader>
            <div className="mt-5 space-y-2.5">
              {["Post pins directly to Pinterest", "Schedule pins for optimal times", "Access all 360+ premium templates", "Bulk generation & downloads"].map((feature) => (
                <div key={feature} className="flex items-center gap-2.5 text-sm text-slate-200">
                  <div className="h-5 w-5 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                    <svg className="h-3 w-3 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  {feature}
                </div>
              ))}
            </div>
            <Button
              className="w-full mt-6 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold shadow-lg shadow-amber-500/25 h-11"
              onClick={(e) => { e.stopPropagation(); setShowUpgradeModal(false); navigate("/pricing"); }}
            >
              <Crown className="h-4 w-4 mr-2" />
              View Pro Plans
            </Button>
            <p className="text-center text-xs text-slate-400 mt-3">Starting at $19/month</p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
