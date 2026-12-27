import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Download,
  Calendar,
  Palette,
  CheckSquare,
  Square,
  Trash2,
  ArrowLeft,
  Save,
  Send,
} from "lucide-react";
import { PinData } from "../types";
import { PinGridCard } from "../PinGridCard";
import { CanvasElement } from "@/components/template-builder/types";

interface PreviewStepProps {
  generatedPins: PinData[];
  onPinSelect: (pin: PinData) => void;
  onPinEdit: (pin: PinData) => void;
  onPinDelete: (id: string) => void;
  onPinDuplicate: (pin: PinData) => void;
  onPinRegenerate: (pin: PinData) => void;
  onPinDownload: (pin: PinData) => void;
  onPinSchedule: (pin: PinData) => void;
  onPinPostNow: (pin: PinData) => void;
  onPinUpdate: (pin: PinData) => void;
  onImageDrop: (pin: PinData, imageUrl: string) => void;
  onElementSelect: (pin: PinData, element: CanvasElement | null) => void;
  onShuffle: (pin: PinData) => void;
  onDownloadAll: () => void;
  onScheduleAll: () => void;
  onSaveAsDraft?: () => void;
  onPostSelectedNow?: () => void;
  onCustomizeAll: () => void;
  onStartOver: () => void;
  selectedPin: PinData | null;
  selectedElementId: string | null;
  activePinIdForToolbar: string | null;
}

export const PreviewStep = ({
  generatedPins,
  onPinSelect,
  onPinEdit,
  onPinDelete,
  onPinDuplicate,
  onPinRegenerate,
  onPinDownload,
  onPinSchedule,
  onPinPostNow,
  onPinUpdate,
  onImageDrop,
  onElementSelect,
  onShuffle,
  onDownloadAll,
  onScheduleAll,
  onSaveAsDraft,
  onPostSelectedNow,
  onCustomizeAll,
  onStartOver,
  selectedPin,
  selectedElementId,
  activePinIdForToolbar,
}: PreviewStepProps) => {
  const [selectedPinIds, setSelectedPinIds] = useState<Set<string>>(new Set());
  const [showMultiSelect, setShowMultiSelect] = useState(false);

  const handleMultiSelectToggle = (pin: PinData, checked: boolean) => {
    setSelectedPinIds((prev) => {
      const next = new Set(prev);
      if (checked) {
        next.add(pin.id);
      } else {
        next.delete(pin.id);
      }
      return next;
    });
  };

  const handleSelectAll = () => {
    setShowMultiSelect(true);
    setSelectedPinIds(new Set(generatedPins.map((p) => p.id)));
  };

  const handleDeselectAll = () => {
    setShowMultiSelect(false);
    setSelectedPinIds(new Set());
  };

  const handleBulkDelete = () => {
    selectedPinIds.forEach((id) => onPinDelete(id));
    setSelectedPinIds(new Set());
    setShowMultiSelect(false);
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-xl supports-[backdrop-filter]:bg-background/80 border-b shadow-sm px-4 py-3">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            {/* Left: Title & Count */}
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={onStartOver}
                className="gap-1"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Start Over</span>
              </Button>
              <div>
                <h2 className="text-lg font-bold">
                  {generatedPins.length} Pins Generated
                </h2>
                <p className="text-xs text-muted-foreground">
                  Click any pin to edit • Drag images to replace
                </p>
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-2">
              {showMultiSelect && selectedPinIds.size > 0 && (
                <Badge variant="secondary" className="gap-1">
                  {selectedPinIds.size} selected
                </Badge>
              )}

              {showMultiSelect ? (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleDeselectAll}
                    className="gap-1"
                  >
                    <Square className="w-4 h-4" />
                    Cancel
                  </Button>
                  {selectedPinIds.size > 0 && (
                    <>
                      {onSaveAsDraft && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={onSaveAsDraft}
                          className="gap-1"
                        >
                          <Save className="w-4 h-4" />
                          <span className="hidden sm:inline">Save Draft</span>
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={onDownloadAll}
                        className="gap-1"
                      >
                        <Download className="w-4 h-4" />
                        <span className="hidden sm:inline">Download ({selectedPinIds.size})</span>
                      </Button>
                      <Button
                        size="sm"
                        onClick={onScheduleAll}
                        className="gap-1 bg-primary"
                      >
                        <Calendar className="w-4 h-4" />
                        Schedule ({selectedPinIds.size})
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={handleBulkDelete}
                        className="gap-1"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete ({selectedPinIds.size})
                      </Button>
                    </>
                  )}
                </>
              ) : (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleSelectAll}
                    className="gap-1"
                  >
                    <CheckSquare className="w-4 h-4" />
                    Select
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={onCustomizeAll}
                    className="gap-1"
                  >
                    <Palette className="w-4 h-4" />
                    <span className="hidden sm:inline">Customize All</span>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={onDownloadAll}
                    disabled
                    className="gap-1 opacity-50"
                    title="Click Select to enable bulk actions"
                  >
                    <Download className="w-4 h-4" />
                    <span className="hidden sm:inline">Download All</span>
                  </Button>
                  <Button 
                    size="sm" 
                    onClick={onScheduleAll}
                    disabled
                    className="gap-1 bg-primary opacity-50"
                    title="Click Select to enable bulk actions"
                  >
                    <Calendar className="w-4 h-4" />
                    Schedule All
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Pin Grid */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        <div className="max-w-7xl mx-auto">
          <div className="masonry">
            {generatedPins.map((pin) => (
              <div key={pin.id} data-pin-id={pin.id}>
                <PinGridCard
                  pin={pin}
                  onSelect={onPinSelect}
                  onEdit={onPinEdit}
                  onDelete={onPinDelete}
                  onDuplicate={onPinDuplicate}
                  onRegenerate={onPinRegenerate}
                  onDownload={onPinDownload}
                  onSchedule={onPinSchedule}
                  onPostNow={onPinPostNow}
                  onPinUpdate={onPinUpdate}
                  onImageDrop={onImageDrop}
                  onElementSelect={onElementSelect}
                  onShuffle={onShuffle}
                  isSelected={selectedPin?.id === pin.id}
                  selectedElementId={
                    selectedPin?.id === pin.id ? selectedElementId : null
                  }
                  isMultiSelected={selectedPinIds.has(pin.id)}
                  onMultiSelectToggle={handleMultiSelectToggle}
                  showMultiSelect={showMultiSelect}
                  designSettings={{
                    imageBorderWidth: 0,
                    imageBorderColor: '#ffffff',
                    titleBgEnabled: false,
                    subtitleBgEnabled: false,
                    websiteBgEnabled: false,
                    textBgColor: '#000000',
                    textBgOpacity: 0.7,
                    textBgPadding: 8,
                    textBgRadius: 4,
                  }}
                  elementVisibility={{
                    showLogo: true,
                    showSubtitle: true,
                    showWebsite: true,
                    showReadMore: true,
                  }}
                  isToolbarActive={activePinIdForToolbar === pin.id}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
