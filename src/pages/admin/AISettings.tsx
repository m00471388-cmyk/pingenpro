import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { 
  Sparkles, 
  Image as ImageIcon, 
  Check, 
  X, 
  Loader2, 
  Eye, 
  EyeOff,
  Star,
  TestTube,
  Save,
} from "lucide-react";

interface AIProviderConfig {
  enabled: boolean;
  api_key?: string;
  model: string;
}

interface AIProviders {
  lovable: AIProviderConfig;
  openai: AIProviderConfig;
  deepseek: AIProviderConfig;
  gemini: AIProviderConfig;
}

interface StockProvider {
  id: string;
  provider: string;
  api_key: string | null;
  is_enabled: boolean;
  priority: number;
}

const AISettings = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [showApiKeys, setShowApiKeys] = useState<Record<string, boolean>>({});
  const [localProviders, setLocalProviders] = useState<AIProviders | null>(null);
  const [localStockProviders, setLocalStockProviders] = useState<StockProvider[]>([]);
  const [defaultProvider, setDefaultProvider] = useState<string>("lovable");
  const [testingProvider, setTestingProvider] = useState<string | null>(null);

  // Fetch AI providers config
  const { data: aiConfig, isLoading: loadingAI } = useQuery({
    queryKey: ["ai-config"],
    queryFn: async () => {
      const [providersResult, defaultResult] = await Promise.all([
        supabase.from("app_config").select("value").eq("key", "ai_providers").single(),
        supabase.from("app_config").select("value").eq("key", "ai_default_provider").single(),
      ]);
      
      return {
        providers: providersResult.data?.value as unknown as AIProviders,
        default: (defaultResult.data?.value as string)?.replace(/"/g, "") || "lovable",
      };
    },
  });

  // Fetch stock image providers
  const { data: stockProviders, isLoading: loadingStock } = useQuery({
    queryKey: ["stock-providers"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("api_settings")
        .select("*")
        .in("provider", ["pixabay", "pexels", "unsplash"])
        .order("priority");
      
      if (error) throw error;
      return data as StockProvider[];
    },
  });

  const defaultProviders: AIProviders = {
    lovable: { enabled: true, model: "google/gemini-3-flash-preview" },
    openai: { enabled: false, model: "gpt-4" },
    deepseek: { enabled: false, model: "deepseek-chat" },
    gemini: { enabled: false, model: "gemini-pro" },
  };

  // Initialize local state from fetched data - always ensure providers exist
  useEffect(() => {
    if (aiConfig?.providers && Object.keys(aiConfig.providers).length > 0) {
      // Merge with defaults to ensure all providers exist
      setLocalProviders({ ...defaultProviders, ...aiConfig.providers });
    } else {
      setLocalProviders(defaultProviders);
    }
    setDefaultProvider(aiConfig?.default || "lovable");
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aiConfig]);

  useEffect(() => {
    if (stockProviders) {
      setLocalStockProviders(stockProviders);
    }
  }, [stockProviders]);

  // Save AI providers (manual select+insert/update to handle missing rows)
  const saveAIMutation = useMutation({
    mutationFn: async () => {
      // Save providers
      const { data: existingProviders } = await supabase.from("app_config").select("id").eq("key", "ai_providers").maybeSingle();
      if (existingProviders) {
        await supabase.from("app_config").update({ value: JSON.parse(JSON.stringify(localProviders)) }).eq("key", "ai_providers");
      } else {
        await supabase.from("app_config").insert({ key: "ai_providers", value: JSON.parse(JSON.stringify(localProviders)) });
      }
      // Save default provider
      const { data: existingDefault } = await supabase.from("app_config").select("id").eq("key", "ai_default_provider").maybeSingle();
      if (existingDefault) {
        await supabase.from("app_config").update({ value: JSON.parse(JSON.stringify(`"${defaultProvider}"`)) }).eq("key", "ai_default_provider");
      } else {
        await supabase.from("app_config").insert({ key: "ai_default_provider", value: JSON.parse(JSON.stringify(`"${defaultProvider}"`)) });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ai-config"] });
      toast({ title: "AI Settings Saved" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to save AI settings", variant: "destructive" });
    },
  });

  // Save stock providers
  const saveStockMutation = useMutation({
    mutationFn: async () => {
      for (const provider of localStockProviders) {
        await supabase
          .from("api_settings")
          .update({ 
            api_key: provider.api_key,
            is_enabled: provider.is_enabled,
            priority: provider.priority,
          })
          .eq("id", provider.id);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["stock-providers"] });
      toast({ title: "Stock Image Settings Saved" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to save stock settings", variant: "destructive" });
    },
  });

  // Test provider connection
  const testProvider = async (provider: string, type: "ai" | "stock") => {
    setTestingProvider(provider);
    try {
      if (type === "ai") {
        const { data, error } = await supabase.functions.invoke("ai-generate", {
          body: { type: "title", content: "Test connection" },
        });
        if (error) throw error;
        toast({ title: "Connection Successful", description: `${provider} is working correctly` });
      } else {
        const { data, error } = await supabase.functions.invoke("fetch-stock-images", {
          body: { query: "nature", provider },
        });
        if (error) throw error;
        if (data.images?.length > 0) {
          toast({ title: "Connection Successful", description: `${provider} returned ${data.images.length} images` });
        } else {
          toast({ title: "Warning", description: data.error || "No images returned", variant: "destructive" });
        }
      }
    } catch (error) {
      toast({ 
        title: "Connection Failed", 
        description: error instanceof Error ? error.message : "Unknown error",
        variant: "destructive"
      });
    } finally {
      setTestingProvider(null);
    }
  };

  const updateAIProvider = (provider: keyof AIProviders, field: keyof AIProviderConfig, value: string | boolean) => {
    if (!localProviders) return;
    setLocalProviders({
      ...localProviders,
      [provider]: {
        ...localProviders[provider],
        [field]: value,
      },
    });
  };

  const updateStockProvider = (id: string, field: keyof StockProvider, value: string | boolean | number) => {
    setLocalStockProviders(providers => 
      providers.map(p => p.id === id ? { ...p, [field]: value } : p)
    );
  };

  const toggleApiKeyVisibility = (key: string) => {
    setShowApiKeys(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const aiProviderInfo = {
    lovable: { 
      name: "Lovable AI", 
      description: "Built-in AI (no API key required)", 
      models: ["google/gemini-3-flash-preview", "google/gemini-2.5-flash", "openai/gpt-5-mini"],
      color: "bg-primary",
    },
    openai: { 
      name: "OpenAI", 
      description: "GPT-4 and GPT-3.5", 
      models: ["gpt-4", "gpt-4-turbo", "gpt-3.5-turbo"],
      color: "bg-green-500",
    },
    deepseek: { 
      name: "DeepSeek", 
      description: "Cost-effective AI", 
      models: ["deepseek-chat", "deepseek-coder"],
      color: "bg-blue-500",
    },
    gemini: { 
      name: "Google Gemini", 
      description: "Gemini Pro", 
      models: ["gemini-pro", "gemini-pro-vision"],
      color: "bg-yellow-500",
    },
  };

  const stockProviderInfo = {
    pixabay: { name: "Pixabay", description: "Free stock photos", url: "https://pixabay.com/api/docs/" },
    pexels: { name: "Pexels", description: "High quality photos", url: "https://www.pexels.com/api/" },
    unsplash: { name: "Unsplash", description: "Beautiful free images", url: "https://unsplash.com/developers" },
  };

  if (loadingAI || loadingStock) {
    return (
      <AdminLayout title="AI & API Settings">
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="AI & API Settings" description="Configure AI providers and stock image APIs">
      <div className="space-y-6">
        <Tabs defaultValue="ai" className="space-y-6">
          <TabsList>
            <TabsTrigger value="ai" className="gap-2">
              <Sparkles className="h-4 w-4" />
              AI Providers
            </TabsTrigger>
            <TabsTrigger value="stock" className="gap-2">
              <ImageIcon className="h-4 w-4" />
              Stock Images
            </TabsTrigger>
          </TabsList>

          {/* AI Providers Tab */}
          <TabsContent value="ai" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Default Provider</CardTitle>
                <CardDescription>Select the default AI provider for generating content</CardDescription>
              </CardHeader>
              <CardContent>
                <Select value={defaultProvider} onValueChange={setDefaultProvider}>
                  <SelectTrigger className="w-64">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(aiProviderInfo).map(([key, info]) => (
                      <SelectItem key={key} value={key}>
                        <span className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${info.color}`} />
                          {info.name}
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-2">
              {localProviders && Object.entries(localProviders).map(([key, config]) => {
                const info = aiProviderInfo[key as keyof typeof aiProviderInfo];
                if (!info) return null; // Skip unknown providers
                const isDefault = defaultProvider === key;
                
                return (
                  <Card key={key} className={isDefault ? "ring-2 ring-primary" : ""}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg ${info.color} flex items-center justify-center`}>
                            <Sparkles className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <CardTitle className="text-lg flex items-center gap-2">
                              {info.name}
                              {isDefault && (
                                <Badge variant="default" className="text-xs">
                                  <Star className="h-3 w-3 mr-1" />
                                  Default
                                </Badge>
                              )}
                            </CardTitle>
                            <CardDescription>{info.description}</CardDescription>
                          </div>
                        </div>
                        <Switch
                          checked={config.enabled}
                          onCheckedChange={(enabled) => updateAIProvider(key as keyof AIProviders, "enabled", enabled)}
                        />
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {key !== "lovable" && (
                        <div className="space-y-2">
                          <Label>API Key</Label>
                          <div className="flex gap-2">
                            <div className="relative flex-1">
                              <Input
                                type={showApiKeys[key] ? "text" : "password"}
                                value={config.api_key || ""}
                                onChange={(e) => updateAIProvider(key as keyof AIProviders, "api_key", e.target.value)}
                                placeholder="Enter API key..."
                              />
                              <button
                                type="button"
                                onClick={() => toggleApiKeyVisibility(key)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                              >
                                {showApiKeys[key] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                              </button>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="space-y-2">
                        <Label>Model</Label>
                        <Select
                          value={config.model}
                          onValueChange={(model) => updateAIProvider(key as keyof AIProviders, "model", model)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {info.models.map((model) => (
                              <SelectItem key={model} value={model}>
                                {model}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => testProvider(key, "ai")}
                        disabled={!config.enabled || testingProvider === key}
                        className="w-full"
                      >
                        {testingProvider === key ? (
                          <Loader2 className="h-4 w-4 animate-spin mr-2" />
                        ) : (
                          <TestTube className="h-4 w-4 mr-2" />
                        )}
                        Test Connection
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="flex justify-end">
              <Button onClick={() => saveAIMutation.mutate()} disabled={saveAIMutation.isPending}>
                {saveAIMutation.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  <Save className="h-4 w-4 mr-2" />
                )}
                Save AI Settings
              </Button>
            </div>
          </TabsContent>

          {/* Stock Images Tab */}
          <TabsContent value="stock" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Stock Image Providers</CardTitle>
                <CardDescription>
                  Configure API keys for stock image services. Images are searched in priority order.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {localStockProviders.map((provider, index) => {
                  const info = stockProviderInfo[provider.provider as keyof typeof stockProviderInfo];
                  
                  return (
                    <div key={provider.id} className="flex items-start gap-4 p-4 rounded-lg border bg-card">
                      <div className="flex items-center gap-2 min-w-[40px]">
                        <Badge variant="outline" className="font-mono">
                          #{provider.priority}
                        </Badge>
                      </div>
                      
                      <div className="flex-1 space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium">{info?.name || provider.provider}</h4>
                            <p className="text-sm text-muted-foreground">{info?.description}</p>
                          </div>
                          <Switch
                            checked={provider.is_enabled}
                            onCheckedChange={(enabled) => updateStockProvider(provider.id, "is_enabled", enabled)}
                          />
                        </div>

                        <div className="flex gap-2">
                          <div className="relative flex-1">
                            <Input
                              type={showApiKeys[provider.provider] ? "text" : "password"}
                              value={provider.api_key || ""}
                              onChange={(e) => updateStockProvider(provider.id, "api_key", e.target.value)}
                              placeholder={`Enter ${info?.name} API key...`}
                            />
                            <button
                              type="button"
                              onClick={() => toggleApiKeyVisibility(provider.provider)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            >
                              {showApiKeys[provider.provider] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                          </div>
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => testProvider(provider.provider, "stock")}
                            disabled={!provider.is_enabled || !provider.api_key || testingProvider === provider.provider}
                          >
                            {testingProvider === provider.provider ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <TestTube className="h-4 w-4" />
                            )}
                          </Button>
                        </div>

                        {info?.url && (
                          <p className="text-xs text-muted-foreground">
                            Get API key: <a href={info.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{info.url}</a>
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button onClick={() => saveStockMutation.mutate()} disabled={saveStockMutation.isPending}>
                {saveStockMutation.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  <Save className="h-4 w-4 mr-2" />
                )}
                Save Stock Settings
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
};

export default AISettings;
