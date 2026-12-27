import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Palette, Globe, Settings2, Save, Search, Upload, Image, Check } from "lucide-react";
import { CompactLoader } from "@/components/ui/PageLoader";
import type { SiteSettings, GlobalSEOSettings } from "@/hooks/useSEO";

const COLOR_PRESETS = [
  { name: "Pinterest Red", primary: "356 100% 45%", secondary: "350 100% 97%", accent: "356 84% 42%" },
  { name: "Ocean Blue", primary: "210 100% 45%", secondary: "210 100% 97%", accent: "220 80% 38%" },
  { name: "Forest Green", primary: "150 80% 35%", secondary: "150 100% 97%", accent: "160 70% 30%" },
  { name: "Royal Purple", primary: "270 70% 50%", secondary: "270 100% 97%", accent: "280 65% 40%" },
  { name: "Sunset Orange", primary: "25 95% 50%", secondary: "25 100% 97%", accent: "15 85% 42%" },
  { name: "Hot Pink", primary: "330 85% 50%", secondary: "330 100% 97%", accent: "340 75% 40%" },
];

// HSL string "H S% L%" <-> hex conversion helpers
function hslToHex(hslStr: string): string {
  const parts = hslStr.replace(/%/g, "").split(/\s+/).map(Number);
  if (parts.length < 3 || parts.some(isNaN)) return "#e11d48";
  const h = parts[0], s = parts[1] / 100, l = parts[2] / 100;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, "0");
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

function hexToHsl(hex: string): string {
  let r = 0, g = 0, b = 0;
  if (hex.length === 7) {
    r = parseInt(hex.slice(1, 3), 16) / 255;
    g = parseInt(hex.slice(3, 5), 16) / 255;
    b = parseInt(hex.slice(5, 7), 16) / 255;
  }
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

const AdminAppearance = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [branding, setBranding] = useState({
    site_name: "PinGen",
    tagline: "Create Beautiful Pinterest Pins in Seconds",
    logo_url: "",
    favicon_url: "",
  });

  const [colors, setColors] = useState({
    primary: "339 100% 55%",
    secondary: "270 60% 50%",
    accent: "45 100% 50%",
  });

  const [features, setFeatures] = useState({
    blog_enabled: true,
    pricing_enabled: true,
    rss_enabled: true,
    maintenance_mode: false,
    allow_signups: true,
  });

  const [seoDefaults, setSeoDefaults] = useState({
    meta_title: "PinGen - Pinterest Pin Generator",
    meta_description: "Create stunning Pinterest pins from your blog content.",
  });

  const [socialLinks, setSocialLinks] = useState({
    twitter: "",
    instagram: "",
    pinterest: "",
    youtube: "",
  });

  const [seoGlobal, setSeoGlobal] = useState<GlobalSEOSettings>({
    google_verification: "",
    bing_verification: "",
    site_url: "",
    twitter_handle: "",
  });

  const { data: settings, isLoading } = useQuery({
    queryKey: ["admin-site-settings"],
    queryFn: async () => {
      const { data, error } = await supabase.from("site_settings").select("*");
      if (error) throw error;
      
      const settingsMap: Record<string, unknown> = {};
      data?.forEach((item) => {
        settingsMap[item.key] = item.value;
      });
      return settingsMap as SiteSettings;
    },
  });

  useEffect(() => {
    if (settings) {
      if (settings.branding) setBranding(settings.branding);
      if (settings.colors) setColors(settings.colors);
      if (settings.features) setFeatures(settings.features);
      if (settings.seo_defaults) setSeoDefaults(settings.seo_defaults);
      if (settings.social_links) setSocialLinks(settings.social_links);
      if (settings.seo_global) setSeoGlobal(settings.seo_global);
    }
  }, [settings]);

  const saveMutation = useMutation({
    mutationFn: async () => {
      const updates = [
        { key: "branding", value: JSON.parse(JSON.stringify(branding)) },
        { key: "colors", value: JSON.parse(JSON.stringify(colors)) },
        { key: "features", value: JSON.parse(JSON.stringify(features)) },
        { key: "seo_defaults", value: JSON.parse(JSON.stringify(seoDefaults)) },
        { key: "social_links", value: JSON.parse(JSON.stringify(socialLinks)) },
        { key: "seo_global", value: JSON.parse(JSON.stringify(seoGlobal)) },
      ];

      for (const update of updates) {
        const { error } = await supabase
          .from("site_settings")
          .upsert(update, { onConflict: "key" });
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-site-settings"] });
      queryClient.invalidateQueries({ queryKey: ["site-settings"] });
      queryClient.invalidateQueries({ queryKey: ["global-seo"] });
      toast({ title: "Settings saved successfully" });
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  if (isLoading) {
    return (
      <AdminLayout title="Site Appearance" description="Loading...">
        <CompactLoader message="Loading appearance settings..." />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      title="Site Appearance"
      description="Customize branding and global settings"
      actions={
        <Button onClick={() => saveMutation.mutate()} disabled={saveMutation.isPending}>
          {saveMutation.isPending ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Save className="h-4 w-4 mr-2" />
          )}
          Save Changes
        </Button>
      }
    >
      <div className="max-w-4xl space-y-6">
        {/* Branding */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" />
              Branding
            </CardTitle>
            <CardDescription>Site name, tagline, and logos</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="site_name">Site Name</Label>
                <Input
                  id="site_name"
                  value={branding.site_name}
                  onChange={(e) => setBranding({ ...branding, site_name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tagline">Tagline</Label>
                <Input
                  id="tagline"
                  value={branding.tagline}
                  onChange={(e) => setBranding({ ...branding, tagline: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="logo_url">Logo</Label>
                <div className="flex gap-2 items-center">
                  {branding.logo_url && (
                    <img 
                      src={branding.logo_url} 
                      alt="Logo" 
                      className="h-10 w-auto rounded border object-contain bg-muted" 
                    />
                  )}
                  <Input
                    id="logo_url"
                    value={branding.logo_url}
                    onChange={(e) => setBranding({ ...branding, logo_url: e.target.value })}
                    placeholder="https://... or upload"
                    className="flex-1"
                  />
                  <label className="cursor-pointer">
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        
                        const fileExt = file.name.split('.').pop();
                        const filePath = `branding/logo-${Date.now()}.${fileExt}`;
                        
                        const { error: uploadError } = await supabase.storage
                          .from('pin-images')
                          .upload(filePath, file);
                        
                        if (uploadError) {
                          toast({ title: "Upload failed", description: uploadError.message, variant: "destructive" });
                          return;
                        }
                        
                        const { data: { publicUrl } } = supabase.storage
                          .from('pin-images')
                          .getPublicUrl(filePath);
                        
                        setBranding({ ...branding, logo_url: publicUrl });
                        toast({ title: "Logo uploaded successfully!" });
                      }}
                    />
                    <Button variant="outline" size="icon" type="button" asChild>
                      <span><Upload className="h-4 w-4" /></span>
                    </Button>
                  </label>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="favicon_url">Favicon</Label>
                <div className="flex gap-2 items-center">
                  {branding.favicon_url && (
                    <img 
                      src={branding.favicon_url} 
                      alt="Favicon" 
                      className="h-8 w-8 rounded border object-contain bg-muted" 
                    />
                  )}
                  <Input
                    id="favicon_url"
                    value={branding.favicon_url}
                    onChange={(e) => setBranding({ ...branding, favicon_url: e.target.value })}
                    placeholder="https://... or upload"
                    className="flex-1"
                  />
                  <label className="cursor-pointer">
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="hidden" 
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        
                        const fileExt = file.name.split('.').pop();
                        const filePath = `branding/favicon-${Date.now()}.${fileExt}`;
                        
                        const { error: uploadError } = await supabase.storage
                          .from('pin-images')
                          .upload(filePath, file);
                        
                        if (uploadError) {
                          toast({ title: "Upload failed", description: uploadError.message, variant: "destructive" });
                          return;
                        }
                        
                        const { data: { publicUrl } } = supabase.storage
                          .from('pin-images')
                          .getPublicUrl(filePath);
                        
                        setBranding({ ...branding, favicon_url: publicUrl });
                        toast({ title: "Favicon uploaded successfully!" });
                      }}
                    />
                    <Button variant="outline" size="icon" type="button" asChild>
                      <span><Upload className="h-4 w-4" /></span>
                    </Button>
                  </label>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Global SEO Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5 text-primary" />
              Global SEO
            </CardTitle>
            <CardDescription>Search engine verification and site URL configuration</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="site_url">Site URL</Label>
              <Input
                id="site_url"
                value={seoGlobal.site_url || ""}
                onChange={(e) => setSeoGlobal({ ...seoGlobal, site_url: e.target.value })}
                placeholder="https://yoursite.com"
              />
              <p className="text-sm text-muted-foreground">Used for canonical URLs, sitemap, and Open Graph</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="google_verification">Google Search Console</Label>
                <Input
                  id="google_verification"
                  value={seoGlobal.google_verification || ""}
                  onChange={(e) => setSeoGlobal({ ...seoGlobal, google_verification: e.target.value })}
                  placeholder="Verification code"
                />
                <p className="text-sm text-muted-foreground">Content of google-site-verification meta tag</p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="bing_verification">Bing Webmaster</Label>
                <Input
                  id="bing_verification"
                  value={seoGlobal.bing_verification || ""}
                  onChange={(e) => setSeoGlobal({ ...seoGlobal, bing_verification: e.target.value })}
                  placeholder="Verification code"
                />
                <p className="text-sm text-muted-foreground">Content of msvalidate.01 meta tag</p>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="twitter_handle">Twitter Handle</Label>
              <Input
                id="twitter_handle"
                value={seoGlobal.twitter_handle || ""}
                onChange={(e) => setSeoGlobal({ ...seoGlobal, twitter_handle: e.target.value })}
                placeholder="@yourhandle"
              />
              <p className="text-sm text-muted-foreground">Used for Twitter Card attribution</p>
            </div>
          </CardContent>
        </Card>

        {/* Colors */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5 text-primary" />
              Theme Colors
            </CardTitle>
            <CardDescription>Pick a quick theme or customize manually. Changes apply site-wide after saving.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Quick Theme Presets */}
            <div>
              <p className="text-sm font-medium mb-3">Quick Themes</p>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                {COLOR_PRESETS.map((preset) => {
                  const isActive = colors.primary === preset.primary && colors.secondary === preset.secondary && colors.accent === preset.accent;
                  return (
                    <button
                      key={preset.name}
                      onClick={() => setColors({ primary: preset.primary, secondary: preset.secondary, accent: preset.accent })}
                      className={`relative rounded-xl border-2 p-2 transition-all hover:scale-105 ${isActive ? "border-foreground shadow-lg" : "border-border hover:border-foreground/30"}`}
                    >
                      <div className="flex gap-0.5 rounded-lg overflow-hidden h-8 mb-1.5">
                        <div className="flex-1" style={{ backgroundColor: `hsl(${preset.primary})` }} />
                        <div className="flex-1" style={{ backgroundColor: `hsl(${preset.accent})` }} />
                        <div className="flex-1" style={{ backgroundColor: `hsl(${preset.secondary})` }} />
                      </div>
                      <p className="text-[10px] font-medium text-center truncate">{preset.name}</p>
                      {isActive && (
                        <div className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-foreground text-background flex items-center justify-center">
                          <Check className="h-3 w-3" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t pt-4">
              <p className="text-sm font-medium mb-4">Custom Colors</p>
            {[
              { key: "primary" as const, label: "Primary Color", desc: "Main brand color used for buttons, links, and accents" },
              { key: "secondary" as const, label: "Secondary Color", desc: "Background tints and secondary elements" },
              { key: "accent" as const, label: "Accent Color", desc: "Highlights, badges, and gradient endpoints" },
            ].map(({ key, label, desc }) => (
              <div key={key} className="space-y-2">
                <Label>{label}</Label>
                <p className="text-xs text-muted-foreground">{desc}</p>
                <div className="flex gap-3 items-center">
                  <input
                    type="color"
                    value={hslToHex(colors[key])}
                    onChange={(e) => {
                      const hex = e.target.value;
                      const hsl = hexToHsl(hex);
                      setColors({ ...colors, [key]: hsl });
                    }}
                    className="w-12 h-12 rounded-lg border cursor-pointer p-0.5"
                  />
                  <div
                    className="w-12 h-12 rounded-lg border shadow-inner"
                    style={{ backgroundColor: `hsl(${colors[key]})` }}
                  />
                  <Input
                    value={colors[key]}
                    onChange={(e) => setColors({ ...colors, [key]: e.target.value })}
                    placeholder="356 100% 45%"
                    className="flex-1"
                  />
                </div>
              </div>
            ))}
            </div>

            <div className="pt-4 border-t">
              <p className="text-sm font-medium mb-3">Live Preview</p>
              <div className="flex flex-wrap gap-3">
                <button 
                  className="px-6 py-2.5 rounded-xl text-white font-semibold text-sm"
                  style={{ backgroundColor: `hsl(${colors.primary})` }}
                >
                  Primary Button
                </button>
                <span 
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{ backgroundColor: `hsl(${colors.accent})`, color: 'white' }}
                >
                  Accent Badge
                </span>
                <span 
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{ backgroundColor: `hsl(${colors.secondary})`, color: `hsl(${colors.primary})` }}
                >
                  Secondary Badge
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Feature Toggles */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings2 className="h-5 w-5 text-primary" />
              Feature Toggles
            </CardTitle>
            <CardDescription>Enable or disable site features</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Blog</Label>
                <p className="text-sm text-muted-foreground">Show blog section</p>
              </div>
              <Switch
                checked={features.blog_enabled}
                onCheckedChange={(checked) => setFeatures({ ...features, blog_enabled: checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Pricing Page</Label>
                <p className="text-sm text-muted-foreground">Show pricing page</p>
              </div>
              <Switch
                checked={features.pricing_enabled}
                onCheckedChange={(checked) => setFeatures({ ...features, pricing_enabled: checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>RSS Feature</Label>
                <p className="text-sm text-muted-foreground">Enable RSS to Pin generation</p>
              </div>
              <Switch
                checked={features.rss_enabled}
                onCheckedChange={(checked) => setFeatures({ ...features, rss_enabled: checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Allow Signups</Label>
                <p className="text-sm text-muted-foreground">Allow new user registrations</p>
              </div>
              <Switch
                checked={features.allow_signups}
                onCheckedChange={(checked) => setFeatures({ ...features, allow_signups: checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Maintenance Mode</Label>
                <p className="text-sm text-muted-foreground">Show maintenance page to visitors</p>
              </div>
              <Switch
                checked={features.maintenance_mode}
                onCheckedChange={(checked) => setFeatures({ ...features, maintenance_mode: checked })}
              />
            </div>
          </CardContent>
        </Card>

        {/* SEO Defaults */}
        <Card>
          <CardHeader>
            <CardTitle>Default SEO</CardTitle>
            <CardDescription>Fallback meta tags for pages without custom SEO</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="default_meta_title">Default Meta Title</Label>
              <Input
                id="default_meta_title"
                value={seoDefaults.meta_title}
                onChange={(e) => setSeoDefaults({ ...seoDefaults, meta_title: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="default_meta_description">Default Meta Description</Label>
              <Input
                id="default_meta_description"
                value={seoDefaults.meta_description}
                onChange={(e) => setSeoDefaults({ ...seoDefaults, meta_description: e.target.value })}
              />
            </div>
          </CardContent>
        </Card>

        {/* Social Links */}
        <Card>
          <CardHeader>
            <CardTitle>Social Links</CardTitle>
            <CardDescription>Links to your social media profiles</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="twitter">Twitter</Label>
                <Input
                  id="twitter"
                  value={socialLinks.twitter}
                  onChange={(e) => setSocialLinks({ ...socialLinks, twitter: e.target.value })}
                  placeholder="https://twitter.com/..."
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="instagram">Instagram</Label>
                <Input
                  id="instagram"
                  value={socialLinks.instagram}
                  onChange={(e) => setSocialLinks({ ...socialLinks, instagram: e.target.value })}
                  placeholder="https://instagram.com/..."
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pinterest">Pinterest</Label>
                <Input
                  id="pinterest"
                  value={socialLinks.pinterest}
                  onChange={(e) => setSocialLinks({ ...socialLinks, pinterest: e.target.value })}
                  placeholder="https://pinterest.com/..."
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="youtube">YouTube</Label>
                <Input
                  id="youtube"
                  value={socialLinks.youtube}
                  onChange={(e) => setSocialLinks({ ...socialLinks, youtube: e.target.value })}
                  placeholder="https://youtube.com/..."
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminAppearance;
