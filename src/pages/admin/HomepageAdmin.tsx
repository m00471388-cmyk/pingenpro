import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Save, Plus, Trash2, Home, MessageSquare, Quote, Megaphone, GripVertical, Sparkles, AlertTriangle, Award, Users, BarChart3, CalendarDays, LayoutGrid, Footprints, Wrench } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  defaultHeroContent,
  defaultFAQContent,
  defaultCTAContent,
  defaultTestimonialsContent,
  defaultFeaturesContent,
  defaultWhyContent,
  defaultSocialProofContent,
  defaultUseCasesContent,
  defaultValueProofContent,
  defaultThirtyDayContent,
  defaultTemplateGalleryContent,
  defaultHowItWorksContent,
  defaultFreeToolsContent,
  type HeroContent,
  type FAQItem,
  type CTAContent,
  type TestimonialItem,
  type FeaturesContent,
  type WhyContent,
  type SocialProofContent,
  type UseCasesContent,
  type ValueProofContent,
  type ThirtyDayContent,
  type TemplateGalleryContent,
  type HowItWorksContent,
  type FreeToolsContent,
} from "@/hooks/useHomepageContent";

const ALL_KEYS = [
  "homepage_hero", "homepage_faq", "homepage_cta", "homepage_testimonials",
  "homepage_features", "homepage_why", "homepage_social_proof", "homepage_use_cases",
  "homepage_value_proof", "homepage_thirty_day", "homepage_template_gallery",
  "homepage_how_it_works", "homepage_free_tools",
];

const HomepageAdmin = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [heroContent, setHeroContent] = useState<HeroContent>(defaultHeroContent);
  const [faqContent, setFaqContent] = useState<FAQItem[]>(defaultFAQContent);
  const [ctaContent, setCtaContent] = useState<CTAContent>(defaultCTAContent);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(defaultTestimonialsContent);
  const [featuresContent, setFeaturesContent] = useState<FeaturesContent>(defaultFeaturesContent);
  const [whyContent, setWhyContent] = useState<WhyContent>(defaultWhyContent);
  const [socialProofContent, setSocialProofContent] = useState<SocialProofContent>(defaultSocialProofContent);
  const [useCasesContent, setUseCasesContent] = useState<UseCasesContent>(defaultUseCasesContent);
  const [valueProofContent, setValueProofContent] = useState<ValueProofContent>(defaultValueProofContent);
  const [thirtyDayContent, setThirtyDayContent] = useState<ThirtyDayContent>(defaultThirtyDayContent);
  const [templateGalleryContent, setTemplateGalleryContent] = useState<TemplateGalleryContent>(defaultTemplateGalleryContent);
  const [howItWorksContent, setHowItWorksContent] = useState<HowItWorksContent>(defaultHowItWorksContent);
  const [freeToolsContent, setFreeToolsContent] = useState<FreeToolsContent>(defaultFreeToolsContent);

  const [openSections, setOpenSections] = useState<Record<string, boolean>>({ hero: true });

  const toggle = (key: string, open: boolean) => setOpenSections(prev => ({ ...prev, [key]: open }));

  const { data: settings, isLoading } = useQuery({
    queryKey: ["homepage-settings"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("*")
        .in("key", ALL_KEYS);
      if (error) throw error;
      const map: Record<string, unknown> = {};
      data?.forEach((item) => { map[item.key] = item.value; });
      return map;
    },
  });

  useEffect(() => {
    if (settings) {
      if (settings.homepage_hero) setHeroContent(settings.homepage_hero as HeroContent);
      if (settings.homepage_faq) setFaqContent(settings.homepage_faq as FAQItem[]);
      if (settings.homepage_cta) setCtaContent(settings.homepage_cta as CTAContent);
      if (settings.homepage_testimonials) setTestimonials(settings.homepage_testimonials as TestimonialItem[]);
      if (settings.homepage_features) setFeaturesContent(settings.homepage_features as FeaturesContent);
      if (settings.homepage_why) setWhyContent(settings.homepage_why as WhyContent);
      if (settings.homepage_social_proof) setSocialProofContent(settings.homepage_social_proof as SocialProofContent);
      if (settings.homepage_use_cases) setUseCasesContent(settings.homepage_use_cases as UseCasesContent);
      if (settings.homepage_value_proof) setValueProofContent(settings.homepage_value_proof as ValueProofContent);
      if (settings.homepage_thirty_day) setThirtyDayContent(settings.homepage_thirty_day as ThirtyDayContent);
      if (settings.homepage_template_gallery) setTemplateGalleryContent(settings.homepage_template_gallery as TemplateGalleryContent);
      if (settings.homepage_how_it_works) setHowItWorksContent(settings.homepage_how_it_works as HowItWorksContent);
      if (settings.homepage_free_tools) setFreeToolsContent(settings.homepage_free_tools as FreeToolsContent);
    }
  }, [settings]);

  const saveMutation = useMutation({
    mutationFn: async () => {
      const updates = [
        { key: "homepage_hero", value: JSON.parse(JSON.stringify(heroContent)) },
        { key: "homepage_faq", value: JSON.parse(JSON.stringify(faqContent)) },
        { key: "homepage_cta", value: JSON.parse(JSON.stringify(ctaContent)) },
        { key: "homepage_testimonials", value: JSON.parse(JSON.stringify(testimonials)) },
        { key: "homepage_features", value: JSON.parse(JSON.stringify(featuresContent)) },
        { key: "homepage_why", value: JSON.parse(JSON.stringify(whyContent)) },
        { key: "homepage_social_proof", value: JSON.parse(JSON.stringify(socialProofContent)) },
        { key: "homepage_use_cases", value: JSON.parse(JSON.stringify(useCasesContent)) },
        { key: "homepage_value_proof", value: JSON.parse(JSON.stringify(valueProofContent)) },
        { key: "homepage_thirty_day", value: JSON.parse(JSON.stringify(thirtyDayContent)) },
        { key: "homepage_template_gallery", value: JSON.parse(JSON.stringify(templateGalleryContent)) },
        { key: "homepage_how_it_works", value: JSON.parse(JSON.stringify(howItWorksContent)) },
        { key: "homepage_free_tools", value: JSON.parse(JSON.stringify(freeToolsContent)) },
      ];
      for (const update of updates) {
        const { error } = await supabase.from("site_settings").upsert(update, { onConflict: "key" });
        if (error) throw error;
      }
    },
    onSuccess: () => {
      ALL_KEYS.forEach(k => {
        const hookKey = k.replace("homepage_", "");
        queryClient.invalidateQueries({ queryKey: [`homepage-${hookKey}`] });
      });
      queryClient.invalidateQueries({ queryKey: ["homepage-settings"] });
      toast({ title: "Homepage content saved successfully" });
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  // Helper functions
  const addFAQItem = () => setFaqContent([...faqContent, { question: "", answer: "" }]);
  const removeFAQItem = (i: number) => setFaqContent(faqContent.filter((_, idx) => idx !== i));
  const updateFAQItem = (i: number, field: keyof FAQItem, value: string) => {
    const u = [...faqContent]; u[i] = { ...u[i], [field]: value }; setFaqContent(u);
  };

  const addTestimonial = () => setTestimonials([...testimonials, { name: "", role: "", content: "", rating: 5, metric: "", metric_label: "", avatar: "", gradient: "from-blue-400 to-cyan-500" }]);
  const removeTestimonial = (i: number) => setTestimonials(testimonials.filter((_, idx) => idx !== i));
  const updateTestimonial = (i: number, field: keyof TestimonialItem, value: string | number) => {
    const u = [...testimonials]; u[i] = { ...u[i], [field]: value }; setTestimonials(u);
  };

  const addFeature = () => setFeaturesContent({ ...featuresContent, features: [...featuresContent.features, { title: "", description: "" }] });
  const removeFeature = (i: number) => setFeaturesContent({ ...featuresContent, features: featuresContent.features.filter((_, idx) => idx !== i) });

  const addWhyPill = () => setWhyContent({ ...whyContent, pills: [...whyContent.pills, { icon: "Zap", text: "" }] });
  const removeWhyPill = (i: number) => setWhyContent({ ...whyContent, pills: whyContent.pills.filter((_, idx) => idx !== i) });

  const addUseCase = () => setUseCasesContent({ ...useCasesContent, use_cases: [...useCasesContent.use_cases, { icon: "Users", title: "", desc: "" }] });
  const removeUseCase = (i: number) => setUseCasesContent({ ...useCasesContent, use_cases: useCasesContent.use_cases.filter((_, idx) => idx !== i) });

  if (isLoading) {
    return (
      <AdminLayout title="Homepage Content" description="Loading...">
        <div className="flex justify-center items-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      title="Homepage Content"
      description="Manage all homepage sections"
      actions={
        <Button onClick={() => saveMutation.mutate()} disabled={saveMutation.isPending}>
          {saveMutation.isPending ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
          Save All Changes
        </Button>
      }
    >
      <div className="max-w-4xl space-y-6">

        {/* ═══ Hero ═══ */}
        <Collapsible open={openSections.hero} onOpenChange={(o) => toggle("hero", o)}>
          <Card>
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                <CardTitle className="flex items-center gap-2"><Home className="h-5 w-5 text-primary" />Hero Section</CardTitle>
                <CardDescription>Main headline, description, and call-to-action</CardDescription>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="space-y-4">
                <div className="space-y-2"><Label>Eyebrow Text</Label><Input value={heroContent.eyebrow} onChange={(e) => setHeroContent({ ...heroContent, eyebrow: e.target.value })} /></div>
                <div className="space-y-2"><Label>Headline</Label><Textarea value={heroContent.headline} onChange={(e) => setHeroContent({ ...heroContent, headline: e.target.value })} rows={2} /></div>
                <div className="space-y-2"><Label>Subheadline</Label><Textarea value={heroContent.subheadline} onChange={(e) => setHeroContent({ ...heroContent, subheadline: e.target.value })} rows={3} /></div>
                <div className="space-y-2"><Label>CTA Button Text</Label><Input value={heroContent.cta_text} onChange={(e) => setHeroContent({ ...heroContent, cta_text: e.target.value })} /></div>
                <div className="space-y-2"><Label>Trust Signals (comma-separated)</Label><Input value={heroContent.trust_signals.join(", ")} onChange={(e) => setHeroContent({ ...heroContent, trust_signals: e.target.value.split(",").map(s => s.trim()).filter(Boolean) })} /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Stats Text</Label><Input value={heroContent.stats_text} onChange={(e) => setHeroContent({ ...heroContent, stats_text: e.target.value })} /></div>
                  <div className="space-y-2"><Label>Social Proof Text</Label><Input value={heroContent.social_proof_text} onChange={(e) => setHeroContent({ ...heroContent, social_proof_text: e.target.value })} /></div>
                </div>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>

        {/* ═══ Value Proof Bar ═══ */}
        <Collapsible open={openSections.valueProof} onOpenChange={(o) => toggle("valueProof", o)}>
          <Card>
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                <CardTitle className="flex items-center gap-2"><BarChart3 className="h-5 w-5 text-primary" />Value Proof Bar</CardTitle>
                <CardDescription>Authority stat pills ({valueProofContent.items.length} items)</CardDescription>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="space-y-4">
                {valueProofContent.items.map((item, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 border rounded-lg group">
                    <Input value={item.icon} onChange={(e) => { const u = [...valueProofContent.items]; u[index] = { ...u[index], icon: e.target.value }; setValueProofContent({ ...valueProofContent, items: u }); }} className="w-32" placeholder="Icon name" />
                    <Input value={item.value} onChange={(e) => { const u = [...valueProofContent.items]; u[index] = { ...u[index], value: e.target.value }; setValueProofContent({ ...valueProofContent, items: u }); }} className="w-24" placeholder="Value" />
                    <Input value={item.label} onChange={(e) => { const u = [...valueProofContent.items]; u[index] = { ...u[index], label: e.target.value }; setValueProofContent({ ...valueProofContent, items: u }); }} placeholder="Label" />
                    <Button variant="ghost" size="sm" className="text-destructive opacity-0 group-hover:opacity-100" onClick={() => setValueProofContent({ ...valueProofContent, items: valueProofContent.items.filter((_, i) => i !== index) })}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                <Button variant="outline" onClick={() => setValueProofContent({ ...valueProofContent, items: [...valueProofContent.items, { icon: "Star", value: "", label: "" }] })} className="w-full">
                  <Plus className="h-4 w-4 mr-2" /> Add Stat
                </Button>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>

        {/* ═══ 30-Day Plan Highlight ═══ */}
        <Collapsible open={openSections.thirtyDay} onOpenChange={(o) => toggle("thirtyDay", o)}>
          <Card>
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                <CardTitle className="flex items-center gap-2"><CalendarDays className="h-5 w-5 text-primary" />30-Day Plan Highlight</CardTitle>
                <CardDescription>Content planner spotlight section</CardDescription>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="space-y-4">
                <div className="space-y-2"><Label>Badge Text</Label><Input value={thirtyDayContent.badge} onChange={(e) => setThirtyDayContent({ ...thirtyDayContent, badge: e.target.value })} /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Headline</Label><Input value={thirtyDayContent.headline} onChange={(e) => setThirtyDayContent({ ...thirtyDayContent, headline: e.target.value })} /></div>
                  <div className="space-y-2"><Label>Headline Gradient</Label><Input value={thirtyDayContent.headline_gradient} onChange={(e) => setThirtyDayContent({ ...thirtyDayContent, headline_gradient: e.target.value })} /></div>
                </div>
                <div className="space-y-2"><Label>Description</Label><Textarea value={thirtyDayContent.description} onChange={(e) => setThirtyDayContent({ ...thirtyDayContent, description: e.target.value })} rows={3} /></div>
                <div className="space-y-2"><Label>CTA Button Text</Label><Input value={thirtyDayContent.cta_text} onChange={(e) => setThirtyDayContent({ ...thirtyDayContent, cta_text: e.target.value })} /></div>
                <div className="space-y-2"><Label>Trust Signals (comma-separated)</Label><Input value={thirtyDayContent.trust_signals.join(", ")} onChange={(e) => setThirtyDayContent({ ...thirtyDayContent, trust_signals: e.target.value.split(",").map(s => s.trim()).filter(Boolean) })} /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Floating Badge Text</Label><Input value={thirtyDayContent.floating_badge_text} onChange={(e) => setThirtyDayContent({ ...thirtyDayContent, floating_badge_text: e.target.value })} /></div>
                  <div className="space-y-2"><Label>Bottom Pill Text</Label><Input value={thirtyDayContent.bottom_pill_text} onChange={(e) => setThirtyDayContent({ ...thirtyDayContent, bottom_pill_text: e.target.value })} /></div>
                </div>
                <Label className="text-sm font-semibold">Benefits</Label>
                {thirtyDayContent.benefits.map((b, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 border rounded-lg group">
                    <Input value={b.icon} onChange={(e) => { const u = [...thirtyDayContent.benefits]; u[index] = { ...u[index], icon: e.target.value }; setThirtyDayContent({ ...thirtyDayContent, benefits: u }); }} className="w-28" placeholder="Icon" />
                    <Input value={b.text} onChange={(e) => { const u = [...thirtyDayContent.benefits]; u[index] = { ...u[index], text: e.target.value }; setThirtyDayContent({ ...thirtyDayContent, benefits: u }); }} placeholder="Benefit text" />
                    <Button variant="ghost" size="sm" className="text-destructive opacity-0 group-hover:opacity-100" onClick={() => setThirtyDayContent({ ...thirtyDayContent, benefits: thirtyDayContent.benefits.filter((_, i) => i !== index) })}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                <Button variant="outline" onClick={() => setThirtyDayContent({ ...thirtyDayContent, benefits: [...thirtyDayContent.benefits, { icon: "Star", text: "" }] })} className="w-full">
                  <Plus className="h-4 w-4 mr-2" /> Add Benefit
                </Button>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>

        {/* ═══ Features ═══ */}
        <Collapsible open={openSections.features} onOpenChange={(o) => toggle("features", o)}>
          <Card>
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                <CardTitle className="flex items-center gap-2"><Sparkles className="h-5 w-5 text-primary" />Features Section</CardTitle>
                <CardDescription>Feature list with headline ({featuresContent.features.length} items)</CardDescription>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="space-y-4">
                <div className="space-y-2"><Label>Badge Text</Label><Input value={featuresContent.badge} onChange={(e) => setFeaturesContent({ ...featuresContent, badge: e.target.value })} /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Headline</Label><Input value={featuresContent.headline} onChange={(e) => setFeaturesContent({ ...featuresContent, headline: e.target.value })} /></div>
                  <div className="space-y-2"><Label>Headline Gradient</Label><Input value={featuresContent.headline_gradient} onChange={(e) => setFeaturesContent({ ...featuresContent, headline_gradient: e.target.value })} /></div>
                </div>
                <div className="space-y-2"><Label>Description</Label><Textarea value={featuresContent.description} onChange={(e) => setFeaturesContent({ ...featuresContent, description: e.target.value })} rows={3} /></div>
                {featuresContent.features.map((feature, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-3 relative group">
                    <div className="text-sm text-muted-foreground mb-2">Feature {index + 1}</div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2"><Label>Title</Label><Input value={feature.title} onChange={(e) => { const u = [...featuresContent.features]; u[index] = { ...u[index], title: e.target.value }; setFeaturesContent({ ...featuresContent, features: u }); }} /></div>
                      <div className="space-y-2"><Label>Description</Label><Input value={feature.description} onChange={(e) => { const u = [...featuresContent.features]; u[index] = { ...u[index], description: e.target.value }; setFeaturesContent({ ...featuresContent, features: u }); }} /></div>
                    </div>
                    <Button variant="ghost" size="sm" className="absolute top-2 right-2 text-destructive opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => removeFeature(index)}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                ))}
                <Button variant="outline" onClick={addFeature} className="w-full"><Plus className="h-4 w-4 mr-2" /> Add Feature</Button>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>

        {/* ═══ Template Gallery ═══ */}
        <Collapsible open={openSections.templateGallery} onOpenChange={(o) => toggle("templateGallery", o)}>
          <Card>
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                <CardTitle className="flex items-center gap-2"><LayoutGrid className="h-5 w-5 text-primary" />Template Gallery</CardTitle>
                <CardDescription>Template category cards ({templateGalleryContent.categories.length} items)</CardDescription>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="space-y-4">
                <div className="space-y-2"><Label>Badge Text</Label><Input value={templateGalleryContent.badge} onChange={(e) => setTemplateGalleryContent({ ...templateGalleryContent, badge: e.target.value })} /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Headline</Label><Input value={templateGalleryContent.headline} onChange={(e) => setTemplateGalleryContent({ ...templateGalleryContent, headline: e.target.value })} /></div>
                  <div className="space-y-2"><Label>Headline Gradient</Label><Input value={templateGalleryContent.headline_gradient} onChange={(e) => setTemplateGalleryContent({ ...templateGalleryContent, headline_gradient: e.target.value })} /></div>
                </div>
                <div className="space-y-2"><Label>Description</Label><Textarea value={templateGalleryContent.description} onChange={(e) => setTemplateGalleryContent({ ...templateGalleryContent, description: e.target.value })} rows={2} /></div>
                <div className="space-y-2"><Label>CTA Button Text</Label><Input value={templateGalleryContent.cta_text} onChange={(e) => setTemplateGalleryContent({ ...templateGalleryContent, cta_text: e.target.value })} /></div>
                {templateGalleryContent.categories.map((cat, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-3 relative group">
                    <div className="text-sm text-muted-foreground mb-2">Category {index + 1}</div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2"><Label>Title</Label><Input value={cat.title} onChange={(e) => { const u = [...templateGalleryContent.categories]; u[index] = { ...u[index], title: e.target.value }; setTemplateGalleryContent({ ...templateGalleryContent, categories: u }); }} /></div>
                      <div className="space-y-2"><Label>Count</Label><Input value={cat.count} onChange={(e) => { const u = [...templateGalleryContent.categories]; u[index] = { ...u[index], count: e.target.value }; setTemplateGalleryContent({ ...templateGalleryContent, categories: u }); }} /></div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2"><Label>Link (href)</Label><Input value={cat.href} onChange={(e) => { const u = [...templateGalleryContent.categories]; u[index] = { ...u[index], href: e.target.value }; setTemplateGalleryContent({ ...templateGalleryContent, categories: u }); }} /></div>
                      <div className="space-y-2"><Label>Gradient</Label><Input value={cat.gradient} onChange={(e) => { const u = [...templateGalleryContent.categories]; u[index] = { ...u[index], gradient: e.target.value }; setTemplateGalleryContent({ ...templateGalleryContent, categories: u }); }} /></div>
                    </div>
                    <Button variant="ghost" size="sm" className="absolute top-2 right-2 text-destructive opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => setTemplateGalleryContent({ ...templateGalleryContent, categories: templateGalleryContent.categories.filter((_, i) => i !== index) })}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                ))}
                <Button variant="outline" onClick={() => setTemplateGalleryContent({ ...templateGalleryContent, categories: [...templateGalleryContent.categories, { title: "", count: "", href: "/", gradient: "from-blue-500/80 to-cyan-600/80" }] })} className="w-full">
                  <Plus className="h-4 w-4 mr-2" /> Add Category
                </Button>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>

        {/* ═══ How It Works ═══ */}
        <Collapsible open={openSections.howItWorks} onOpenChange={(o) => toggle("howItWorks", o)}>
          <Card>
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                <CardTitle className="flex items-center gap-2"><Footprints className="h-5 w-5 text-primary" />How It Works</CardTitle>
                <CardDescription>Step-by-step process ({howItWorksContent.steps.length} steps)</CardDescription>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="space-y-4">
                <div className="space-y-2"><Label>Badge Text</Label><Input value={howItWorksContent.badge} onChange={(e) => setHowItWorksContent({ ...howItWorksContent, badge: e.target.value })} /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Headline</Label><Input value={howItWorksContent.headline} onChange={(e) => setHowItWorksContent({ ...howItWorksContent, headline: e.target.value })} /></div>
                  <div className="space-y-2"><Label>Headline Gradient</Label><Input value={howItWorksContent.headline_gradient} onChange={(e) => setHowItWorksContent({ ...howItWorksContent, headline_gradient: e.target.value })} /></div>
                </div>
                <div className="space-y-2"><Label>Description</Label><Textarea value={howItWorksContent.description} onChange={(e) => setHowItWorksContent({ ...howItWorksContent, description: e.target.value })} rows={2} /></div>
                {howItWorksContent.steps.map((step, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-3 relative group">
                    <div className="text-sm text-muted-foreground mb-2">Step {index + 1}</div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2"><Label>Icon</Label><Input value={step.icon} onChange={(e) => { const u = [...howItWorksContent.steps]; u[index] = { ...u[index], icon: e.target.value }; setHowItWorksContent({ ...howItWorksContent, steps: u }); }} /></div>
                      <div className="space-y-2"><Label>Number</Label><Input value={step.number} onChange={(e) => { const u = [...howItWorksContent.steps]; u[index] = { ...u[index], number: e.target.value }; setHowItWorksContent({ ...howItWorksContent, steps: u }); }} /></div>
                      <div className="space-y-2"><Label>Title</Label><Input value={step.title} onChange={(e) => { const u = [...howItWorksContent.steps]; u[index] = { ...u[index], title: e.target.value }; setHowItWorksContent({ ...howItWorksContent, steps: u }); }} /></div>
                    </div>
                    <div className="space-y-2"><Label>Description</Label><Textarea value={step.description} onChange={(e) => { const u = [...howItWorksContent.steps]; u[index] = { ...u[index], description: e.target.value }; setHowItWorksContent({ ...howItWorksContent, steps: u }); }} rows={2} /></div>
                    <Button variant="ghost" size="sm" className="absolute top-2 right-2 text-destructive opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => setHowItWorksContent({ ...howItWorksContent, steps: howItWorksContent.steps.filter((_, i) => i !== index) })}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                ))}
                <Button variant="outline" onClick={() => setHowItWorksContent({ ...howItWorksContent, steps: [...howItWorksContent.steps, { icon: "Star", number: String(howItWorksContent.steps.length + 1).padStart(2, "0"), title: "", description: "" }] })} className="w-full">
                  <Plus className="h-4 w-4 mr-2" /> Add Step
                </Button>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>

        {/* ═══ Why Section ═══ */}
        <Collapsible open={openSections.why} onOpenChange={(o) => toggle("why", o)}>
          <Card>
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                <CardTitle className="flex items-center gap-2"><AlertTriangle className="h-5 w-5 text-amber-500" />Why Section (The Challenge)</CardTitle>
                <CardDescription>Pain points and challenges</CardDescription>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Headline</Label><Input value={whyContent.headline} onChange={(e) => setWhyContent({ ...whyContent, headline: e.target.value })} /></div>
                  <div className="space-y-2"><Label>Headline Gradient</Label><Input value={whyContent.headline_gradient} onChange={(e) => setWhyContent({ ...whyContent, headline_gradient: e.target.value })} /></div>
                </div>
                <div className="space-y-2"><Label>Description</Label><Textarea value={whyContent.description} onChange={(e) => setWhyContent({ ...whyContent, description: e.target.value })} rows={3} /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Stat Value</Label><Input value={whyContent.stat_value} onChange={(e) => setWhyContent({ ...whyContent, stat_value: e.target.value })} /></div>
                  <div className="space-y-2"><Label>Stat Label</Label><Input value={whyContent.stat_label} onChange={(e) => setWhyContent({ ...whyContent, stat_label: e.target.value })} /></div>
                </div>
                {whyContent.pills.map((pill, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 border rounded-lg group">
                    <Input value={pill.icon} onChange={(e) => { const u = [...whyContent.pills]; u[index] = { ...u[index], icon: e.target.value }; setWhyContent({ ...whyContent, pills: u }); }} className="w-28" placeholder="Icon name" />
                    <Input value={pill.text} onChange={(e) => { const u = [...whyContent.pills]; u[index] = { ...u[index], text: e.target.value }; setWhyContent({ ...whyContent, pills: u }); }} placeholder="Pill text" />
                    <Button variant="ghost" size="sm" className="text-destructive opacity-0 group-hover:opacity-100" onClick={() => removeWhyPill(index)}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                ))}
                <Button variant="outline" onClick={addWhyPill} className="w-full"><Plus className="h-4 w-4 mr-2" /> Add Pill</Button>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>

        {/* ═══ Social Proof ═══ */}
        <Collapsible open={openSections.socialProof} onOpenChange={(o) => toggle("socialProof", o)}>
          <Card>
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                <CardTitle className="flex items-center gap-2"><Award className="h-5 w-5 text-primary" />Social Proof</CardTitle>
                <CardDescription>Brands and achievement badges</CardDescription>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Header Text</Label><Input value={socialProofContent.header} onChange={(e) => setSocialProofContent({ ...socialProofContent, header: e.target.value })} /></div>
                  <div className="space-y-2"><Label>Highlight Number</Label><Input value={socialProofContent.header_highlight} onChange={(e) => setSocialProofContent({ ...socialProofContent, header_highlight: e.target.value })} /></div>
                </div>
                <div className="space-y-2"><Label>Brand Names (comma-separated)</Label><Input value={socialProofContent.brands.join(", ")} onChange={(e) => setSocialProofContent({ ...socialProofContent, brands: e.target.value.split(",").map(s => s.trim()).filter(Boolean) })} /></div>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>

        {/* ═══ Use Cases ═══ */}
        <Collapsible open={openSections.useCases} onOpenChange={(o) => toggle("useCases", o)}>
          <Card>
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                <CardTitle className="flex items-center gap-2"><Users className="h-5 w-5 text-primary" />Use Cases (Who It's For)</CardTitle>
                <CardDescription>Target audience cards ({useCasesContent.use_cases.length} items)</CardDescription>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Headline</Label><Input value={useCasesContent.headline} onChange={(e) => setUseCasesContent({ ...useCasesContent, headline: e.target.value })} /></div>
                  <div className="space-y-2"><Label>Headline Gradient</Label><Input value={useCasesContent.headline_gradient} onChange={(e) => setUseCasesContent({ ...useCasesContent, headline_gradient: e.target.value })} /></div>
                </div>
                <div className="space-y-2"><Label>Description</Label><Textarea value={useCasesContent.description} onChange={(e) => setUseCasesContent({ ...useCasesContent, description: e.target.value })} rows={3} /></div>
                {useCasesContent.use_cases.map((uc, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-3 relative group">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2"><Label>Icon</Label><Input value={uc.icon} onChange={(e) => { const u = [...useCasesContent.use_cases]; u[index] = { ...u[index], icon: e.target.value }; setUseCasesContent({ ...useCasesContent, use_cases: u }); }} placeholder="Users" /></div>
                      <div className="space-y-2"><Label>Title</Label><Input value={uc.title} onChange={(e) => { const u = [...useCasesContent.use_cases]; u[index] = { ...u[index], title: e.target.value }; setUseCasesContent({ ...useCasesContent, use_cases: u }); }} /></div>
                      <div className="space-y-2"><Label>Description</Label><Input value={uc.desc} onChange={(e) => { const u = [...useCasesContent.use_cases]; u[index] = { ...u[index], desc: e.target.value }; setUseCasesContent({ ...useCasesContent, use_cases: u }); }} /></div>
                    </div>
                    <Button variant="ghost" size="sm" className="absolute top-2 right-2 text-destructive opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => removeUseCase(index)}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                ))}
                <Button variant="outline" onClick={addUseCase} className="w-full"><Plus className="h-4 w-4 mr-2" /> Add Use Case</Button>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>

        {/* ═══ Free Tools ═══ */}
        <Collapsible open={openSections.freeTools} onOpenChange={(o) => toggle("freeTools", o)}>
          <Card>
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                <CardTitle className="flex items-center gap-2"><Wrench className="h-5 w-5 text-primary" />Free Tools Section</CardTitle>
                <CardDescription>Free tool cards ({freeToolsContent.tools.length} items)</CardDescription>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="space-y-4">
                <div className="space-y-2"><Label>Badge Text</Label><Input value={freeToolsContent.badge} onChange={(e) => setFreeToolsContent({ ...freeToolsContent, badge: e.target.value })} /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Headline</Label><Input value={freeToolsContent.headline} onChange={(e) => setFreeToolsContent({ ...freeToolsContent, headline: e.target.value })} /></div>
                  <div className="space-y-2"><Label>Headline Gradient</Label><Input value={freeToolsContent.headline_gradient} onChange={(e) => setFreeToolsContent({ ...freeToolsContent, headline_gradient: e.target.value })} /></div>
                </div>
                <div className="space-y-2"><Label>Description</Label><Textarea value={freeToolsContent.description} onChange={(e) => setFreeToolsContent({ ...freeToolsContent, description: e.target.value })} rows={2} /></div>
                {freeToolsContent.tools.map((tool, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-3 relative group">
                    <div className="text-sm text-muted-foreground mb-2">Tool {index + 1}</div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2"><Label>Icon</Label><Input value={tool.icon} onChange={(e) => { const u = [...freeToolsContent.tools]; u[index] = { ...u[index], icon: e.target.value }; setFreeToolsContent({ ...freeToolsContent, tools: u }); }} /></div>
                      <div className="space-y-2"><Label>Title</Label><Input value={tool.title} onChange={(e) => { const u = [...freeToolsContent.tools]; u[index] = { ...u[index], title: e.target.value }; setFreeToolsContent({ ...freeToolsContent, tools: u }); }} /></div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2"><Label>Description</Label><Input value={tool.description} onChange={(e) => { const u = [...freeToolsContent.tools]; u[index] = { ...u[index], description: e.target.value }; setFreeToolsContent({ ...freeToolsContent, tools: u }); }} /></div>
                      <div className="space-y-2"><Label>Link (href)</Label><Input value={tool.href} onChange={(e) => { const u = [...freeToolsContent.tools]; u[index] = { ...u[index], href: e.target.value }; setFreeToolsContent({ ...freeToolsContent, tools: u }); }} /></div>
                    </div>
                    <Button variant="ghost" size="sm" className="absolute top-2 right-2 text-destructive opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => setFreeToolsContent({ ...freeToolsContent, tools: freeToolsContent.tools.filter((_, i) => i !== index) })}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                ))}
                <Button variant="outline" onClick={() => setFreeToolsContent({ ...freeToolsContent, tools: [...freeToolsContent.tools, { icon: "Star", title: "", description: "", href: "/" }] })} className="w-full">
                  <Plus className="h-4 w-4 mr-2" /> Add Tool
                </Button>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>

        {/* ═══ FAQ ═══ */}
        <Collapsible open={openSections.faq} onOpenChange={(o) => toggle("faq", o)}>
          <Card>
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                <CardTitle className="flex items-center gap-2"><MessageSquare className="h-5 w-5 text-primary" />FAQ Section</CardTitle>
                <CardDescription>Frequently asked questions ({faqContent.length} items)</CardDescription>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="space-y-4">
                {faqContent.map((item, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-3 relative group">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2"><GripVertical className="h-4 w-4" />Question {index + 1}</div>
                    <div className="space-y-2"><Label>Question</Label><Input value={item.question} onChange={(e) => updateFAQItem(index, "question", e.target.value)} /></div>
                    <div className="space-y-2"><Label>Answer</Label><Textarea value={item.answer} onChange={(e) => updateFAQItem(index, "answer", e.target.value)} rows={3} /></div>
                    <Button variant="ghost" size="sm" className="absolute top-2 right-2 text-destructive hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => removeFAQItem(index)}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                ))}
                <Button variant="outline" onClick={addFAQItem} className="w-full"><Plus className="h-4 w-4 mr-2" /> Add FAQ Item</Button>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>

        {/* ═══ CTA ═══ */}
        <Collapsible open={openSections.cta} onOpenChange={(o) => toggle("cta", o)}>
          <Card>
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                <CardTitle className="flex items-center gap-2"><Megaphone className="h-5 w-5 text-primary" />CTA Section</CardTitle>
                <CardDescription>Bottom call-to-action banner</CardDescription>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="space-y-4">
                <div className="space-y-2"><Label>Headline</Label><Input value={ctaContent.headline} onChange={(e) => setCtaContent({ ...ctaContent, headline: e.target.value })} /></div>
                <div className="space-y-2"><Label>Subheadline</Label><Input value={ctaContent.subheadline} onChange={(e) => setCtaContent({ ...ctaContent, subheadline: e.target.value })} /></div>
                <div className="space-y-2"><Label>Button Text</Label><Input value={ctaContent.button_text} onChange={(e) => setCtaContent({ ...ctaContent, button_text: e.target.value })} /></div>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>

        {/* ═══ Testimonials ═══ */}
        <Collapsible open={openSections.testimonials} onOpenChange={(o) => toggle("testimonials", o)}>
          <Card>
            <CollapsibleTrigger asChild>
              <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                <CardTitle className="flex items-center gap-2"><Quote className="h-5 w-5 text-primary" />Testimonials</CardTitle>
                <CardDescription>Customer testimonials ({testimonials.length} items)</CardDescription>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="space-y-4">
                {testimonials.map((item, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-3 relative group">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2"><GripVertical className="h-4 w-4" />Testimonial {index + 1}</div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2"><Label>Name</Label><Input value={item.name} onChange={(e) => updateTestimonial(index, "name", e.target.value)} /></div>
                      <div className="space-y-2"><Label>Role</Label><Input value={item.role} onChange={(e) => updateTestimonial(index, "role", e.target.value)} /></div>
                    </div>
                    <div className="space-y-2"><Label>Testimonial</Label><Textarea value={item.content} onChange={(e) => updateTestimonial(index, "content", e.target.value)} rows={3} /></div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="space-y-2"><Label>Metric</Label><Input value={item.metric} onChange={(e) => updateTestimonial(index, "metric", e.target.value)} /></div>
                      <div className="space-y-2"><Label>Metric Label</Label><Input value={item.metric_label} onChange={(e) => updateTestimonial(index, "metric_label", e.target.value)} /></div>
                      <div className="space-y-2"><Label>Avatar Initials</Label><Input value={item.avatar} onChange={(e) => updateTestimonial(index, "avatar", e.target.value)} maxLength={2} /></div>
                    </div>
                    <Button variant="ghost" size="sm" className="absolute top-2 right-2 text-destructive hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => removeTestimonial(index)}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                ))}
                <Button variant="outline" onClick={addTestimonial} className="w-full"><Plus className="h-4 w-4 mr-2" /> Add Testimonial</Button>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>

      </div>
    </AdminLayout>
  );
};

export default HomepageAdmin;
