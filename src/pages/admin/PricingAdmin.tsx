import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useToast } from "@/hooks/use-toast";
import { Loader2, ChevronDown, Plus, Trash2, Save, DollarSign, HelpCircle, LayoutGrid, GripVertical } from "lucide-react";
import { CompactLoader } from "@/components/ui/PageLoader";
import {
  defaultComparisonFeatures,
  defaultPricingFAQ,
  type ComparisonFeature,
  type PricingFAQItem,
} from "@/hooks/usePricingContent";

const PricingAdmin = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [openSections, setOpenSections] = useState<string[]>(["comparison"]);
  const [comparisonFeatures, setComparisonFeatures] = useState<ComparisonFeature[]>(defaultComparisonFeatures);
  const [pricingFAQ, setPricingFAQ] = useState<PricingFAQItem[]>(defaultPricingFAQ);

  // Fetch comparison features
  const { data: comparisonData, isLoading: loadingComparison } = useQuery({
    queryKey: ["admin-pricing-comparison"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("*")
        .eq("key", "pricing_comparison")
        .maybeSingle();
      if (error && error.code !== "PGRST116") throw error;
      return data?.value as unknown as ComparisonFeature[] | null;
    },
  });

  // Fetch pricing FAQ
  const { data: faqData, isLoading: loadingFAQ } = useQuery({
    queryKey: ["admin-pricing-faq"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("*")
        .eq("key", "pricing_faq")
        .maybeSingle();
      if (error && error.code !== "PGRST116") throw error;
      return data?.value as unknown as PricingFAQItem[] | null;
    },
  });

  useEffect(() => {
    if (comparisonData) setComparisonFeatures(comparisonData);
  }, [comparisonData]);

  useEffect(() => {
    if (faqData) setPricingFAQ(faqData);
  }, [faqData]);

  const saveMutation = useMutation({
    mutationFn: async ({ key, value }: { key: string; value: ComparisonFeature[] | PricingFAQItem[] }) => {
      const { data: existing } = await supabase
        .from("site_settings")
        .select("id")
        .eq("key", key)
        .maybeSingle();

      const jsonValue = JSON.parse(JSON.stringify(value));

      if (existing) {
        const { error } = await supabase
          .from("site_settings")
          .update({ value: jsonValue, updated_at: new Date().toISOString() })
          .eq("key", key);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("site_settings")
          .insert([{ key, value: jsonValue }]);
        if (error) throw error;
      }
    },
    onSuccess: (_, { key }) => {
      queryClient.invalidateQueries({ queryKey: [`admin-${key}`] });
      queryClient.invalidateQueries({ queryKey: [key.replace("admin-", "")] });
      toast({ title: "Saved successfully" });
    },
    onError: (error: Error) => {
      toast({ title: "Error saving", description: error.message, variant: "destructive" });
    },
  });

  const toggleSection = (section: string) => {
    setOpenSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    );
  };

  // Comparison Features handlers
  const addComparisonFeature = () => {
    setComparisonFeatures([
      ...comparisonFeatures,
      { feature: "New Feature", starter: false, pro: true, business: true },
    ]);
  };

  const removeComparisonFeature = (index: number) => {
    setComparisonFeatures(comparisonFeatures.filter((_, i) => i !== index));
  };

  const updateComparisonFeature = (index: number, field: keyof ComparisonFeature, value: string | boolean) => {
    const updated = [...comparisonFeatures];
    updated[index] = { ...updated[index], [field]: value };
    setComparisonFeatures(updated);
  };

  // FAQ handlers
  const addFAQItem = () => {
    setPricingFAQ([...pricingFAQ, { question: "New Question?", answer: "Answer here..." }]);
  };

  const removeFAQItem = (index: number) => {
    setPricingFAQ(pricingFAQ.filter((_, i) => i !== index));
  };

  const updateFAQItem = (index: number, field: keyof PricingFAQItem, value: string) => {
    const updated = [...pricingFAQ];
    updated[index] = { ...updated[index], [field]: value };
    setPricingFAQ(updated);
  };

  const isLoading = loadingComparison || loadingFAQ;

  return (
    <AdminLayout
      title="Pricing Page Content"
      description="Manage comparison table and FAQ for the pricing page"
    >
      {isLoading ? (
        <CompactLoader message="Loading pricing content..." />
      ) : (
        <div className="space-y-6">
          {/* Comparison Features Section */}
          <Card>
            <Collapsible open={openSections.includes("comparison")} onOpenChange={() => toggleSection("comparison")}>
              <CollapsibleTrigger asChild>
                <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <LayoutGrid className="h-5 w-5 text-primary" />
                      <div>
                        <CardTitle className="text-lg">Comparison Table</CardTitle>
                        <CardDescription>Feature comparison across plans</CardDescription>
                      </div>
                    </div>
                    <ChevronDown className={`h-5 w-5 transition-transform ${openSections.includes("comparison") ? "rotate-180" : ""}`} />
                  </div>
                </CardHeader>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <CardContent className="space-y-4">
                  <div className="text-sm text-muted-foreground mb-4">
                    Configure features shown in the pricing comparison table. Use text for custom values or toggle for boolean (checkmark/X).
                  </div>
                  
                  {comparisonFeatures.map((feature, index) => (
                    <div key={index} className="p-4 border border-border rounded-lg space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <GripVertical className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">Feature {index + 1}</span>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeComparisonFeature(index)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      <div className="grid gap-4">
                        <div>
                          <Label>Feature Name</Label>
                          <Input
                            value={feature.feature}
                            onChange={(e) => updateComparisonFeature(index, "feature", e.target.value)}
                          />
                        </div>
                        
                        <div className="grid grid-cols-3 gap-4">
                          <div>
                            <Label className="flex items-center justify-between mb-2">
                              Starter
                              <Switch
                                checked={typeof feature.starter === "boolean"}
                                onCheckedChange={(checked) => {
                                  updateComparisonFeature(index, "starter", checked ? false : "Value");
                                }}
                              />
                            </Label>
                            {typeof feature.starter === "boolean" ? (
                              <div className="flex items-center gap-2">
                                <Switch
                                  checked={feature.starter}
                                  onCheckedChange={(checked) => updateComparisonFeature(index, "starter", checked)}
                                />
                                <span className="text-sm text-muted-foreground">
                                  {feature.starter ? "Included" : "Not included"}
                                </span>
                              </div>
                            ) : (
                              <Input
                                value={feature.starter}
                                onChange={(e) => updateComparisonFeature(index, "starter", e.target.value)}
                                placeholder="e.g., 50/month"
                              />
                            )}
                          </div>
                          
                          <div>
                            <Label className="flex items-center justify-between mb-2">
                              Pro
                              <Switch
                                checked={typeof feature.pro === "boolean"}
                                onCheckedChange={(checked) => {
                                  updateComparisonFeature(index, "pro", checked ? true : "Value");
                                }}
                              />
                            </Label>
                            {typeof feature.pro === "boolean" ? (
                              <div className="flex items-center gap-2">
                                <Switch
                                  checked={feature.pro}
                                  onCheckedChange={(checked) => updateComparisonFeature(index, "pro", checked)}
                                />
                                <span className="text-sm text-muted-foreground">
                                  {feature.pro ? "Included" : "Not included"}
                                </span>
                              </div>
                            ) : (
                              <Input
                                value={feature.pro}
                                onChange={(e) => updateComparisonFeature(index, "pro", e.target.value)}
                                placeholder="e.g., Unlimited"
                              />
                            )}
                          </div>
                          
                          <div>
                            <Label className="flex items-center justify-between mb-2">
                              Business
                              <Switch
                                checked={typeof feature.business === "boolean"}
                                onCheckedChange={(checked) => {
                                  updateComparisonFeature(index, "business", checked ? true : "Value");
                                }}
                              />
                            </Label>
                            {typeof feature.business === "boolean" ? (
                              <div className="flex items-center gap-2">
                                <Switch
                                  checked={feature.business}
                                  onCheckedChange={(checked) => updateComparisonFeature(index, "business", checked)}
                                />
                                <span className="text-sm text-muted-foreground">
                                  {feature.business ? "Included" : "Not included"}
                                </span>
                              </div>
                            ) : (
                              <Input
                                value={feature.business}
                                onChange={(e) => updateComparisonFeature(index, "business", e.target.value)}
                                placeholder="e.g., Unlimited"
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={addComparisonFeature}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Feature
                    </Button>
                    <Button
                      onClick={() => saveMutation.mutate({ key: "pricing_comparison", value: comparisonFeatures })}
                      disabled={saveMutation.isPending}
                    >
                      {saveMutation.isPending ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
                      Save Comparison
                    </Button>
                  </div>
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>

          {/* Pricing FAQ Section */}
          <Card>
            <Collapsible open={openSections.includes("faq")} onOpenChange={() => toggleSection("faq")}>
              <CollapsibleTrigger asChild>
                <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <HelpCircle className="h-5 w-5 text-primary" />
                      <div>
                        <CardTitle className="text-lg">Pricing FAQ</CardTitle>
                        <CardDescription>Frequently asked questions on pricing page</CardDescription>
                      </div>
                    </div>
                    <ChevronDown className={`h-5 w-5 transition-transform ${openSections.includes("faq") ? "rotate-180" : ""}`} />
                  </div>
                </CardHeader>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <CardContent className="space-y-4">
                  {pricingFAQ.map((item, index) => (
                    <div key={index} className="p-4 border border-border rounded-lg space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">Question {index + 1}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFAQItem(index)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <div>
                        <Label>Question</Label>
                        <Input
                          value={item.question}
                          onChange={(e) => updateFAQItem(index, "question", e.target.value)}
                        />
                      </div>
                      <div>
                        <Label>Answer</Label>
                        <Textarea
                          value={item.answer}
                          onChange={(e) => updateFAQItem(index, "answer", e.target.value)}
                          rows={3}
                        />
                      </div>
                    </div>
                  ))}
                  
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={addFAQItem}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add FAQ
                    </Button>
                    <Button
                      onClick={() => saveMutation.mutate({ key: "pricing_faq", value: pricingFAQ })}
                      disabled={saveMutation.isPending}
                    >
                      {saveMutation.isPending ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
                      Save FAQ
                    </Button>
                  </div>
                </CardContent>
              </CollapsibleContent>
            </Collapsible>
          </Card>
        </div>
      )}
    </AdminLayout>
  );
};

export default PricingAdmin;
