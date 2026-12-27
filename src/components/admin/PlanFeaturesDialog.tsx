import { useState, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Plus, Trash2, Settings } from "lucide-react";
import type { PlanFeature } from "@/hooks/usePlans";

interface PlanFeaturesDialogProps {
  planId: string;
  planName: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const defaultFeatureKeys = [
  { key: "monthly_credits", name: "Monthly Credits" },
  { key: "templates_access", name: "Templates Access" },
  { key: "max_feeds", name: "RSS Feeds" },
  { key: "scheduling", name: "Pinterest Scheduling" },
  { key: "bulk_generation", name: "Bulk Pin Generation" },
  { key: "export_formats", name: "Export Formats" },
  { key: "team_members", name: "Team Members" },
  { key: "api_access", name: "API Access" },
  { key: "priority_support", name: "Priority Support" },
];

export function PlanFeaturesDialog({ planId, planName, open, onOpenChange }: PlanFeaturesDialogProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [features, setFeatures] = useState<Partial<PlanFeature>[]>([]);

  const { data: existingFeatures, isLoading } = useQuery({
    queryKey: ["plan-features", planId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("plan_features")
        .select("*")
        .eq("plan_id", planId);
      if (error) throw error;
      return data as PlanFeature[];
    },
    enabled: open && !!planId,
  });

  useEffect(() => {
    if (existingFeatures) {
      setFeatures(existingFeatures);
    } else {
      setFeatures([]);
    }
  }, [existingFeatures]);

  const saveMutation = useMutation({
    mutationFn: async () => {
      // Delete removed features
      const existingIds = existingFeatures?.map((f) => f.id) || [];
      const currentIds = features.filter((f) => f.id).map((f) => f.id);
      const toDelete = existingIds.filter((id) => !currentIds.includes(id));

      if (toDelete.length > 0) {
        const { error: deleteError } = await supabase
          .from("plan_features")
          .delete()
          .in("id", toDelete);
        if (deleteError) throw deleteError;
      }

      // Upsert features
      for (const feature of features) {
        if (!feature.feature_key || !feature.feature_name) continue;

        if (feature.id) {
          // Update existing
          const { error } = await supabase
            .from("plan_features")
            .update({
              feature_key: feature.feature_key,
              feature_name: feature.feature_name,
              limit_value: feature.limit_value ?? -1,
              is_enabled: feature.is_enabled ?? true,
            })
            .eq("id", feature.id);
          if (error) throw error;
        } else {
          // Insert new
          const { error } = await supabase
            .from("plan_features")
            .insert({
              plan_id: planId,
              feature_key: feature.feature_key,
              feature_name: feature.feature_name,
              limit_value: feature.limit_value ?? -1,
              is_enabled: feature.is_enabled ?? true,
            });
          if (error) throw error;
        }
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["plan-features", planId] });
      queryClient.invalidateQueries({ queryKey: ["admin-plan-features"] });
      queryClient.invalidateQueries({ queryKey: ["plans"] });
      toast({ title: "Features saved successfully" });
      onOpenChange(false);
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const addFeature = () => {
    setFeatures([
      ...features,
      {
        feature_key: "",
        feature_name: "",
        limit_value: -1,
        is_enabled: true,
        plan_id: planId,
      },
    ]);
  };

  const addPresetFeature = (key: string, name: string) => {
    if (features.some((f) => f.feature_key === key)) {
      toast({ title: "Feature already exists", variant: "destructive" });
      return;
    }
    setFeatures([
      ...features,
      {
        feature_key: key,
        feature_name: name,
        limit_value: -1,
        is_enabled: true,
        plan_id: planId,
      },
    ]);
  };

  const removeFeature = (index: number) => {
    setFeatures(features.filter((_, i) => i !== index));
  };

  const updateFeature = (index: number, field: keyof PlanFeature, value: string | number | boolean) => {
    const updated = [...features];
    updated[index] = { ...updated[index], [field]: value };
    setFeatures(updated);
  };

  const availablePresets = defaultFeatureKeys.filter(
    (preset) => !features.some((f) => f.feature_key === preset.key)
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Manage Features for {planName}
          </DialogTitle>
          <DialogDescription>
            Configure feature limits and availability for this plan
          </DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="space-y-4 py-4">
            {/* Quick Add Presets */}
            {availablePresets.length > 0 && (
              <div className="space-y-2">
                <Label>Quick Add Features</Label>
                <div className="flex flex-wrap gap-2">
                  {availablePresets.map((preset) => (
                    <Button
                      key={preset.key}
                      variant="outline"
                      size="sm"
                      onClick={() => addPresetFeature(preset.key, preset.name)}
                    >
                      <Plus className="h-3 w-3 mr-1" />
                      {preset.name}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Feature List */}
            <div className="space-y-3">
              {features.map((feature, index) => (
                <div
                  key={feature.id || `new-${index}`}
                  className="p-4 border rounded-lg space-y-3 relative group"
                >
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label>Feature Key</Label>
                      <Input
                        value={feature.feature_key || ""}
                        onChange={(e) => updateFeature(index, "feature_key", e.target.value)}
                        placeholder="e.g., pins_per_month"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Display Name</Label>
                      <Input
                        value={feature.feature_name || ""}
                        onChange={(e) => updateFeature(index, "feature_name", e.target.value)}
                        placeholder="e.g., Pins Per Month"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label>Limit Value (-1 = unlimited)</Label>
                      <Input
                        type="number"
                        value={feature.limit_value ?? -1}
                        onChange={(e) => updateFeature(index, "limit_value", parseInt(e.target.value) || 0)}
                      />
                    </div>
                    <div className="flex items-center justify-between pt-6">
                      <Label>Enabled</Label>
                      <Switch
                        checked={feature.is_enabled ?? true}
                        onCheckedChange={(checked) => updateFeature(index, "is_enabled", checked)}
                      />
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute top-2 right-2 text-destructive hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => removeFeature(index)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}

              {features.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  No features configured. Add some above.
                </div>
              )}
            </div>

            <Button variant="outline" onClick={addFeature} className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Add Custom Feature
            </Button>
          </div>
        )}

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={() => saveMutation.mutate()} disabled={saveMutation.isPending}>
            {saveMutation.isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            Save Features
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default PlanFeaturesDialog;
