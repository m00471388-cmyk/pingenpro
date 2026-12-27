import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { useStockImages, StockImage } from "@/hooks/useStockImages";
import { Search, ImagePlus, Loader2, AlertCircle, GripVertical } from "lucide-react";

interface StockImagePickerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectImage: (imageUrl: string) => void;
  initialQuery?: string;
}

export const StockImagePicker = ({
  open,
  onOpenChange,
  onSelectImage,
  initialQuery = "",
}: StockImagePickerProps) => {
  const [query, setQuery] = useState(initialQuery);
  const { search, images, providers, total, errors, isLoading } = useStockImages();

  useEffect(() => {
    if (open && initialQuery) {
      setQuery(initialQuery);
      search(initialQuery);
    }
  }, [open, initialQuery]);

  const handleSearch = () => {
    if (query.trim()) {
      search(query.trim());
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleSelect = (image: StockImage) => {
    onSelectImage(image.full_url);
    onOpenChange(false);
  };

  const handleDragStart = (e: React.DragEvent, image: StockImage) => {
    e.dataTransfer.setData("text/plain", image.full_url);
    e.dataTransfer.setData("application/x-stock-image", image.full_url);
    e.dataTransfer.effectAllowed = "copy";
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[85vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ImagePlus className="h-5 w-5 text-primary" />
            Browse Stock Images
            <Badge variant="outline" className="ml-2 text-xs">
              Drag to pin
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Search Input */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search for images..."
                className="pl-10"
              />
            </div>
            <Button onClick={handleSearch} disabled={isLoading || !query.trim()}>
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Search"
              )}
            </Button>
          </div>

          {/* Provider badges */}
          {providers.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Sources:</span>
              {providers.map((provider) => (
                <Badge key={provider} variant="secondary" className="text-xs capitalize">
                  {provider}
                </Badge>
              ))}
              {total > 0 && (
                <span className="text-xs text-muted-foreground ml-auto">
                  {total} images found
                </span>
              )}
            </div>
          )}

          {/* Errors */}
          {errors && errors.length > 0 && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
              <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
              <div>
                {errors.map((error, i) => (
                  <div key={i}>{error}</div>
                ))}
              </div>
            </div>
          )}

          {/* Image Grid */}
          <ScrollArea className="h-[400px]">
            {isLoading ? (
              <div className="grid grid-cols-4 gap-3">
                {Array.from({ length: 12 }).map((_, i) => (
                  <Skeleton key={i} className="aspect-[2/3] rounded-lg" />
                ))}
              </div>
            ) : images.length > 0 ? (
              <div className="grid grid-cols-4 gap-3">
                {images.map((image) => (
                  <button
                    key={image.id}
                    onClick={() => handleSelect(image)}
                    draggable
                    onDragStart={(e) => handleDragStart(e, image)}
                    className="group relative aspect-[2/3] rounded-lg overflow-hidden border-2 border-transparent hover:border-primary transition-all cursor-grab active:cursor-grabbing"
                  >
                    <img
                      src={image.thumbnail_url}
                      alt={`Photo by ${image.photographer}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-end p-2">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity w-full">
                        <div className="text-white text-xs truncate">
                          {image.photographer}
                        </div>
                        <Badge variant="secondary" className="text-[10px] capitalize mt-1">
                          {image.source}
                        </Badge>
                      </div>
                      {/* Drag indicator */}
                      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 rounded-full p-1">
                        <GripVertical className="h-3 w-3 text-white" />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : query && !isLoading ? (
              <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                <ImagePlus className="h-12 w-12 mb-4 opacity-50" />
                <p>No images found for "{query}"</p>
                <p className="text-sm">Try a different search term</p>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                <Search className="h-12 w-12 mb-4 opacity-50" />
                <p>Search for stock images</p>
                <p className="text-sm">Results from Pixabay, Pexels, and Unsplash</p>
                <p className="text-xs mt-2">Drag images directly onto pins to replace</p>
              </div>
            )}
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
};
