import { useState, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2, FileText } from "lucide-react";

interface DefaultSEOData {
  meta_title: string;
  meta_description: string;
}

const DefaultSEOSettings = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [formData, setFormData] = useState<DefaultSEOData>({
    meta_title: "",
    meta_description: "",
  });

  const { data: defaultSettings, isLoading } = useQuery({
    queryKey: ["admin-default-seo"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", "seo_defaults")
        .maybeSingle();
      if (error) throw error;
      return (data?.value as unknown as DefaultSEOData) || null;
    },
  });

  useEffect(() => {
    if (defaultSettings) {
      setFormData({
        meta_title: defaultSettings.meta_title || "",
        meta_description: defaultSettings.meta_description || "",
      });
    }
  }, [defaultSettings]);

  const saveMutation = useMutation({
    mutationFn: async (data: DefaultSEOData) => {
      // Try update first
      const { data: existing } = await supabase
        .from("site_settings")
        .select("id")
        .eq("key", "seo_defaults")
        .maybeSingle();

      if (existing) {
        const { error } = await supabase
          .from("site_settings")
          .update({ value: data as unknown as Json, updated_at: new Date().toISOString() })
          .eq("key", "seo_defaults");
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("site_settings")
          .insert([{ key: "seo_defaults", value: data as unknown as Json }]);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-default-seo"] });
      queryClient.invalidateQueries({ queryKey: ["site-settings"] });
      toast({ title: "Default SEO settings saved" });
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const handleSave = () => {
    saveMutation.mutate(formData);
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-primary" />
          Default SEO Settings
        </CardTitle>
        <CardDescription>
          Fallback meta tags used when no page-specific settings exist
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="default_meta_title">Default Meta Title</Label>
          <Input
            id="default_meta_title"
            value={formData.meta_title}
            onChange={(e) => setFormData({ ...formData, meta_title: e.target.value })}
            placeholder="Your Site Name - Tagline"
            maxLength={60}
          />
          <p className="text-xs text-muted-foreground">
            {formData.meta_title.length}/60 characters - Used when pages don't have specific titles
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="default_meta_description">Default Meta Description</Label>
          <Textarea
            id="default_meta_description"
            value={formData.meta_description}
            onChange={(e) => setFormData({ ...formData, meta_description: e.target.value })}
            placeholder="A brief description of your site..."
            maxLength={160}
            rows={3}
          />
          <p className="text-xs text-muted-foreground">
            {formData.meta_description.length}/160 characters - Appears in search results
          </p>
        </div>

        <div className="flex justify-end pt-4">
          <Button onClick={handleSave} disabled={saveMutation.isPending}>
            {saveMutation.isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            Save Default Settings
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default DefaultSEOSettings;
