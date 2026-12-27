import { useState, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Bot, Plus, X } from "lucide-react";

interface RobotsConfig {
  allow_all: boolean;
  disallow_paths: string[];
  allow_paths: string[];
  crawl_delay: number;
}

const RobotsSettings = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [newDisallowPath, setNewDisallowPath] = useState("");
  const [newAllowPath, setNewAllowPath] = useState("");
  
  const [formData, setFormData] = useState<RobotsConfig>({
    allow_all: true,
    disallow_paths: ["/admin", "/profile", "/generate"],
    allow_paths: ["/"],
    crawl_delay: 1,
  });

  const { data: robotsConfig, isLoading } = useQuery({
    queryKey: ["admin-robots-config"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", "robots_config")
        .maybeSingle();
      if (error) throw error;
      return (data?.value as unknown as RobotsConfig) || null;
    },
  });

  useEffect(() => {
    if (robotsConfig) {
      setFormData({
        allow_all: robotsConfig.allow_all ?? true,
        disallow_paths: robotsConfig.disallow_paths || [],
        allow_paths: robotsConfig.allow_paths || ["/"],
        crawl_delay: robotsConfig.crawl_delay ?? 1,
      });
    }
  }, [robotsConfig]);

  const saveMutation = useMutation({
    mutationFn: async (data: RobotsConfig) => {
      // Try update first
      const { data: existing } = await supabase
        .from("site_settings")
        .select("id")
        .eq("key", "robots_config")
        .maybeSingle();

      if (existing) {
        const { error } = await supabase
          .from("site_settings")
          .update({ value: data as unknown as Json, updated_at: new Date().toISOString() })
          .eq("key", "robots_config");
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("site_settings")
          .insert([{ key: "robots_config", value: data as unknown as Json }]);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-robots-config"] });
      toast({ title: "Robots.txt configuration saved" });
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const handleSave = () => {
    saveMutation.mutate(formData);
  };

  const addDisallowPath = () => {
    if (newDisallowPath && !formData.disallow_paths.includes(newDisallowPath)) {
      setFormData({
        ...formData,
        disallow_paths: [...formData.disallow_paths, newDisallowPath],
      });
      setNewDisallowPath("");
    }
  };

  const removeDisallowPath = (path: string) => {
    setFormData({
      ...formData,
      disallow_paths: formData.disallow_paths.filter((p) => p !== path),
    });
  };

  const addAllowPath = () => {
    if (newAllowPath && !formData.allow_paths.includes(newAllowPath)) {
      setFormData({
        ...formData,
        allow_paths: [...formData.allow_paths, newAllowPath],
      });
      setNewAllowPath("");
    }
  };

  const removeAllowPath = (path: string) => {
    setFormData({
      ...formData,
      allow_paths: formData.allow_paths.filter((p) => p !== path),
    });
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
          <Bot className="h-5 w-5 text-primary" />
          Robots.txt Configuration
        </CardTitle>
        <CardDescription>
          Control how search engine crawlers access your site
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <Label htmlFor="allow_all">Allow All Crawlers</Label>
            <p className="text-xs text-muted-foreground">
              Enable general crawling access (recommended)
            </p>
          </div>
          <Switch
            id="allow_all"
            checked={formData.allow_all}
            onCheckedChange={(checked) => setFormData({ ...formData, allow_all: checked })}
          />
        </div>

        <div className="space-y-3">
          <Label>Crawl Delay (seconds)</Label>
          <Input
            type="number"
            min={0}
            max={60}
            value={formData.crawl_delay}
            onChange={(e) => setFormData({ ...formData, crawl_delay: parseInt(e.target.value) || 0 })}
            className="w-32"
          />
          <p className="text-xs text-muted-foreground">
            Time between crawler requests (0-60 seconds)
          </p>
        </div>

        <div className="space-y-3">
          <Label>Disallowed Paths</Label>
          <p className="text-xs text-muted-foreground">
            Paths that search engines should NOT crawl
          </p>
          <div className="flex gap-2">
            <Input
              value={newDisallowPath}
              onChange={(e) => setNewDisallowPath(e.target.value)}
              placeholder="/admin, /private, etc."
              onKeyPress={(e) => e.key === "Enter" && addDisallowPath()}
            />
            <Button type="button" variant="outline" size="icon" onClick={addDisallowPath}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.disallow_paths.map((path) => (
              <Badge key={path} variant="secondary" className="gap-1">
                {path}
                <button onClick={() => removeDisallowPath(path)} className="ml-1 hover:text-destructive">
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <Label>Allowed Paths</Label>
          <p className="text-xs text-muted-foreground">
            Paths explicitly allowed for crawling
          </p>
          <div className="flex gap-2">
            <Input
              value={newAllowPath}
              onChange={(e) => setNewAllowPath(e.target.value)}
              placeholder="/, /blog, etc."
              onKeyPress={(e) => e.key === "Enter" && addAllowPath()}
            />
            <Button type="button" variant="outline" size="icon" onClick={addAllowPath}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.allow_paths.map((path) => (
              <Badge key={path} variant="default" className="gap-1">
                {path}
                <button onClick={() => removeAllowPath(path)} className="ml-1 hover:text-destructive">
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <Button onClick={handleSave} disabled={saveMutation.isPending}>
            {saveMutation.isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            Save Robots Configuration
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default RobotsSettings;
