import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Globe, Shield, Bell, Save, Palette, Mail, Clock, Gauge, Tag, CalendarIcon, CreditCard, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CompactLoader } from "@/components/ui/PageLoader";

const AdminSettings = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const [settings, setSettings] = useState({
    siteName: "",
    maintenanceMode: false,
    allowSignups: true,
    announcement: "",
  });

  const [showAnnouncementBar, setShowAnnouncementBar] = useState(true);

  const [schedulerLimits, setSchedulerLimits] = useState({
    rate_limits_enabled: false,
    max_pins_per_day: 10,
    max_pins_per_hour: 2,
    min_gap_minutes: 30,
    max_pins_per_url_per_day: 2,
    max_pins_per_board_per_day: 3,
  });

  const [freeToolLimits, setFreeToolLimits] = useState({
    enabled: true,
    guest_daily_limit: 3,
    free_user_daily_limit: 10,
    show_signup_prompt: true,
  });

  const [branding, setBranding] = useState({
    site_name: "PinGen Pro Studio",
    tagline: "Create Beautiful Pinterest Pins",
    logo_url: "",
    favicon_url: "",
  });

  const [siteUrl, setSiteUrl] = useState("");

  const [promotions, setPromotions] = useState({
    enabled: false,
    type: "percentage_discount" as string,
    discount_percent: 50,
    coupon_code: "",
    title: "",
    description: "",
    show_countdown: false,
    countdown_end: "",
    show_on_auth: false,
    show_on_pricing: false,
    show_on_announcement: false,
    show_on_hero: false,
  });

  const [leadMagnet, setLeadMagnet] = useState({
    title: "Get Your Free Pinterest Guide",
    description: "Enter your email to receive our exclusive Pinterest Pin Ranking Guide.",
    cta_text: "Send Me the Guide",
    pdf_url: "",
    is_active: false,
    trigger_type: "scroll",
    frequency: "once_per_session",
    show_on: "all",
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const { data, error } = await supabase
          .from("app_config")
          .select("key, value");

        if (error) throw error;

        if (data) {
          const configMap: Record<string, unknown> = {};
          data.forEach((item) => {
            configMap[item.key] = item.value;
          });

          // Load show_announcement_bar toggle
          if (configMap.show_announcement_bar !== undefined) {
            setShowAnnouncementBar(configMap.show_announcement_bar !== false && configMap.show_announcement_bar !== "false");
          }

          setSettings((prev) => ({
            ...prev,
            ...Object.fromEntries(
              Object.entries(configMap)
                .filter(([key]) => key !== "show_announcement_bar")
                .map(([key, value]) => [key, typeof value === "object" ? value : value])
            ),
          }));
        }
      } catch (error) {
        console.error("Error fetching settings:", error);
      }

      // Fetch branding from site_settings
      try {
        const { data: siteData } = await supabase.from("site_settings").select("*");
        if (siteData) {
          siteData.forEach((item: { key: string; value: unknown }) => {
            if (item.key === "branding" && typeof item.value === "object" && item.value !== null) {
              const b = item.value as Record<string, string>;
              setBranding((prev) => ({
                ...prev,
                site_name: b.site_name || prev.site_name,
                tagline: b.tagline || prev.tagline,
                logo_url: b.logo_url || "",
                favicon_url: b.favicon_url || "",
              }));
            }
            if (item.key === "seo_global" && typeof item.value === "object" && item.value !== null) {
              const s = item.value as Record<string, string>;
              setSiteUrl(s.site_url || "");
            }
          });
        }
      } catch (error) {
        console.error("Error fetching branding:", error);
      }

      // Fetch lead magnet
      try {
        const { data: lmData } = await supabase.from("lead_magnets").select("*").limit(1).maybeSingle();
        if (lmData) {
          setLeadMagnet({
            title: lmData.title || "",
            description: lmData.description || "",
            cta_text: lmData.cta_text || "",
            pdf_url: lmData.pdf_url || "",
            is_active: lmData.is_active || false,
            trigger_type: lmData.trigger_type || "scroll",
            frequency: lmData.frequency || "once_per_session",
            show_on: lmData.show_on || "all",
          });
        }
      } catch (error) {
        console.error("Error fetching lead magnet:", error);
      }

      // Fetch scheduler limits
      try {
        const { data: limitsData } = await supabase
          .from("app_config")
          .select("value")
          .eq("key", "scheduler_limits")
          .maybeSingle();
        if (limitsData?.value && typeof limitsData.value === "object") {
          const v = limitsData.value as Record<string, number>;
          setSchedulerLimits((prev) => ({
            ...prev,
            ...v,
          }));
        }
      } catch (error) {
        console.error("Error fetching scheduler limits:", error);
      }

      // Fetch free tool limits
      try {
        const { data: ftData } = await supabase
          .from("app_config")
          .select("value")
          .eq("key", "free_tool_limits")
          .maybeSingle();
        if (ftData?.value && typeof ftData.value === "object") {
          const v = ftData.value as Record<string, unknown>;
          setFreeToolLimits((prev) => ({
            ...prev,
            enabled: v.enabled !== false,
            guest_daily_limit: typeof v.guest_daily_limit === "number" ? v.guest_daily_limit : prev.guest_daily_limit,
            free_user_daily_limit: typeof v.free_user_daily_limit === "number" ? v.free_user_daily_limit : prev.free_user_daily_limit,
            show_signup_prompt: v.show_signup_prompt !== false,
          }));
        }
      } catch (error) {
        console.error("Error fetching free tool limits:", error);
      }

      // Fetch promotions
      try {
        const { data: promoData } = await supabase
          .from("app_config")
          .select("value")
          .eq("key", "promotions")
          .maybeSingle();
        if (promoData?.value && typeof promoData.value === "object") {
          const v = promoData.value as Record<string, unknown>;
          setPromotions((prev) => ({
            ...prev,
            enabled: v.enabled === true,
            type: typeof v.type === "string" ? v.type : prev.type,
            discount_percent: typeof v.discount_percent === "number" ? v.discount_percent : prev.discount_percent,
            coupon_code: typeof v.coupon_code === "string" ? v.coupon_code : prev.coupon_code,
            title: typeof v.title === "string" ? v.title : prev.title,
            description: typeof v.description === "string" ? v.description : prev.description,
            show_countdown: v.show_countdown === true,
            countdown_end: typeof v.countdown_end === "string" ? v.countdown_end : prev.countdown_end,
            show_on_auth: v.show_on_auth === true,
            show_on_pricing: v.show_on_pricing === true,
            show_on_announcement: v.show_on_announcement === true,
            show_on_hero: v.show_on_hero === true,
          }));
        }
      } catch (error) {
        console.error("Error fetching promotions:", error);
      }

      setLoading(false);
    };

    fetchSettings();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      // Save app_config settings
      const updates = Object.entries(settings).map(([key, value]) => ({
        key,
        value: typeof value === "string" ? value : JSON.stringify(value),
      }));
      for (const update of updates) {
        const { error } = await supabase
          .from("app_config")
          .upsert({ key: update.key, value: update.value }, { onConflict: "key" });
        if (error) throw error;
      }

      // Save branding to site_settings
      const { error: brandingError } = await supabase
        .from("site_settings")
        .upsert([{ key: "branding", value: JSON.parse(JSON.stringify(branding)) }], { onConflict: "key" });
      if (brandingError) throw brandingError;

      // Save site_url in seo_global
      const { data: existingSeoGlobal } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", "seo_global")
        .maybeSingle();
      const seoGlobalValue = (existingSeoGlobal?.value as Record<string, unknown>) || {};
      seoGlobalValue.site_url = siteUrl;
      const { error: seoError } = await supabase
        .from("site_settings")
        .upsert([{ key: "seo_global", value: JSON.parse(JSON.stringify(seoGlobalValue)) }], { onConflict: "key" });
      if (seoError) throw seoError;

      // Save lead magnet
      const { data: existingLM } = await supabase.from("lead_magnets").select("id").limit(1).maybeSingle();
      if (existingLM) {
        const { error: lmError } = await supabase.from("lead_magnets").update(leadMagnet).eq("id", existingLM.id);
        if (lmError) throw lmError;
      } else {
        const { error: lmError } = await supabase.from("lead_magnets").insert([leadMagnet]);
        if (lmError) throw lmError;
      }

      // Save scheduler limits
      const { error: limitsError } = await supabase
        .from("app_config")
        .upsert(
          { key: "scheduler_limits", value: JSON.parse(JSON.stringify(schedulerLimits)) },
          { onConflict: "key" }
        );
      if (limitsError) throw limitsError;

      // Save free tool limits
      const { error: ftError } = await supabase
        .from("app_config")
        .upsert(
          { key: "free_tool_limits", value: JSON.parse(JSON.stringify(freeToolLimits)) },
          { onConflict: "key" }
        );
      if (ftError) throw ftError;

      // Save show_announcement_bar
      const { error: annBarError } = await supabase
        .from("app_config")
        .upsert(
          { key: "show_announcement_bar", value: showAnnouncementBar },
          { onConflict: "key" }
        );
      if (annBarError) throw annBarError;

      // Save promotions
      const { error: promoError } = await supabase
        .from("app_config")
        .upsert(
          { key: "promotions", value: JSON.parse(JSON.stringify(promotions)) },
          { onConflict: "key" }
        );
      if (promoError) throw promoError;

      toast({
        title: "Settings Saved",
        description: "Your settings have been updated successfully.",
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to save settings";
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout title="App Settings" description="Loading...">
        <CompactLoader message="Loading settings..." />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      title="App Settings"
      description="Configure application settings"
      actions={
        <Button
          onClick={handleSave}
          disabled={saving}
          className="bg-gradient-to-r from-primary to-accent"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
          ) : (
            <Save className="h-4 w-4 mr-2" />
          )}
          Save Settings
        </Button>
      }
    >
      <div className="max-w-3xl space-y-6">
        {/* General Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" />
              General Settings
            </CardTitle>
            <CardDescription>Basic application configuration</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="siteName">Site Name</Label>
              <Input
                id="siteName"
                value={settings.siteName}
                onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
              />
            </div>

          </CardContent>
        </Card>

        {/* Credit Plan Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-primary" />
              Credit Allocations
            </CardTitle>
            <CardDescription>Monthly credit limits per plan (managed in Plans)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border bg-muted/30 p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Free</span>
                <span className="font-medium">25 credits/month</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Pro</span>
                <span className="font-medium">500 credits/month</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Business</span>
                <span className="font-medium">Unlimited</span>
              </div>
            </div>
            <Link to="/admin/plans" className="inline-flex items-center gap-1 text-sm text-primary hover:underline mt-3">
              Manage Plans <ExternalLink className="h-3 w-3" />
            </Link>
          </CardContent>
        </Card>

        {/* Access Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              Access Control
            </CardTitle>
            <CardDescription>Control user access and registration</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Allow New Signups</Label>
                <p className="text-sm text-muted-foreground">
                  Allow new users to create accounts
                </p>
              </div>
              <Switch
                checked={settings.allowSignups}
                onCheckedChange={(checked) =>
                  setSettings({ ...settings, allowSignups: checked })
                }
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Maintenance Mode</Label>
                <p className="text-sm text-muted-foreground">
                  Temporarily disable the application
                </p>
              </div>
              <Switch
                checked={settings.maintenanceMode}
                onCheckedChange={(checked) =>
                  setSettings({ ...settings, maintenanceMode: checked })
                }
              />
            </div>
          </CardContent>
        </Card>

        {/* Announcements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              Announcements
            </CardTitle>
            <CardDescription>Display a site-wide announcement banner</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Show Announcement Bar</Label>
                <p className="text-sm text-muted-foreground">
                  Master toggle for the announcement bar
                </p>
              </div>
              <Switch
                checked={showAnnouncementBar}
                onCheckedChange={setShowAnnouncementBar}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="announcement">Announcement Message</Label>
              <Textarea
                id="announcement"
                placeholder="Enter announcement text (leave empty to disable)"
                value={settings.announcement}
                onChange={(e) => setSettings({ ...settings, announcement: e.target.value })}
                rows={3}
              />
              <p className="text-xs text-muted-foreground">
                Leave empty to hide the announcement banner
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Promotions & Offers */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Tag className="h-5 w-5 text-primary" />
              Promotions & Offers
            </CardTitle>
            <CardDescription>Configure discount badges, countdown timers, and coupon codes displayed site-wide</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl border bg-muted/30">
              <div className="space-y-0.5">
                <Label className="font-medium">Enable Promotion</Label>
                <p className="text-sm text-muted-foreground">
                  {promotions.enabled ? "Promotion is live across the site" : "No active promotion"}
                </p>
              </div>
              <Switch checked={promotions.enabled} onCheckedChange={(checked) => setPromotions({ ...promotions, enabled: checked })} />
            </div>

            <div className={`space-y-4 transition-opacity ${!promotions.enabled ? "opacity-50 pointer-events-none" : ""}`}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Promotion Type</Label>
                  <Select value={promotions.type} onValueChange={(v) => setPromotions({ ...promotions, type: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="percentage_discount">Percentage Discount</SelectItem>
                      <SelectItem value="lifetime_offer">Lifetime Offer</SelectItem>
                      <SelectItem value="custom">Custom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Discount Percentage</Label>
                  <Input
                    type="number"
                    min={1}
                    max={99}
                    value={promotions.discount_percent}
                    onChange={(e) => setPromotions({ ...promotions, discount_percent: parseInt(e.target.value) || 50 })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Coupon Code</Label>
                <Input
                  placeholder="e.g. LAUNCH50"
                  value={promotions.coupon_code}
                  onChange={(e) => setPromotions({ ...promotions, coupon_code: e.target.value.toUpperCase() })}
                />
                <p className="text-xs text-muted-foreground">Shown to users — they enter this code at Stripe checkout</p>
              </div>

              <div className="space-y-2">
                <Label>Promotion Title</Label>
                <Input
                  placeholder="e.g. Limited Time: 50% Off All Plans!"
                  value={promotions.title}
                  onChange={(e) => setPromotions({ ...promotions, title: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label>Promotion Description</Label>
                <Textarea
                  placeholder="Short promo copy shown in the hero banner"
                  value={promotions.description}
                  onChange={(e) => setPromotions({ ...promotions, description: e.target.value })}
                  rows={2}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Show Countdown Timer</Label>
                  <p className="text-sm text-muted-foreground">Display a countdown to create urgency</p>
                </div>
                <Switch checked={promotions.show_countdown} onCheckedChange={(checked) => setPromotions({ ...promotions, show_countdown: checked })} />
              </div>

              {promotions.show_countdown && (
                <div className="space-y-2">
                  <Label>Countdown End Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn("w-full justify-start text-left font-normal", !promotions.countdown_end && "text-muted-foreground")}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {promotions.countdown_end ? format(new Date(promotions.countdown_end), "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={promotions.countdown_end ? new Date(promotions.countdown_end) : undefined}
                        onSelect={(date) => setPromotions({ ...promotions, countdown_end: date ? date.toISOString() : "" })}
                        initialFocus
                        className={cn("p-3 pointer-events-auto")}
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              )}

              <div className="border-t pt-4 space-y-3">
                <p className="text-sm font-medium text-muted-foreground">Show Discount Badge On:</p>
                <div className="flex items-center justify-between">
                  <Label>Auth Modal (Login/Signup)</Label>
                  <Switch checked={promotions.show_on_auth} onCheckedChange={(checked) => setPromotions({ ...promotions, show_on_auth: checked })} />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Pricing Cards</Label>
                  <Switch checked={promotions.show_on_pricing} onCheckedChange={(checked) => setPromotions({ ...promotions, show_on_pricing: checked })} />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Announcement Bar</Label>
                  <Switch checked={promotions.show_on_announcement} onCheckedChange={(checked) => setPromotions({ ...promotions, show_on_announcement: checked })} />
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Hero Section (pricing + countdown)</Label>
                    <p className="text-xs text-muted-foreground">Inject discount, pricing & countdown into the homepage hero</p>
                  </div>
                  <Switch checked={promotions.show_on_hero} onCheckedChange={(checked) => setPromotions({ ...promotions, show_on_hero: checked })} />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5 text-primary" />
              Branding
            </CardTitle>
            <CardDescription>Site name, tagline, and URL displayed across the site</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="brandName">Site Name</Label>
              <Input
                id="brandName"
                value={branding.site_name}
                onChange={(e) => setBranding({ ...branding, site_name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="brandTagline">Tagline</Label>
              <Input
                id="brandTagline"
                value={branding.tagline}
                onChange={(e) => setBranding({ ...branding, tagline: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="brandLogo">Logo URL</Label>
              <Input
                id="brandLogo"
                placeholder="https://yoursite.com/logo.png"
                value={branding.logo_url}
                onChange={(e) => setBranding({ ...branding, logo_url: e.target.value })}
              />
              <p className="text-xs text-muted-foreground">Used in header, footer, and loader. Leave empty for default icon.</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="brandFavicon">Favicon URL</Label>
              <Input
                id="brandFavicon"
                placeholder="https://yoursite.com/favicon.ico"
                value={branding.favicon_url}
                onChange={(e) => setBranding({ ...branding, favicon_url: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="brandUrl">Site URL</Label>
              <Input
                id="brandUrl"
                placeholder="https://yoursite.com"
                value={siteUrl}
                onChange={(e) => setSiteUrl(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Email Popup / Lead Magnet */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-primary" />
              Email Marketing Popup
            </CardTitle>
            <CardDescription>Configure the lead magnet popup for email collection</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Enable Popup</Label>
                <p className="text-sm text-muted-foreground">Show email collection popup to visitors</p>
              </div>
              <Switch
                checked={leadMagnet.is_active}
                onCheckedChange={(checked) => setLeadMagnet({ ...leadMagnet, is_active: checked })}
              />
            </div>
            <div className="space-y-2">
              <Label>Popup Title</Label>
              <Input value={leadMagnet.title} onChange={(e) => setLeadMagnet({ ...leadMagnet, title: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea value={leadMagnet.description} onChange={(e) => setLeadMagnet({ ...leadMagnet, description: e.target.value })} rows={2} />
            </div>
            <div className="space-y-2">
              <Label>CTA Button Text</Label>
              <Input value={leadMagnet.cta_text} onChange={(e) => setLeadMagnet({ ...leadMagnet, cta_text: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>PDF Download URL</Label>
              <Input placeholder="https://..." value={leadMagnet.pdf_url} onChange={(e) => setLeadMagnet({ ...leadMagnet, pdf_url: e.target.value })} />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Trigger</Label>
                <Select value={leadMagnet.trigger_type} onValueChange={(v) => setLeadMagnet({ ...leadMagnet, trigger_type: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="load">On Page Load</SelectItem>
                    <SelectItem value="scroll">On Scroll (50%)</SelectItem>
                    <SelectItem value="exit">On Exit Intent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Frequency</Label>
                <Select value={leadMagnet.frequency} onValueChange={(v) => setLeadMagnet({ ...leadMagnet, frequency: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="once_per_session">Once / Session</SelectItem>
                    <SelectItem value="once_per_day">Once / Day</SelectItem>
                    <SelectItem value="once_per_week">Once / Week</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Show On</Label>
                <Select value={leadMagnet.show_on} onValueChange={(v) => setLeadMagnet({ ...leadMagnet, show_on: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Pages</SelectItem>
                    <SelectItem value="homepage">Homepage Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Free Tool Limits */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gauge className="h-5 w-5 text-primary" />
              Free Tool Limits
            </CardTitle>
            <CardDescription>Control daily usage limits for free tools (Title, Description, Hashtag generators, etc.)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl border bg-muted/30">
              <div className="space-y-0.5">
                <Label className="font-medium">Enable Limits</Label>
                <p className="text-sm text-muted-foreground">
                  {freeToolLimits.enabled ? "Usage limits are active for guests and free users" : "All users have unlimited access to free tools"}
                </p>
              </div>
              <Switch checked={freeToolLimits.enabled} onCheckedChange={(checked) => setFreeToolLimits({ ...freeToolLimits, enabled: checked })} />
            </div>
            <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 transition-opacity ${!freeToolLimits.enabled ? "opacity-50 pointer-events-none" : ""}`}>
              <div className="space-y-2">
                <Label>Guest Daily Limit</Label>
                <Input type="number" min={1} max={100} value={freeToolLimits.guest_daily_limit} onChange={(e) => setFreeToolLimits({ ...freeToolLimits, guest_daily_limit: parseInt(e.target.value) || 3 })} />
                <p className="text-xs text-muted-foreground">Uses per day for non-logged-in visitors</p>
              </div>
              <div className="space-y-2">
                <Label>Free User Daily Limit</Label>
                <Input type="number" min={1} max={100} value={freeToolLimits.free_user_daily_limit} onChange={(e) => setFreeToolLimits({ ...freeToolLimits, free_user_daily_limit: parseInt(e.target.value) || 10 })} />
                <p className="text-xs text-muted-foreground">Uses per day for logged-in free users</p>
              </div>
            </div>
            <div className={`flex items-center justify-between transition-opacity ${!freeToolLimits.enabled ? "opacity-50 pointer-events-none" : ""}`}>
              <div className="space-y-0.5">
                <Label>Show Signup Prompt</Label>
                <p className="text-sm text-muted-foreground">When guests hit their limit, show a signup prompt</p>
              </div>
              <Switch checked={freeToolLimits.show_signup_prompt} onCheckedChange={(checked) => setFreeToolLimits({ ...freeToolLimits, show_signup_prompt: checked })} />
            </div>
          </CardContent>
        </Card>

        {/* Smart Posting Protection */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Smart Posting Protection
            </CardTitle>
            <CardDescription>
              Control Pinterest scheduling safety limits to avoid account flags
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl border bg-muted/30">
              <div className="space-y-0.5">
                <Label htmlFor="rate-limits-toggle" className="font-medium">Enable Rate Limiting</Label>
                <p className="text-sm text-muted-foreground">
                  {schedulerLimits.rate_limits_enabled
                    ? "Posting limits are active — pins exceeding limits will be blocked or rescheduled"
                    : "Rate limiting is OFF — you can post unlimited pins without restrictions"}
                </p>
              </div>
              <Switch
                id="rate-limits-toggle"
                checked={schedulerLimits.rate_limits_enabled}
                onCheckedChange={(checked) =>
                  setSchedulerLimits({ ...schedulerLimits, rate_limits_enabled: checked })
                }
              />
            </div>
            <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 transition-opacity ${!schedulerLimits.rate_limits_enabled ? "opacity-50 pointer-events-none" : ""}`}>
              <div className="space-y-2">
                <Label htmlFor="maxPinsDay">Max Pins Per Day</Label>
                <Input
                  id="maxPinsDay"
                  type="number"
                  min={1}
                  max={50}
                  value={schedulerLimits.max_pins_per_day}
                  onChange={(e) =>
                    setSchedulerLimits({ ...schedulerLimits, max_pins_per_day: parseInt(e.target.value) || 10 })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="maxPinsHour">Max Pins Per Hour</Label>
                <Input
                  id="maxPinsHour"
                  type="number"
                  min={1}
                  max={10}
                  value={schedulerLimits.max_pins_per_hour}
                  onChange={(e) =>
                    setSchedulerLimits({ ...schedulerLimits, max_pins_per_hour: parseInt(e.target.value) || 2 })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="minGap">Min Gap (minutes)</Label>
                <Input
                  id="minGap"
                  type="number"
                  min={5}
                  max={120}
                  value={schedulerLimits.min_gap_minutes}
                  onChange={(e) =>
                    setSchedulerLimits({ ...schedulerLimits, min_gap_minutes: parseInt(e.target.value) || 30 })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="maxPinsBoard">Max Pins Per Board/Day</Label>
                <Input
                  id="maxPinsBoard"
                  type="number"
                  min={1}
                  max={20}
                  value={schedulerLimits.max_pins_per_board_per_day}
                  onChange={(e) =>
                    setSchedulerLimits({ ...schedulerLimits, max_pins_per_board_per_day: parseInt(e.target.value) || 3 })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="maxPinsUrl">Max Pins Per URL/Day</Label>
                <Input
                  id="maxPinsUrl"
                  type="number"
                  min={1}
                  max={10}
                  value={schedulerLimits.max_pins_per_url_per_day}
                  onChange={(e) =>
                    setSchedulerLimits({ ...schedulerLimits, max_pins_per_url_per_day: parseInt(e.target.value) || 2 })
                  }
                />
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              These limits protect your Pinterest account from being flagged for spam. Pins exceeding limits are auto-rescheduled.
            </p>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminSettings;
