import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Pencil, 
  Download, 
  Clock, 
  Copy, 
  Trash2, 
  MoreHorizontal,
  Sparkles,
  RefreshCw
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface PinData {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  websiteUrl: string;
  websiteDisplay: string;
  template: string;
  palette: {
    name: string;
    bg: string;
    text: string;
    accent: string;
  };
}

interface PinPreviewCardProps {
  pin: PinData;
  onEdit: (pin: PinData) => void;
  onDelete: (id: string) => void;
  onDuplicate: (pin: PinData) => void;
  onRegenerate: (pin: PinData) => void;
  onDownload: (pin: PinData) => void;
}

export const PinPreviewCard = ({
  pin,
  onEdit,
  onDelete,
  onDuplicate,
  onRegenerate,
  onDownload,
}: PinPreviewCardProps) => {
  return (
    <div className="group relative rounded-xl overflow-hidden border bg-card shadow-sm hover:shadow-lg transition-all duration-300">
      {/* Pin Preview */}
      <div 
        className="aspect-[2/3] relative overflow-hidden"
        style={{ backgroundColor: pin.palette.bg }}
      >
        {pin.imageUrl ? (
          <img
            src={pin.imageUrl}
            alt={pin.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Sparkles className="h-16 w-16" style={{ color: pin.palette.text, opacity: 0.3 }} />
          </div>
        )}
        
        {/* Overlay Content */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-4">
          <h3 
            className="font-bold text-white text-lg line-clamp-3 drop-shadow-lg"
            style={{ textShadow: "0 2px 4px rgba(0,0,0,0.3)" }}
          >
            {pin.title}
          </h3>
          {pin.websiteDisplay && (
            <p className="text-white/80 text-xs mt-1 font-medium">
              {pin.websiteDisplay}
            </p>
          )}
        </div>

        {/* Template Badge */}
        <Badge 
          className="absolute top-2 left-2 text-xs"
          style={{ backgroundColor: pin.palette.text, color: "white" }}
        >
          {pin.template}
        </Badge>
      </div>

      {/* Action Buttons */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="icon" variant="secondary" className="h-8 w-8 shadow-lg">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onRegenerate(pin)}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Regenerate
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onDuplicate(pin)}>
              <Copy className="h-4 w-4 mr-2" />
              Duplicate
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              onClick={() => onDelete(pin.id)}
              className="text-destructive"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Bottom Actions */}
      <div className="flex items-center gap-2 p-3 border-t bg-background/95 backdrop-blur-sm">
        <Button
          size="sm"
          variant="outline"
          className="flex-1"
          onClick={() => onEdit(pin)}
        >
          <Pencil className="h-3.5 w-3.5 mr-1.5" />
          Edit
        </Button>
        <Button
          size="sm"
          variant="default"
          className="flex-1 bg-gradient-to-r from-primary to-accent"
          onClick={() => onDownload(pin)}
        >
          <Download className="h-3.5 w-3.5 mr-1.5" />
          Save
        </Button>
      </div>
    </div>
  );
};
