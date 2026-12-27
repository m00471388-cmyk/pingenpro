import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Sparkles, Layers, Settings, Eye, EyeOff, Trash2, RotateCcw, X, Pencil, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from '@/components/ui/dialog';
import SEOHead from '@/components/seo/SEOHead';
import Navbar from '@/components/Navbar';
import FooterNew from '@/components/FooterNew';
import PinPreviewCard from '@/components/pin/PinPreviewCard';
import {
  pinTemplateRegistry, PIN_TEMPLATE_COUNT,
  BLOG_TEMPLATE_IDS, AFFILIATE_TEMPLATE_IDS, PRODUCT_TEMPLATE_IDS,
  QUOTE_TEMPLATE_IDS, TIPS_TEMPLATE_IDS,
  INFOGRAPHIC_TEMPLATE_IDS, CHECKLIST_TEMPLATE_IDS,
  COMPARISON_TEMPLATE_IDS, SEASONAL_TEMPLATE_IDS,
} from '@/components/pin/templates';
import type { PinTemplateProps } from '@/components/pin/templates/types';
import { useAuth } from '@/contexts/AuthContext';
import { useHiddenTemplates } from '@/hooks/useHiddenTemplates';
import { PinEditModal } from '@/components/generate/PinEditModal';
import { PinData, COLOR_PALETTES } from '@/components/generate/types';
import { exportPin } from '@/lib/exportPin';
import { useToast } from '@/hooks/use-toast';
import { useSiteBranding } from '@/hooks/useSiteBranding';

// SAMPLE_DATA is now built dynamically inside the component

const TYPE_FILTER_IDS: Record<string, number[]> = {
  blog: BLOG_TEMPLATE_IDS,
  affiliate: AFFILIATE_TEMPLATE_IDS,
  product: PRODUCT_TEMPLATE_IDS,
  quote: QUOTE_TEMPLATE_IDS,
  tips: TIPS_TEMPLATE_IDS,
  infographic: INFOGRAPHIC_TEMPLATE_IDS,
  checklist: CHECKLIST_TEMPLATE_IDS,
  comparison: COMPARISON_TEMPLATE_IDS,
  seasonal: SEASONAL_TEMPLATE_IDS,
};

const templateImagePool = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&h=900&fit=crop",
  "https://images.unsplash.com/photo-1493770348161-369560ae357d?w=600&h=900&fit=crop",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=900&fit=crop",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=900&fit=crop",
  "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=600&h=900&fit=crop",
  "https://images.unsplash.com/photo-1483058712412-4245e9b90334?w=600&h=900&fit=crop",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=900&fit=crop",
  "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=600&h=900&fit=crop",
  "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&h=900&fit=crop",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&h=900&fit=crop",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&h=900&fit=crop",
  "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&h=900&fit=crop",
  "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&h=900&fit=crop",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=900&fit=crop",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=900&fit=crop",
];

const CATEGORIES = [
  { id: 'all', label: 'All Templates' },
  { id: 'blog', label: 'Blog' },
  { id: 'affiliate', label: 'Affiliate' },
  { id: 'product', label: 'Product' },
  { id: 'quote', label: 'Quote' },
  { id: 'tips', label: 'Tips & How-To' },
  { id: 'infographic', label: 'Infographic' },
  { id: 'checklist', label: 'Checklist' },
  { id: 'comparison', label: 'Comparison' },
  { id: 'seasonal', label: 'Seasonal' },
];

export default function Templates() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { isAdmin, adminCheckComplete } = useAuth();
  const { siteName, siteUrl } = useSiteBranding();
  const { hiddenIds, hideTemplates, unhideTemplate } = useHiddenTemplates();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [manageMode, setManageMode] = useState(false);
  const [showHidden, setShowHidden] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [confirmOpen, setConfirmOpen] = useState(false);

  // Customize modal state
  const [customizingPin, setCustomizingPin] = useState<PinData | null>(null);
  const [customizeOpen, setCustomizeOpen] = useState(false);

  // Build PinData from a template ID with smart sample data
  const buildPinDataForTemplate = (templateId: number): PinData => {
    const checklistIds = new Set(CHECKLIST_TEMPLATE_IDS);
    const tipsIds = new Set(TIPS_TEMPLATE_IDS);
    const infographicIds = new Set(INFOGRAPHIC_TEMPLATE_IDS);
    const affiliateIds = new Set(AFFILIATE_TEMPLATE_IDS);
    const productIds = new Set(PRODUCT_TEMPLATE_IDS);
    const quoteIds = new Set(QUOTE_TEMPLATE_IDS);
    const seasonalIds = new Set(SEASONAL_TEMPLATE_IDS);
    const comparisonIds = new Set(COMPARISON_TEMPLATE_IDS);

    let ctaText = "Read More";
    let items: string[] | undefined;
    let title = "10 Amazing Tips You Need to Know Today";

    if (checklistIds.has(templateId)) {
      ctaText = "Save This";
      items = ["Morning meditation", "Healthy breakfast", "Exercise 30 min", "Read 20 pages", "Drink 8 glasses water"];
      title = "Daily Wellness Checklist";
    } else if (tipsIds.has(templateId)) {
      ctaText = "Learn More";
      items = ["Start with research", "Create an outline", "Write compelling headlines", "Use visuals", "Optimize for SEO"];
      title = "5 Blogging Tips for Beginners";
    } else if (infographicIds.has(templateId)) {
      ctaText = "See More";
      items = ["70% increase in engagement", "3x more shares", "50% better retention", "2x click-through rate"];
      title = "Content Marketing Statistics 2025";
    } else if (affiliateIds.has(templateId)) {
      ctaText = "Shop Now";
      title = "Best Products I Use Every Day";
    } else if (productIds.has(templateId)) {
      ctaText = "Buy Now";
      title = "Premium Collection — Editor's Pick";
    } else if (quoteIds.has(templateId)) {
      ctaText = "Follow";
      title = "Success is not final, failure is not fatal";
    } else if (seasonalIds.has(templateId)) {
      ctaText = "Get Inspired";
      title = "Holiday Gift Guide 2025";
    } else if (comparisonIds.has(templateId)) {
      ctaText = "Compare";
      items = ["Feature A vs Feature B", "Price comparison", "Performance test", "User reviews"];
      title = "iPhone vs Android — Which Is Better?";
    }

    // templateImagePool is now at module level

    return {
      id: `template-preview-${templateId}`,
      title,
      description: "",
      imageUrl: templateImagePool[templateId % templateImagePool.length],
      websiteUrl: "https://example.com",
      websiteDisplay: siteName,
      templateId: "",
      templateElements: [],
      canvasSize: { width: 1000, height: 1500, label: "Pinterest Pin" },
      palette: COLOR_PALETTES[0],
      templateVariant: templateId,
      brandName: siteName,
      ctaText,
      items,
    };
  };

  const handleTemplateClick = (templateId: number) => {
    if (manageMode && !showHidden) {
      toggleSelect(templateId);
      return;
    }
    const pinData = buildPinDataForTemplate(templateId);
    setCustomizingPin(pinData);
    setCustomizeOpen(true);
  };

  const handleCustomizeSave = (updatedPin: PinData) => {
    setCustomizingPin(updatedPin);
    toast({ title: "Pin customized!", description: "You can now download or generate pins with this style." });
  };

  const templateEntries = useMemo(() =>
    Object.keys(pinTemplateRegistry).map(id => Number(id)).sort((a, b) => a - b),
  []);

  const filteredEntries = useMemo(() => {
    let entries = templateEntries;

    // Filter by hidden status
    if (showHidden) {
      entries = entries.filter(id => hiddenIds.has(id));
    } else {
      entries = entries.filter(id => !hiddenIds.has(id));
    }

    if (selectedCategory !== 'all') {
      const filterIds = TYPE_FILTER_IDS[selectedCategory];
      if (filterIds) {
        const filterSet = new Set(filterIds);
        entries = entries.filter(id => filterSet.has(id));
      }
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      entries = entries.filter(id => `template ${id}`.includes(q) || `#${id}`.includes(q));
    }
    return entries;
  }, [templateEntries, selectedCategory, searchQuery, hiddenIds, showHidden]);

  const toggleSelect = (id: number) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const selectAll = () => setSelectedIds(new Set(filteredEntries));
  const deselectAll = () => setSelectedIds(new Set());

  const handleDelete = async () => {
    await hideTemplates(Array.from(selectedIds));
    setSelectedIds(new Set());
    setConfirmOpen(false);
  };

  const exitManageMode = () => {
    setManageMode(false);
    setSelectedIds(new Set());
    setShowHidden(false);
  };

  const visibleCount = templateEntries.filter(id => !hiddenIds.has(id)).length;
  const hiddenCount = hiddenIds.size;

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      <SEOHead
        pagePath="/templates"
        title={`Pinterest Templates - 100 Premium Pin Designs | ${siteName}`}
        description="Browse 100 premium Pinterest pin templates with unique fonts, layouts, and styles. Blog, food, fashion, tech, luxury and more."
      />
      <Navbar />

      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-20 right-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      <main className="flex-1 pt-32">
        <div className="bg-background/80 backdrop-blur-sm border-b border-border/50">
          <div className="max-w-6xl mx-auto px-4 pt-14 pb-10">
            {/* Hero Header */}
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide mb-5 border border-primary/20">
                <Layers className="h-3.5 w-3.5" />
                {visibleCount} PREMIUM TEMPLATES
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground mb-4 tracking-tight leading-[1.1]">
                Pin Template <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Gallery</span>
              </h1>
              <p className="text-muted-foreground text-base md:text-lg max-w-lg mx-auto leading-relaxed mb-6">
                Each template is uniquely designed — pick one, customize it, and create stunning pins in seconds.
              </p>
              <Button onClick={() => navigate('/generate')} size="lg" className="gap-2 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-semibold px-8 rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-105 transition-all duration-300">
                <Sparkles className="h-4 w-4" />
                Generate Pins
              </Button>
            </div>

            {/* Category Tabs */}
            <div className="flex justify-center">
              <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 bg-muted/60 backdrop-blur-sm rounded-2xl border border-border/40">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                      selectedCategory === cat.id
                        ? 'bg-background text-foreground shadow-md border border-border/50'
                        : 'text-muted-foreground hover:text-foreground hover:bg-background/50'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="sticky top-16 z-10 bg-background/80 backdrop-blur-sm border-b border-border/50 shadow-sm">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2 sm:py-3">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search templates..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-9 sm:h-10 bg-background shadow-sm text-sm"
                />
              </div>

              {isAdmin && adminCheckComplete && (
                <div className="flex items-center gap-2 ml-auto">
                  {manageMode && (
                    <Button
                      variant={showHidden ? "default" : "outline"}
                      size="sm"
                      onClick={() => { setShowHidden(!showHidden); setSelectedIds(new Set()); }}
                      className="gap-1.5"
                    >
                      {showHidden ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                      {showHidden ? 'Showing Hidden' : 'Show Hidden'}
                      {hiddenCount > 0 && <Badge variant="secondary" className="ml-1 text-[10px] h-5">{hiddenCount}</Badge>}
                    </Button>
                  )}
                  <Button
                    variant={manageMode ? "destructive" : "outline"}
                    size="sm"
                    onClick={() => manageMode ? exitManageMode() : setManageMode(true)}
                    className="gap-1.5"
                  >
                    {manageMode ? <X className="h-3.5 w-3.5" /> : <Settings className="h-3.5 w-3.5" />}
                    {manageMode ? 'Exit Manage' : 'Manage'}
                  </Button>
                </div>
              )}

              {!isAdmin && (
                <p className="text-sm text-muted-foreground ml-auto">
                  {filteredEntries.length} templates
                </p>
              )}
              {isAdmin && !manageMode && (
                <p className="text-sm text-muted-foreground">
                  {filteredEntries.length} templates
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Manage mode toolbar */}
        {manageMode && !showHidden && (
          <div className="sticky top-[105px] z-10 bg-background/95 backdrop-blur border-b border-border/50 shadow-sm">
            <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button onClick={selectedIds.size === filteredEntries.length ? deselectAll : selectAll} className="text-sm font-medium text-primary hover:underline">
                    {selectedIds.size === filteredEntries.length ? 'Deselect All' : 'Select All'}
                  </button>
                  <span className="text-sm text-muted-foreground">
                    {selectedIds.size} of {filteredEntries.length} selected
                  </span>
                </div>
                {selectedIds.size > 0 && (
                  <Button variant="destructive" size="sm" onClick={() => setConfirmOpen(true)} className="gap-1.5">
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete {selectedIds.size} Template{selectedIds.size > 1 ? 's' : ''}
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-8">
          {filteredEntries.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
              {filteredEntries.map((id) => (
                <div key={id} className="relative group">
                  {/* Template number badge */}
                  <div className="absolute top-2 left-2 z-10 bg-background/90 backdrop-blur-sm text-foreground text-[10px] font-bold px-2 py-0.5 rounded-md border border-border/50">
                    #{id}
                  </div>

                  {/* Hidden badge */}
                  {showHidden && hiddenIds.has(id) && (
                    <div className="absolute top-2 right-2 z-10">
                      <Badge variant="destructive" className="text-[10px]">Hidden</Badge>
                    </div>
                  )}

                  {/* Checkbox for manage mode (not in show-hidden mode) */}
                  {manageMode && !showHidden && (
                    <div
                      className="absolute top-2 right-2 z-20 cursor-pointer"
                      onClick={(e) => { e.stopPropagation(); toggleSelect(id); }}
                    >
                      <Checkbox
                        checked={selectedIds.has(id)}
                        onCheckedChange={() => toggleSelect(id)}
                        className="h-5 w-5 bg-background/90 backdrop-blur-sm border-2"
                      />
                    </div>
                  )}

                  {/* Restore button for hidden templates */}
                  {showHidden && hiddenIds.has(id) && (
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10">
                      <Button size="sm" variant="secondary" className="gap-1 text-xs shadow-lg" onClick={() => unhideTemplate(id)}>
                        <RotateCcw className="h-3 w-3" />
                        Restore
                      </Button>
                    </div>
                  )}

                  {/* Hover overlay for customize (non-manage mode) */}
                  {!manageMode && !showHidden && (
                    <div className="absolute inset-0 z-10 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-lg flex flex-col items-center justify-center gap-2 cursor-pointer"
                      onClick={() => handleTemplateClick(id)}
                    >
                      <div className="bg-background/90 backdrop-blur-sm rounded-full p-3 shadow-lg">
                        <Pencil className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-white text-xs font-semibold">Click to Customize</span>
                    </div>
                  )}

                  <div
                    className={`rounded-lg overflow-hidden border-2 shadow-sm hover:shadow-lg transition-all ${
                      manageMode && !showHidden && selectedIds.has(id)
                        ? 'border-primary ring-2 ring-primary/30'
                        : showHidden && hiddenIds.has(id)
                          ? 'border-destructive/50 opacity-75'
                          : 'border-border'
                    } ${manageMode && !showHidden ? 'cursor-pointer' : ''}`}
                    onClick={() => { if (manageMode && !showHidden) toggleSelect(id); }}
                  >
                    <PinPreviewCard templateVariant={id} title="10 Amazing Tips You Need to Know Today" siteName={siteName} siteUrl={siteUrl || "example.com"} image={templateImagePool[id % templateImagePool.length]} cta="Read More" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <Card className="bg-background/80 backdrop-blur-sm shadow-lg">
              <CardContent className="flex flex-col items-center justify-center py-16">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                  <Sparkles className="h-8 w-8 text-muted-foreground/50" />
                </div>
                <p className="text-muted-foreground mb-4">
                  {showHidden ? 'No hidden templates.' : 'No templates found.'}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
      <FooterNew />

      {/* Confirmation dialog */}
      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete {selectedIds.size} Template{selectedIds.size > 1 ? 's' : ''}?</DialogTitle>
            <DialogDescription>
              These templates will be hidden from all users. You can restore them later using "Show Hidden".
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmOpen(false)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDelete}>
              <Trash2 className="h-4 w-4 mr-1" />
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Customize Template Modal */}
      <PinEditModal
        pin={customizingPin}
        open={customizeOpen}
        onOpenChange={setCustomizeOpen}
        onSave={handleCustomizeSave}
        templates={[]}
        palettes={COLOR_PALETTES}
      />
    </div>
  );
}
