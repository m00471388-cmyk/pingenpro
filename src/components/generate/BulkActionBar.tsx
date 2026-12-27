import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Calendar, 
  Download, 
  Trash2, 
  X,
  CheckSquare,
  Square,
} from "lucide-react";
import { PinData } from "./types";

interface BulkActionBarProps {
  selectedPins: PinData[];
  totalPins: number;
  onSelectAll: () => void;
  onDeselectAll: () => void;
  onScheduleSelected: () => void;
  onDownloadSelected: () => void;
  onDeleteSelected: () => void;
  onShowCheckboxes?: () => void;
}

export const BulkActionBar = ({
  selectedPins,
  totalPins,
  onSelectAll,
  onDeselectAll,
  onScheduleSelected,
  onDownloadSelected,
  onDeleteSelected,
  onShowCheckboxes,
}: BulkActionBarProps) => {
  const allSelected = selectedPins.length === totalPins && totalPins > 0;
  const someSelected = selectedPins.length > 0;

  return (
    <div className="sticky top-[73px] z-20 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b mb-4 -mx-6 px-6 py-3">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {/* Select All / Deselect All */}
          <button
            onClick={() => {
              if (allSelected) {
                onDeselectAll();
              } else {
                onShowCheckboxes?.();
                onSelectAll();
              }
            }}
            className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors"
          >
            {allSelected ? (
              <>
                <CheckSquare className="h-4 w-4 text-primary" />
                Deselect All
              </>
            ) : (
              <>
                <Square className="h-4 w-4" />
                Select All
              </>
            )}
          </button>

          <div className="h-4 w-px bg-border" />

          <span className="text-sm text-muted-foreground">
            {selectedPins.length} of {totalPins} selected
          </span>
        </div>

        {/* Bulk Actions */}
        {someSelected && (
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onScheduleSelected}
              className="gap-1.5"
            >
              <Calendar className="h-3.5 w-3.5" />
              Schedule All
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onDownloadSelected}
              className="gap-1.5"
            >
              <Download className="h-3.5 w-3.5" />
              Download
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onDeleteSelected}
              className="gap-1.5 text-destructive hover:text-destructive"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onDeselectAll}
              className="h-8 w-8"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
