import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Plus, Edit2, Trash2, GripVertical, DollarSign, Settings } from "lucide-react";
import type { Plan, PlanFeature } from "@/hooks/usePlans";
import PlanFeaturesDialog from "@/components/admin/PlanFeaturesDialog";

const AdminPlans = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [editingPlan, setEditingPlan] = useState<Plan | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [featuresPlanId, setFeaturesPlanId] = useState<string | null>(null);
  const [featuresPlanName, setFeaturesPlanName] = useState<string>("");
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    price: 0,
    billing_interval: "month",
    stripe_price_id: "",
    stripe_product_id: "",
    is_active: true,
    badge_text: "",
  });

  const { data: plans, isLoading } = useQuery({
    queryKey: ["admin-plans"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("plans")
        .select("*")
        .order("sort_order", { ascending: true });
      if (error) throw error;
      return data as Plan[];
    },
  });

  const { data: features } = useQuery({
    queryKey: ["admin-plan-features"],
    queryFn: async () => {
      const { data, error } = await supabase.from("plan_features").select("*");
      if (error) throw error;
      return data as PlanFeature[];
    },
  });

  const savePlanMutation = useMutation({
    mutationFn: async (plan: Partial<Plan>) => {
      if (editingPlan) {
        const { error } = await supabase
          .from("plans")
          .update(plan)
          .eq("id", editingPlan.id);
        if (error) throw error;
      } else {
        const newPlan = {
          name: plan.name!,
          slug: plan.slug!,
          description: plan.description,
          price: plan.price,
          billing_interval: plan.billing_interval,
          stripe_price_id: plan.stripe_price_id,
          stripe_product_id: plan.stripe_product_id,
          is_active: plan.is_active,
          badge_text: plan.badge_text,
          sort_order: (plans?.length || 0) + 1,
        };
        const { error } = await supabase.from("plans").insert(newPlan);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-plans"] });
      setIsDialogOpen(false);
      setEditingPlan(null);
      toast({ title: editingPlan ? "Plan updated" : "Plan created" });
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const deletePlanMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("plans").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-plans"] });
      toast({ title: "Plan deleted" });
    },
  });

  const handleEdit = (plan: Plan) => {
    setEditingPlan(plan);
    setFormData({
      name: plan.name,
      slug: plan.slug,
      description: plan.description || "",
      price: plan.price,
      billing_interval: plan.billing_interval,
      stripe_price_id: plan.stripe_price_id || "",
      stripe_product_id: plan.stripe_product_id || "",
      is_active: plan.is_active,
      badge_text: plan.badge_text || "",
    });
    setIsDialogOpen(true);
  };

  const handleCreate = () => {
    setEditingPlan(null);
    setFormData({
      name: "",
      slug: "",
      description: "",
      price: 0,
      billing_interval: "month",
      stripe_price_id: "",
      stripe_product_id: "",
      is_active: true,
      badge_text: "",
    });
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    savePlanMutation.mutate({
      name: formData.name,
      slug: formData.slug,
      description: formData.description || null,
      price: formData.price,
      billing_interval: formData.billing_interval,
      stripe_price_id: formData.stripe_price_id || null,
      stripe_product_id: formData.stripe_product_id || null,
      is_active: formData.is_active,
      badge_text: formData.badge_text || null,
    });
  };

  const getPlanFeatureCount = (planId: string) => {
    return features?.filter((f) => f.plan_id === planId).length || 0;
  };

  return (
    <AdminLayout
      title="Plan Management"
      description="Configure pricing plans and features"
      actions={
        <Button onClick={handleCreate}>
          <Plus className="h-4 w-4 mr-2" />
          Add Plan
        </Button>
      }
    >
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-primary" />
            All Plans
          </CardTitle>
          <CardDescription>Manage subscription plans and Stripe configuration</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-8"></TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Stripe Price ID</TableHead>
                  <TableHead>Features</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {plans?.map((plan) => (
                  <TableRow key={plan.id}>
                    <TableCell>
                      <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{plan.name}</span>
                        {plan.badge_text && (
                          <Badge variant="secondary" className="text-xs">
                            {plan.badge_text}
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">{plan.slug}</p>
                    </TableCell>
                    <TableCell>
                      ${plan.price}/{plan.billing_interval === "free" ? "free" : plan.billing_interval}
                    </TableCell>
                    <TableCell className="font-mono text-xs">
                      {plan.stripe_price_id || "-"}
                    </TableCell>
                    <TableCell>{getPlanFeatureCount(plan.id)} features</TableCell>
                    <TableCell>
                      <Badge variant={plan.is_active ? "default" : "secondary"}>
                        {plan.is_active ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setFeaturesPlanId(plan.id);
                            setFeaturesPlanName(plan.name);
                          }}
                          title="Manage Features"
                        >
                          <Settings className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleEdit(plan)}>
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deletePlanMutation.mutate(plan.id)}
                          disabled={plan.slug === "free"}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingPlan ? "Edit Plan" : "Create Plan"}</DialogTitle>
            <DialogDescription>
              {editingPlan ? "Update the plan details" : "Add a new subscription plan"}
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="slug">Slug</Label>
                <Input
                  id="slug"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="price">Price ($)</Label>
                <Input
                  id="price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="billing_interval">Billing Interval</Label>
                <select
                  id="billing_interval"
                  value={formData.billing_interval}
                  onChange={(e) => setFormData({ ...formData, billing_interval: e.target.value })}
                  className="w-full h-10 px-3 rounded-md border border-input bg-background"
                >
                  <option value="free">Free</option>
                  <option value="month">Monthly</option>
                  <option value="year">Yearly</option>
                  <option value="lifetime">Lifetime</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="stripe_price_id">Stripe Price ID</Label>
                <Input
                  id="stripe_price_id"
                  value={formData.stripe_price_id}
                  onChange={(e) => setFormData({ ...formData, stripe_price_id: e.target.value })}
                  placeholder="price_..."
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="stripe_product_id">Stripe Product ID</Label>
                <Input
                  id="stripe_product_id"
                  value={formData.stripe_product_id}
                  onChange={(e) => setFormData({ ...formData, stripe_product_id: e.target.value })}
                  placeholder="prod_..."
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="badge_text">Badge Text</Label>
              <Input
                id="badge_text"
                value={formData.badge_text}
                onChange={(e) => setFormData({ ...formData, badge_text: e.target.value })}
                placeholder="e.g., Most Popular"
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="is_active">Active</Label>
              <Switch
                id="is_active"
                checked={formData.is_active}
                onCheckedChange={(checked) => setFormData({ ...formData, is_active: checked })}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={savePlanMutation.isPending}>
              {savePlanMutation.isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              {editingPlan ? "Update" : "Create"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Plan Features Dialog */}
      <PlanFeaturesDialog
        planId={featuresPlanId || ""}
        planName={featuresPlanName}
        open={!!featuresPlanId}
        onOpenChange={(open) => {
          if (!open) {
            setFeaturesPlanId(null);
            setFeaturesPlanName("");
          }
        }}
      />
    </AdminLayout>
  );
};

export default AdminPlans;
