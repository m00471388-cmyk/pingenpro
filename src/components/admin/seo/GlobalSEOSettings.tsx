import { useState, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Settings, Globe, Twitter } from "lucide-react";

interface GlobalSEOData {
  site_url: string;
  google_verification: string;
  bing_verification: string;
  twitter_handle: string;
}

const GlobalSEOSettings = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [formData, setFormData] = useState<GlobalSEOData>({
    site_url: "",
    google_verification: "",
    bing_verification: "",
    twitter_handle: "",
  });

  const { data: globalSettings, isLoading } = useQuery({
    queryKey: ["admin-global-seo"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", "seo_global")
        .maybeSingle();
      if (error) throw error;
      return (data?.value as unknown as GlobalSEOData) || null;
    },
  });

  useEffect(() => {
    if (globalSettings) {
      setFormData({
        site_url: globalSettings.site_url || "",
        google_verification: globalSettings.google_verification || "",
        bing_verification: globalSettings.bing_verification || "",
        twitter_handle: globalSettings.twitter_handle || "",
      });
    }
  }, [globalSettings]);

  const saveMutation = useMutation({
    mutationFn: async (data: GlobalSEOData) => {
      // Try update first
      const { data: existing } = await supabase
        .from("site_settings")
        .select("id")
        .eq("key", "seo_global")
        .maybeSingle();

      if (existing) {
        const { error } = await supabase
          .from("site_settings")
          .update({ value: data as unknown as Json, updated_at: new Date().toISOString() })
          .eq("key", "seo_global");
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("site_settings")
          .insert([{ key: "seo_global", value: data as unknown as Json }]);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-global-seo"] });
      queryClient.invalidateQueries({ queryKey: ["global-seo"] });
      toast({ title: "Global SEO settings saved" });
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
          <Settings className="h-5 w-5 text-primary" />
          Global SEO Settings
        </CardTitle>
        <CardDescription>
          Configure site-wide SEO settings including verification codes and social handles
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="site_url" className="flex items-center gap-2">
              <Globe className="h-4 w-4" />
              Site URL
            </Label>
            <Input
              id="site_url"
              value={formData.site_url}
              onChange={(e) => setFormData({ ...formData, site_url: e.target.value })}
              placeholder="https://yourdomain.com"
            />
            <p className="text-xs text-muted-foreground">
              Used for canonical URLs and Open Graph tags
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="twitter_handle" className="flex items-center gap-2">
              <Twitter className="h-4 w-4" />
              Twitter Handle
            </Label>
            <Input
              id="twitter_handle"
              value={formData.twitter_handle}
              onChange={(e) => setFormData({ ...formData, twitter_handle: e.target.value })}
              placeholder="@yourhandle"
            />
            <p className="text-xs text-muted-foreground">
              Used for Twitter Card meta tags
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="google_verification">Google Site Verification</Label>
            <Input
              id="google_verification"
              value={formData.google_verification}
              onChange={(e) => setFormData({ ...formData, google_verification: e.target.value })}
              placeholder="Google verification code"
            />
            <p className="text-xs text-muted-foreground">
              Get this from Google Search Console
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bing_verification">Bing Site Verification</Label>
            <Input
              id="bing_verification"
              value={formData.bing_verification}
              onChange={(e) => setFormData({ ...formData, bing_verification: e.target.value })}
              placeholder="Bing verification code"
            />
            <p className="text-xs text-muted-foreground">
              Get this from Bing Webmaster Tools
            </p>
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <Button onClick={handleSave} disabled={saveMutation.isPending}>
            {saveMutation.isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            Save Global Settings
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default GlobalSEOSettings;
