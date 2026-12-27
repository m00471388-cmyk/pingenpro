import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, ShoppingBag, Package, Quote, Lightbulb, CheckCircle2, ArrowRight, Sparkles, LayoutTemplate, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUserTemplates, UserTemplate } from "@/hooks/useUserTemplates";
import { useAuth } from "@/contexts/AuthContext";

export type PinType = "blog" | "affiliate" | "product" | "quote" | "tips" | "custom";

interface TypeStepProps {
  selectedType: PinType;
  detectedType: PinType | null;
  onTypeChange: (type: PinType) => void;
  onContinue: () => void;
  onSelectCustomTemplate?: (template: UserTemplate) => void;
  selectedCustomTemplate?: UserTemplate | null;
}

const PIN_TYPES = [
  {
    id: "blog" as PinType,
    name: "Blog Post",
    icon: FileText,
    desc: "Article or tutorial pins",
    titleFormula: "How to...",
    cta: "Read More",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    id: "affiliate" as PinType,
    name: "Affiliate",
    icon: ShoppingBag,
    desc: "Product review or comparison",
    titleFormula: "Best/Top...",
    cta: "Check Price",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    id: "product" as PinType,
    name: "Product",
    icon: Package,
    desc: "E-commerce or shop item",
    titleFormula: "Product + Benefit",
    cta: "Shop Now",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    id: "quote" as PinType,
    name: "Quote",
    icon: Quote,
    desc: "Inspirational or motivational",
    titleFormula: "Short quote",
    cta: "Save",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    id: "tips" as PinType,
    name: "Ideas & Tips",
    icon: Lightbulb,
    desc: "How-to or list content",
    titleFormula: "X Ways to...",
    cta: "Learn More",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
];

export const TypeStep = ({
  selectedType,
  detectedType,
  onTypeChange,
  onContinue,
  onSelectCustomTemplate,
  selectedCustomTemplate,
}: TypeStepProps) => {
  const { user } = useAuth();
  const { templates, loading: templatesLoading } = useUserTemplates();
  const selectedTypeData = PIN_TYPES.find((t) => t.id === selectedType);

  return (
    <div className="flex items-center justify-center min-h-[60vh] p-4">
      <Card className="w-full max-w-xl border-2 shadow-xl bg-card/95 backdrop-blur">
        <CardContent className="p-6 sm:p-8 space-y-6">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-2">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold">Choose Pin Type</h1>
            <p className="text-muted-foreground">
              Select the type of pins to generate
            </p>
            {detectedType && (
              <Badge variant="secondary" className="gap-1">
                <CheckCircle2 className="w-3 h-3" />
                Auto-detected: {PIN_TYPES.find((t) => t.id === detectedType)?.name}
              </Badge>
            )}
          </div>

          {/* Pin Type Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {PIN_TYPES.map((type) => {
              const Icon = type.icon;
              const isSelected = selectedType === type.id;
              const isDetected = detectedType === type.id;

              return (
                <button
                  key={type.id}
                  onClick={() => onTypeChange(type.id)}
                  className={cn(
                    "relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all text-center hover:scale-[1.02]",
                    isSelected
                      ? "border-primary bg-primary/10 shadow-md"
                      : "border-muted hover:border-primary/30 hover:bg-muted/50"
                  )}
                >
                  {isDetected && !isSelected && (
                    <div className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full" />
                    </div>
                  )}
                  {isSelected && (
                    <CheckCircle2 className="absolute -top-1.5 -right-1.5 w-5 h-5 text-primary" />
                  )}
                  <div
                    className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center",
                      isSelected ? "bg-primary/20" : type.bgColor
                    )}
                  >
                    <Icon
                      className={cn("w-5 h-5", isSelected ? "text-primary" : type.color)}
                    />
                  </div>
                  <span className="text-sm font-semibold">{type.name}</span>
                  <span className="text-[11px] text-muted-foreground leading-tight">
                    {type.desc}
                  </span>
                </button>
              );
            })}
          </div>

          {/* My Templates Section */}
          {user && (
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <LayoutTemplate className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold">My Templates</span>
                {templates.length > 0 && (
                  <Badge variant="secondary" className="text-[10px]">{templates.length}</Badge>
                )}
              </div>
              {templatesLoading ? (
                <div className="flex items-center justify-center py-4">
                  <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                </div>
              ) : templates.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {templates.slice(0, 6).map((t) => (
                    <button
                      key={t.id}
                      onClick={() => {
                        onTypeChange("custom");
                        onSelectCustomTemplate?.(t);
                      }}
                      className={cn(
                        "flex flex-col items-center gap-1.5 p-3 rounded-lg border-2 transition-all text-center hover:scale-[1.02]",
                        selectedType === "custom" && selectedCustomTemplate?.id === t.id
                          ? "border-primary bg-primary/10 shadow-md"
                          : "border-muted hover:border-primary/30 hover:bg-muted/50"
                      )}
                    >
                      <div className="w-8 h-8 rounded-md bg-accent/10 flex items-center justify-center">
                        <LayoutTemplate className="w-4 h-4 text-accent" />
                      </div>
                      <span className="text-xs font-medium truncate w-full">{t.name}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground text-center py-2">
                  No custom templates yet. <a href="/templates" className="text-primary hover:underline">Browse templates →</a>
                </p>
              )}
            </div>
          )}

          {/* Selected Type Details */}
          {selectedTypeData && selectedType !== "custom" && (
            <div className="p-4 rounded-lg bg-muted/50 border space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Selected: {selectedTypeData.name}</span>
                <Badge variant="outline" className="text-xs">
                  CTA: "{selectedTypeData.cta}"
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                Title style: <span className="font-medium">{selectedTypeData.titleFormula}</span>
              </p>
            </div>
          )}

          {selectedType === "custom" && selectedCustomTemplate && (
            <div className="p-4 rounded-lg bg-accent/5 border border-accent/20 space-y-1">
              <span className="text-sm font-medium">Using: {selectedCustomTemplate.name}</span>
              <p className="text-xs text-muted-foreground">
                {selectedCustomTemplate.template_data.canvasSize.width}×{selectedCustomTemplate.template_data.canvasSize.height}px • {selectedCustomTemplate.template_data.elements.length} elements
              </p>
            </div>
          )}

          {/* Continue Button */}
          <Button onClick={onContinue} className="w-full h-12 text-base font-semibold gap-2" size="lg">
            Continue
            <ArrowRight className="w-4 h-4" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};
