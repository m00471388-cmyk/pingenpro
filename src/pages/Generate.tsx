import { useState } from "react";
import Navbar from "@/components/Navbar";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { useSubscription } from "@/hooks/useSubscription";
import { useUsageLimits } from "@/hooks/useUsageLimits";
import { UpgradeModal } from "@/components/UpgradeModal";
import { PinEditModal } from "@/components/generate/PinEditModal";
import { SchedulePinModal } from "@/components/schedule/SchedulePinModal";
import { PostNowModal } from "@/components/schedule/PostNowModal";
import { BulkScheduleModal } from "@/components/generate/BulkScheduleModal";
import { BulkCustomizeDialog } from "@/components/generate/BulkCustomizeDialog";
import { supabase } from "@/integrations/supabase/client";
import { 
  PinData, 
  FeedItem, 
  ThemeSettings, 
  THEME_PRESETS, 
  themeToPalette,
  themeToStyleOverrides,
} from "@/components/generate/types";
import { 
  generatePinDataWithTheme, 
  generatePinWithVarietyAndTheme,
  getAvailableTemplates,
  resetVariantPool
} from "@/components/generate/templateUtils";
import JSZip from "jszip";
import { exportPin } from "@/lib/exportPin";

// Step Components
import { StepIndicator, GenerateStep } from "@/components/generate/StepIndicator";
import { SourceStep } from "@/components/generate/steps/SourceStep";
import { ConfirmStep } from "@/components/generate/steps/ConfirmStep";
import { TypeStep, PinType } from "@/components/generate/steps/TypeStep";
import { GenerateStep as GenerateSettingsStep, AISettings, DEFAULT_AI_SETTINGS } from "@/components/generate/steps/GenerateStep";
import { PreviewStep } from "@/components/generate/steps/PreviewStep";
import { detectPinType } from "@/components/generate/PinTypeSelector";
import { getCTAForPinType } from "@/components/generate/pinTypeTemplates";

type TemplateMode = "auto" | "randomize" | "manual";

const Generate = () => {
  const { user } = useAuth();
  const { isPro } = useSubscription();
  const { checkAndShowUpgradeModal, upgradeModal, closeUpgradeModal, deductCredits } = useUsageLimits();
  const { toast } = useToast();
  
  // Step state
  const [currentStep, setCurrentStep] = useState<GenerateStep>("source");
  const [completedSteps, setCompletedSteps] = useState<GenerateStep[]>([]);
  
  // Source state
  const [feedUrl, setFeedUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedItems, setFeedItems] = useState<FeedItem[]>([]);
  const [feedTitle, setFeedTitle] = useState("");
  const [sourceType, setSourceType] = useState("");
  
  // Pin type state
  const [selectedPinType, setSelectedPinType] = useState<PinType>("blog");
  const [detectedPinType, setDetectedPinType] = useState<PinType | null>(null);
  
  // Generation settings
  const [pinCount, setPinCount] = useState(1);
  const [useVariety, setUseVariety] = useState(true);
  const [autoGenerateAI, setAutoGenerateAI] = useState(false);
  const [aiSettings, setAISettings] = useState<AISettings>(DEFAULT_AI_SETTINGS);
  const [generating, setGenerating] = useState(false);
  const [templateMode, setTemplateMode] = useState<TemplateMode>("auto");
  const [manualTemplateId, setManualTemplateId] = useState<number | null>(null);
  
  // Generated pins
  const [generatedPins, setGeneratedPins] = useState<PinData[]>([]);
  const [selectedTheme, setSelectedTheme] = useState<ThemeSettings>(THEME_PRESETS[0]);
  const [brandName, setBrandName] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  
  // Pin editing state
  const [editingPin, setEditingPin] = useState<PinData | null>(null);
  const [selectedPin, setSelectedPin] = useState<PinData | null>(null);
  
  // Scheduling state
  const [schedulingPin, setSchedulingPin] = useState<PinData | null>(null);
  const [postingPin, setPostingPin] = useState<PinData | null>(null);
  const [showBulkScheduleModal, setShowBulkScheduleModal] = useState(false);
  
  // Bulk customize dialog
  const [showBulkCustomize, setShowBulkCustomize] = useState(false);

  // Helper to update completed steps
  const markStepComplete = (step: GenerateStep) => {
    if (!completedSteps.includes(step)) {
      setCompletedSteps(prev => [...prev, step]);
    }
  };

  const goToStep = (step: GenerateStep) => {
    setCurrentStep(step);
  };

  const handleStepClick = (step: GenerateStep) => {
    const stepOrder: GenerateStep[] = ["source", "confirm", "type", "generate", "preview"];
    const currentIndex = stepOrder.indexOf(currentStep);
    const clickedIndex = stepOrder.indexOf(step);
    if (clickedIndex < currentIndex) goToStep(step);
  };

  // Step 1: Fetch content
  const fetchFeed = async () => {
    if (!feedUrl.trim()) {
      toast({ title: "URL Required", description: "Please enter a blog URL, RSS feed, or sitemap URL", variant: "destructive" });
      return;
    }

    setLoading(true);
    setFeedItems([]);

    try {
      const { data, error } = await supabase.functions.invoke("parse-rss", {
        body: { url: feedUrl },
      });

      if (error) throw error;

      if (data.items && data.items.length > 0) {
        setFeedItems(data.items);
        setFeedTitle(data.feedTitle || "");
        setSourceType(data.source || "url");
        
        const firstItem = data.items[0];
        const detected = detectPinType(feedUrl, { 
          title: firstItem.title,
          hasPrice: firstItem.description?.includes('$') || firstItem.description?.includes('€')
        });
        setDetectedPinType(detected);
        setSelectedPinType(detected);

        // Auto-fill website URL from feed
        if (!websiteUrl && firstItem.link) {
          try {
            const u = new URL(firstItem.link);
            setWebsiteUrl(u.hostname.replace("www.", ""));
          } catch { /* ignore */ }
        }
        
        markStepComplete("source");
        goToStep("confirm");
        
        const enrichedNote = data.enrichedCount ? ` (${data.enrichedCount} enriched with full metadata)` : '';
        toast({ title: "Content Loaded", description: `Found ${data.items.length} items ready for pin generation${enrichedNote}.` });
      } else if (data.error) {
        toast({ title: "No Content Found", description: data.error, variant: "destructive" });
      } else {
        toast({ title: "No Items Found", description: "Could not find any articles. Try entering a direct RSS feed URL.", variant: "destructive" });
      }
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Failed to fetch content";
      const isBlockedFeed = errorMessage.includes("403") || errorMessage.includes("block");
      toast({
        title: isBlockedFeed ? "Access Blocked" : "Error",
        description: isBlockedFeed ? "This website blocks server requests. Try using the direct RSS feed URL." : errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmContent = () => { markStepComplete("confirm"); goToStep("type"); };
  const handleChangeSource = () => { goToStep("source"); };
  const handleTypeSelected = () => { markStepComplete("type"); goToStep("generate"); };

  // Step 4: Generate pins
  const generatePins = async () => {
    const canProceed = await checkAndShowUpgradeModal("credits", "Pin Generation");
    if (!canProceed) return;

    const totalPinsToGenerate = feedItems.length * pinCount;
    const deducted = await deductCredits(totalPinsToGenerate);
    if (!deducted) {
      toast({ title: "Not enough credits", description: `You need ${totalPinsToGenerate} credits to generate these pins.`, variant: "destructive" });
      return;
    }

    setGenerating(true);
    resetVariantPool();
    const pins: PinData[] = [];

    try {
      for (let articleIndex = 0; articleIndex < feedItems.length; articleIndex++) {
        const item = feedItems[articleIndex];
        
        for (let i = 0; i < pinCount; i++) {
          let pin: PinData;
          
          // Pick theme: if "Random", use a random preset per pin
          const isRandom = selectedTheme.name === "Random";
          
          if (useVariety) {
            const effectiveTheme = isRandom ? THEME_PRESETS[Math.floor(Math.random() * THEME_PRESETS.length)] : selectedTheme;
            pin = generatePinWithVarietyAndTheme(item, articleIndex, i, effectiveTheme, THEME_PRESETS, brandName, logoUrl);
          } else {
            const effectiveTheme = isRandom ? THEME_PRESETS[Math.floor(Math.random() * THEME_PRESETS.length)] : selectedTheme;
            pin = generatePinDataWithTheme(item, "px-template", effectiveTheme, i, brandName, logoUrl);
          }

          // Override with manual template if selected
          if (templateMode === "manual" && manualTemplateId) {
            pin.templateVariant = manualTemplateId;
          }

          // Apply brand settings
          if (brandName) pin.brandName = brandName;
          if (websiteUrl) {
            pin.websiteUrl = websiteUrl.startsWith("http") ? websiteUrl : `https://${websiteUrl}`;
            try {
              pin.websiteDisplay = new URL(pin.websiteUrl).hostname.replace("www.", "");
            } catch {
              pin.websiteDisplay = websiteUrl;
            }
          }

          if (autoGenerateAI) {
            try {
              const wantTitle = aiSettings.generateTitle;
              const wantDesc = aiSettings.generateDescription;
              const wantCTA = aiSettings.generateCTA;
              const wantHashtags = aiSettings.generateHashtags;
              const aiType = (wantTitle && wantDesc) ? "both" : wantTitle ? "title" : wantDesc ? "description" : "both";
              
              const { data } = await supabase.functions.invoke("ai-generate", {
                body: { type: aiType, content: `${item.title}\n\n${item.description || ''}\n\nVariation ${i + 1} of ${pinCount}` },
              });
              
              if (aiType === "both") {
                if (wantTitle && data?.title) pin.title = data.title;
                if (wantDesc && data?.description) pin.description = data.description;
              } else if (aiType === "title" && data?.content) {
                pin.title = data.content;
              } else if (aiType === "description" && data?.content) {
                pin.description = data.content;
              }
              
              if (wantCTA) {
                pin.ctaText = getCTAForPinType(selectedPinType);
              }
              
              if (wantHashtags && !pin.description.includes('#')) {
                try {
                  const { data: hashData } = await supabase.functions.invoke("ai-generate", {
                    body: { type: "hashtags", content: pin.title },
                  });
                  if (hashData?.content) {
                    const hashtags = hashData.content.split('\n').filter((h: string) => h.trim().startsWith('#')).slice(0, 5).join(' ');
                    if (hashtags) pin.description = `${pin.description}\n\n${hashtags}`;
                  }
                } catch { console.log("Hashtag generation failed, skipping"); }
              }
            } catch { console.log("AI generation failed, using original content"); }
          }
          
          if (aiSettings.autoStockImages && !pin.imageUrl) {
            try {
              const query = pin.title.split(' ').slice(0, 3).join(' ');
              const { data: stockData } = await supabase.functions.invoke("fetch-stock-images", {
                body: { query, provider: "pexels" },
              });
              if (stockData?.images?.length > 0) {
                const randomImg = stockData.images[Math.floor(Math.random() * Math.min(5, stockData.images.length))];
                pin.imageUrl = randomImg.full_url || randomImg.thumbnail_url;
              }
            } catch { console.log("Auto stock image fetch failed, skipping"); }
          }

          pins.push(pin);
        }
      }

      setGeneratedPins(pins);
      markStepComplete("generate");
      goToStep("preview");
      toast({ title: "Pins Generated!", description: `Created ${pins.length} pin designs. Click any pin to edit.` });
    } catch (error) {
      console.error("Pin generation error:", error);
      toast({ title: "Error", description: "Failed to generate pins", variant: "destructive" });
    } finally {
      setGenerating(false);
    }
  };

  // Pin actions
  const handleSelectPin = (pin: PinData) => {
    setSelectedPin(selectedPin?.id === pin.id ? null : pin);
  };

  const handleEditPin = (pin: PinData) => { setEditingPin(pin); };

  const handleSavePin = (updatedPin: PinData) => {
    setGeneratedPins(pins => pins.map(p => p.id === updatedPin.id ? updatedPin : p));
    if (selectedPin?.id === updatedPin.id) setSelectedPin(updatedPin);
    toast({ title: "Pin Updated", description: "Your changes have been saved." });
  };

  const handleDeletePin = (id: string) => {
    setGeneratedPins(pins => pins.filter(p => p.id !== id));
    if (selectedPin?.id === id) setSelectedPin(null);
    toast({ title: "Pin Deleted" });
  };

  const handleDuplicatePin = (pin: PinData) => {
    const newPin = { ...pin, id: `${pin.id}-copy-${Date.now()}` };
    setGeneratedPins(pins => [...pins, newPin]);
    toast({ title: "Pin Duplicated" });
  };

  const handleRegeneratePin = async (pin: PinData) => {
    toast({ title: "Regenerating...", description: "Creating a new variation." });
    try {
      const { data } = await supabase.functions.invoke("ai-generate", {
        body: { type: "both", content: pin.title },
      });
      const updatedPin = { ...pin, title: data?.title || pin.title, description: data?.description || pin.description };
      setGeneratedPins(pins => pins.map(p => p.id === pin.id ? updatedPin : p));
      toast({ title: "Pin Regenerated!" });
    } catch {
      toast({ title: "Error", description: "Failed to regenerate", variant: "destructive" });
    }
  };

  const handleDownloadPin = async (pin: PinData) => {
    if (!pin.templateVariant) return;
    try {
      toast({ title: "Preparing download...", description: "Rendering high-resolution pin" });
      let displayUrl = "";
      if (pin.websiteUrl) {
        try {
          const u = new URL(pin.websiteUrl.startsWith("http") ? pin.websiteUrl : `https://${pin.websiteUrl}`);
          displayUrl = u.hostname.replace("www.", "");
        } catch { displayUrl = pin.websiteUrl || ""; }
      }
      const blob = await exportPin({
        templateVariant: pin.templateVariant,
        title: pin.title,
        siteName: pin.brandName || pin.websiteDisplay || "",
        siteUrl: displayUrl,
        image: pin.imageUrl || "",
        cta: pin.ctaText || "Read More",
        items: pin.items,
        styleOverrides: pin.styleOverrides || (pin.theme ? themeToStyleOverrides(pin.theme) : undefined),
        scale: 2,
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `pin-${pin.id || Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast({ title: "Downloaded!", description: "Pin saved as high-resolution PNG" });
    } catch (err) {
      console.warn("Export failed:", err);
      toast({ title: "Download failed", variant: "destructive" });
    }
  };

  const handlePinUpdate = (updatedPin: PinData) => {
    setGeneratedPins(pins => pins.map(p => p.id === updatedPin.id ? updatedPin : p));
    if (selectedPin?.id === updatedPin.id) setSelectedPin(updatedPin);
  };

  const handleImageDrop = (pin: PinData, imageUrl: string) => {
    const updatedPin: PinData = { ...pin, imageUrl };
    setGeneratedPins(pins => pins.map(p => p.id === pin.id ? updatedPin : p));
    if (selectedPin?.id === pin.id) setSelectedPin(updatedPin);
    toast({ title: "Image Updated", description: "The pin image has been replaced." });
  };

  const handleShufflePin = (pin: PinData) => {
    resetVariantPool();
    const feedItem: FeedItem = {
      title: pin.title,
      description: pin.description,
      image: pin.imageUrl,
      link: pin.websiteUrl,
      pubDate: new Date().toISOString(),
    };
    const newPin = generatePinDataWithTheme(feedItem, "px-template", selectedTheme, 0, brandName, logoUrl);
    if (!newPin.title && !newPin.imageUrl) {
      toast({ title: "Shuffle Failed", description: "Could not generate a valid pin. Try again.", variant: "destructive" });
      return;
    }
    const updatedPin = { ...newPin, id: pin.id };
    setGeneratedPins(pins => pins.map(p => p.id === pin.id ? updatedPin : p));
    if (selectedPin?.id === pin.id) setSelectedPin(updatedPin);
    toast({ title: "Pin Shuffled", description: "Applied a new template variation." });
  };

  const downloadAllPins = async () => {
    if (generatedPins.length === 0) return;
    toast({ title: "Preparing Download", description: `Processing ${generatedPins.length} pins for download...` });

    try {
      const zip = new JSZip();
      const pinsFolder = zip.folder("pins");
      
      for (let i = 0; i < generatedPins.length; i++) {
        const pin = generatedPins[i];
        if (!pinsFolder || !pin.templateVariant) continue;
        
        try {
          let displayUrl = "";
          if (pin.websiteUrl) {
            try {
              const u = new URL(pin.websiteUrl.startsWith("http") ? pin.websiteUrl : `https://${pin.websiteUrl}`);
              displayUrl = u.hostname.replace("www.", "");
            } catch { displayUrl = pin.websiteUrl || ""; }
          }
          const blob = await exportPin({
            templateVariant: pin.templateVariant,
            title: pin.title,
            siteName: pin.brandName || pin.websiteDisplay || "",
            siteUrl: displayUrl,
            image: pin.imageUrl || "",
            cta: pin.ctaText || "Read More",
            items: pin.items,
            styleOverrides: pin.styleOverrides || (pin.theme ? themeToStyleOverrides(pin.theme) : undefined),
            scale: 2,
          });
          const fileName = `pin-${i + 1}-${pin.title.substring(0, 30).replace(/[^a-z0-9]/gi, '-')}.png`;
          pinsFolder.file(fileName, blob);
        } catch (err) {
          console.error(`Failed to capture pin ${i + 1}:`, err);
        }
      }
      
      const zipBlob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `pingen-pins-${new Date().toISOString().split('T')[0]}.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast({ title: "Download Complete", description: `Successfully downloaded ${generatedPins.length} pins as ZIP` });
    } catch (error) {
      console.error('Bulk download error:', error);
      toast({ title: "Download Failed", description: "Failed to create ZIP file. Please try again.", variant: "destructive" });
    }
  };

  const handleBulkCustomizeApply = (updatedPins: PinData[]) => {
    setGeneratedPins(updatedPins);
    toast({ title: "All Pins Updated", description: `Applied changes to ${updatedPins.length} pins.` });
  };

  const handleStartOver = () => {
    setCurrentStep("source");
    setCompletedSteps([]);
    setFeedItems([]);
    setGeneratedPins([]);
    setFeedUrl("");
  };

  const handleSaveAsDraft = async () => {
    if (!user?.id) {
      toast({ title: "Login Required", description: "Please log in to save your pins.", variant: "destructive" });
      return;
    }

    try {
      for (const pin of generatedPins) {
        await supabase.from("generated_pins").upsert({
          id: pin.id.startsWith('pin-') ? undefined : pin.id,
          user_id: user.id,
          template_id: pin.templateId,
          pin_data: JSON.parse(JSON.stringify({ ...pin, status: 'draft' })),
        }, { onConflict: 'id' });
      }
      toast({ title: "Draft Saved", description: `${generatedPins.length} pins saved as draft.` });
    } catch (error) {
      console.error("Save draft error:", error);
      toast({ title: "Save Failed", description: "Failed to save pins as draft.", variant: "destructive" });
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case "source":
        return <SourceStep feedUrl={feedUrl} onFeedUrlChange={setFeedUrl} onFetch={fetchFeed} isLoading={loading} isPro={isPro} />;
      case "confirm":
        return <ConfirmStep feedItems={feedItems} feedTitle={feedTitle} sourceType={sourceType} onConfirm={handleConfirmContent} onChangeSource={handleChangeSource} />;
      case "type":
        return <TypeStep selectedType={selectedPinType} detectedType={detectedPinType} onTypeChange={setSelectedPinType} onContinue={handleTypeSelected} />;
      case "generate":
        return (
          <GenerateSettingsStep
            feedItems={feedItems} pinType={selectedPinType} pinCount={pinCount} onPinCountChange={setPinCount}
            useVariety={useVariety} onUseVarietyChange={setUseVariety} autoGenerateAI={autoGenerateAI}
            onAutoGenerateAIChange={setAutoGenerateAI} aiSettings={aiSettings} onAISettingsChange={setAISettings}
            onGenerate={generatePins} isGenerating={generating}
            brandName={brandName} onBrandNameChange={setBrandName}
            websiteUrl={websiteUrl} onWebsiteUrlChange={setWebsiteUrl}
            selectedTheme={selectedTheme} onThemeChange={setSelectedTheme}
            templateMode={templateMode} onTemplateModeChange={setTemplateMode}
            manualTemplateId={manualTemplateId} onManualTemplateChange={setManualTemplateId}
          />
        );
      case "preview":
        return (
          <PreviewStep
            generatedPins={generatedPins} onPinSelect={handleSelectPin} onPinEdit={handleEditPin}
            onPinDelete={handleDeletePin} onPinDuplicate={handleDuplicatePin} onPinRegenerate={handleRegeneratePin}
            onPinDownload={handleDownloadPin} onPinSchedule={(pin) => setSchedulingPin(pin)}
            onPinPostNow={(pin) => setPostingPin(pin)} onPinUpdate={handlePinUpdate}
            onImageDrop={handleImageDrop} onElementSelect={() => {}} onShuffle={handleShufflePin}
            onDownloadAll={downloadAllPins} onScheduleAll={() => setShowBulkScheduleModal(true)}
            onSaveAsDraft={handleSaveAsDraft} onCustomizeAll={() => setShowBulkCustomize(true)}
            onStartOver={handleStartOver} selectedPin={selectedPin}
            selectedElementId={null} activePinIdForToolbar={null}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1 flex flex-col pt-16">
        {currentStep !== "preview" && (
          <div className="py-4 border-b bg-background/95 backdrop-blur-xl supports-[backdrop-filter]:bg-background/80">
            <StepIndicator currentStep={currentStep} completedSteps={completedSteps} onStepClick={handleStepClick} />
          </div>
        )}
        {currentStep !== "preview" && (
          <div className="absolute inset-0 top-16 pointer-events-none overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
            <div className="absolute -top-60 -right-60 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 -left-40 w-[400px] h-[400px] bg-accent/8 rounded-full blur-[100px]" />
          </div>
        )}
        <main className="flex-1 relative z-10">{renderStepContent()}</main>
      </div>

      <UpgradeModal isOpen={upgradeModal.isOpen} onClose={closeUpgradeModal} feature={upgradeModal.feature} featureName={upgradeModal.feature} currentUsage={upgradeModal.currentUsage} limit={upgradeModal.limit} />
      <PinEditModal pin={editingPin} open={!!editingPin} onOpenChange={(open) => !open && setEditingPin(null)} onSave={handleSavePin} templates={getAvailableTemplates()} palettes={THEME_PRESETS.map(themeToPalette)} />
      {schedulingPin && <SchedulePinModal pin={schedulingPin} isOpen={!!schedulingPin} onClose={() => setSchedulingPin(null)} />}
      {postingPin && <PostNowModal pin={postingPin} isOpen={!!postingPin} onClose={() => setPostingPin(null)} />}
      {showBulkScheduleModal && <BulkScheduleModal pins={generatedPins} isOpen={showBulkScheduleModal} onClose={() => setShowBulkScheduleModal(false)} />}
      <BulkCustomizeDialog
        open={showBulkCustomize}
        onOpenChange={setShowBulkCustomize}
        pins={generatedPins}
        onApply={handleBulkCustomizeApply}
        currentTheme={selectedTheme}
        currentBrandName={brandName}
        currentWebsiteUrl={websiteUrl}
      />
    </div>
  );
};

export default Generate;
