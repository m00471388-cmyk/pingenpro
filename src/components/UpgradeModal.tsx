import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Crown, Zap, Check, ArrowRight, Lock } from "lucide-react";
import { usePlans } from "@/hooks/usePlans";
import { usePromotions } from "@/hooks/usePromotions";

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  feature: string;
  featureName: string;
  currentUsage: number;
  limit: number;
}

const tierGatedInfo: Record<string, { title: string; description: string }> = {
  scheduling: {
    title: "Pinterest Scheduling — Pro Feature",
    description: "Upgrade to Pro to schedule pins directly to Pinterest.",
  },
  bulk_generation: {
    title: "Bulk Pin Generation — Pro Feature",
    description: "Upgrade to Pro to generate multiple pins at once.",
  },
  api_access: {
    title: "API Access — Business Feature",
    description: "Upgrade to Business for full API access.",
  },
  team_members: {
    title: "Team Members — Business Feature",
    description: "Upgrade to Business to invite team members.",
  },
};

export const UpgradeModal = ({
  isOpen,
  onClose,
  feature,
  featureName,
  currentUsage,
  limit,
}: UpgradeModalProps) => {
  const { data: plans } = usePlans();
  const proPlan = plans?.find((p) => p.slug === "pro");
  const { isActive: promoActive, discountPercent, couponCode } = usePromotions();

  const isTierGated = feature !== "credits";
  const tierInfo = tierGatedInfo[feature];

  const handleUpgrade = () => {
    onClose();
    window.location.href = "/pricing";
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-accent/20">
            {isTierGated ? (
              <Lock className="h-7 w-7 text-primary" />
            ) : (
              <Crown className="h-7 w-7 text-primary" />
            )}
          </div>
          <DialogTitle className="text-center text-xl">
            {isTierGated
              ? tierInfo?.title || `${featureName} — Upgrade Required`
              : "Credits Used Up"}
          </DialogTitle>
          <DialogDescription className="text-center">
            {isTierGated
              ? tierInfo?.description || `This feature requires a higher plan.`
              : `You've used all ${limit} credits this month.`}
          </DialogDescription>
          {promoActive && (
            <div className="mt-2 text-center">
              <span className="inline-flex items-center gap-1 bg-gradient-to-r from-primary to-accent text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                🔥 {discountPercent}% OFF — Code: {couponCode}
              </span>
            </div>
          )}
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="rounded-lg border bg-muted/50 p-4">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="h-5 w-5 text-primary" />
              <span className="font-semibold">
                {isTierGated
                  ? `Unlock with ${feature === "api_access" || feature === "team_members" ? "Business" : "Pro"}`
                  : `Upgrade to Pro — 500 credits/mo`}
              </span>
            </div>
            <ul className="space-y-2">
              {[
                "500 credits/month (vs 25 free)",
                "All 360+ templates",
                "Pinterest scheduling",
                "Bulk pin generation",
                "Priority support",
              ].map((benefit, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <DialogFooter className="flex flex-col sm:flex-row gap-2">
          <Button variant="outline" onClick={onClose} className="w-full sm:w-auto">
            Maybe Later
          </Button>
          <Button
            onClick={handleUpgrade}
            className="w-full sm:w-auto bg-gradient-to-r from-primary to-accent"
          >
            View Plans
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default UpgradeModal;
