import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Check, Palette } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeSettings, THEME_PRESETS, PinData, themeToPalette, themeToStyleOverrides } from "./types";

interface BulkCustomizeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pins: PinData[];
  onApply: (updatedPins: PinData[]) => void;
  currentTheme: ThemeSettings;
  currentBrandName: string;
  currentWebsiteUrl: string;
}

export const BulkCustomizeDialog = ({
  open,
  onOpenChange,
  pins,
  onApply,
  currentTheme,
  currentBrandName,
  currentWebsiteUrl,
}: BulkCustomizeDialogProps) => {
  const [brandName, setBrandName] = useState(currentBrandName);
  const [websiteUrl, setWebsiteUrl] = useState(currentWebsiteUrl);
  const [selectedTheme, setSelectedTheme] = useState<ThemeSettings>(currentTheme);

  const handleApply = () => {
    let displayUrl = "";
    if (websiteUrl) {
      try {
        const u = new URL(websiteUrl.startsWith("http") ? websiteUrl : `https://${websiteUrl}`);
        displayUrl = u.hostname.replace("www.", "");
      } catch {
        displayUrl = websiteUrl;
      }
    }

    const updated = pins.map((pin) => ({
      ...pin,
      brandName: brandName || pin.brandName,
      websiteDisplay: displayUrl || pin.websiteDisplay,
      websiteUrl: websiteUrl || pin.websiteUrl,
      theme: selectedTheme,
      palette: themeToPalette(selectedTheme),
      styleOverrides: themeToStyleOverrides(selectedTheme),
    }));

    onApply(updated);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Palette className="w-5 h-5 text-primary" />
            Customize All Pins
          </DialogTitle>
          <DialogDescription>
            Apply brand settings and color theme to all {pins.length} pins at once.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5 py-2">
          {/* Brand */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">Brand Name</Label>
              <Input
                placeholder="Your Brand"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                className="h-9"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-medium">Website URL</Label>
              <Input
                placeholder="yourblog.com"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                className="h-9"
              />
            </div>
          </div>

          {/* Theme */}
          <div className="space-y-2">
            <Label className="text-xs font-medium">Color Theme</Label>
            <div className="flex gap-2 flex-wrap">
              {THEME_PRESETS.map((theme) => (
                <button
                  key={theme.name}
                  onClick={() => setSelectedTheme(theme)}
                  className={cn(
                    "flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border-2 transition-all text-xs font-medium",
                    selectedTheme.name === theme.name
                      ? "border-primary bg-primary/10 shadow-sm"
                      : "border-border hover:border-primary/40"
                  )}
                >
                  <div className="flex rounded overflow-hidden">
                    <div className="w-2.5 h-5" style={{ backgroundColor: theme.accentColor }} />
                    <div className="w-2.5 h-5" style={{ backgroundColor: theme.footerBgColor }} />
                  </div>
                  {theme.name}
                  {selectedTheme.name === theme.name && <Check className="w-3 h-3 text-primary" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleApply} className="gap-2">
            <Check className="w-4 h-4" />
            Apply to All ({pins.length}) Pins
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
