import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2, Search, GripVertical, AlertCircle, RefreshCw } from "lucide-react";
import { useStockImages } from "@/hooks/useStockImages";

interface InlineStockImagesProps {
  initialQuery?: string;
  onImageSelect?: (imageUrl: string) => void;
}

export const InlineStockImages = ({ initialQuery = "", onImageSelect }: InlineStockImagesProps) => {
  const { search, images, isLoading, error, providers } = useStockImages();
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    setHasSearched(true);
    await search(searchQuery);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleDragStart = (e: React.DragEvent, imageUrl: string) => {
    e.dataTransfer.setData("text/plain", imageUrl);
    e.dataTransfer.setData("application/x-stock-image", imageUrl);
    e.dataTransfer.effectAllowed = "copy";
  };

  return (
    <div className="space-y-3">
      {/* Search Input */}
      <div className="flex gap-2">
        <Input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search images..."
          className="h-9 flex-1"
        />
        <Button 
          variant="outline" 
          size="icon" 
          className="h-9 w-9"
          onClick={handleSearch}
          disabled={isLoading}
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Search className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Quick Search Tags */}
      <div className="flex flex-wrap gap-1.5">
        {["food", "business", "travel", "nature", "tech", "fashion"].map((tag) => (
          <button
            key={tag}
            onClick={() => {
              setSearchQuery(tag);
              search(tag);
              setHasSearched(true);
            }}
            className="px-2 py-0.5 text-[10px] rounded-full bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground transition-colors capitalize"
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Error State */}
      {error && (
        <div className="flex items-center gap-2 p-2 rounded-lg bg-destructive/10 text-destructive text-xs">
          <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" />
          <span>Failed to search. Please try again.</span>
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      )}

      {/* Results Grid */}
      {!isLoading && images.length > 0 && (
        <>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{images.length} images found</span>
            {providers.length > 0 && (
              <div className="flex gap-1">
                {providers.map(p => (
                  <Badge key={p} variant="secondary" className="text-[9px] px-1.5 py-0">
                    {p}
                  </Badge>
                ))}
              </div>
            )}
          </div>
          
          <p className="text-[10px] text-muted-foreground">
            Drag images to pins to replace
          </p>
          
          <div className="grid grid-cols-3 gap-1.5 max-h-[280px] overflow-y-auto pr-1">
            {images.map((image) => (
              <div
                key={image.id}
                draggable
                onDragStart={(e) => handleDragStart(e, image.full_url)}
                onClick={() => onImageSelect?.(image.full_url)}
                className="aspect-square rounded-lg overflow-hidden bg-muted border hover:border-primary hover:ring-1 hover:ring-primary/20 transition-all cursor-grab active:cursor-grabbing group relative"
              >
                <img
                  src={image.thumbnail_url}
                  alt={`Stock photo by ${image.photographer}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 rounded-full p-1.5">
                    <GripVertical className="h-4 w-4 text-white" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-1 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-[8px] text-white truncate">
                    {image.photographer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Empty State */}
      {!isLoading && hasSearched && images.length === 0 && !error && (
        <div className="flex flex-col items-center justify-center py-6 text-center">
          <Search className="h-8 w-8 text-muted-foreground/30 mb-2" />
          <p className="text-xs text-muted-foreground">
            No images found for "{searchQuery}"
          </p>
          <p className="text-[10px] text-muted-foreground/70 mt-1">
            Try different keywords
          </p>
        </div>
      )}

      {/* Initial State */}
      {!isLoading && !hasSearched && images.length === 0 && (
        <div className="flex flex-col items-center justify-center py-6 text-center">
          <Search className="h-8 w-8 text-muted-foreground/30 mb-2" />
          <p className="text-xs text-muted-foreground">
            Search for stock images
          </p>
          <p className="text-[10px] text-muted-foreground/70 mt-1">
            From Pixabay & Pexels
          </p>
        </div>
      )}
    </div>
  );
};
