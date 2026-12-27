import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CheckCircle2, Image, FileText, ArrowLeft, ArrowRight, AlertCircle } from "lucide-react";
import { FeedItem } from "../types";

interface ConfirmStepProps {
  feedItems: FeedItem[];
  feedTitle: string;
  sourceType: string;
  onConfirm: () => void;
  onChangeSource: () => void;
}

export const ConfirmStep = ({
  feedItems,
  feedTitle,
  sourceType,
  onConfirm,
  onChangeSource,
}: ConfirmStepProps) => {
  const itemsWithImages = feedItems.filter((item) => item.image);
  const itemsWithoutImages = feedItems.filter((item) => !item.image);
  const hasImageWarning = itemsWithoutImages.length > 0;

  const sourceLabels: Record<string, string> = {
    rss: "RSS Feed",
    sitemap: "Sitemap",
    html: "Webpage",
    url: "URL",
  };

  return (
    <div className="flex items-center justify-center min-h-[60vh] p-4">
      <Card className="w-full max-w-lg border-2 shadow-xl bg-card/95 backdrop-blur">
        <CardContent className="p-6 sm:p-8 space-y-6">
          {/* Success Header */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-2">
              <CheckCircle2 className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold">Content Loaded</h1>
            <p className="text-muted-foreground">
              Ready to generate Pinterest pins
            </p>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-3 rounded-lg bg-muted/50 border">
              <div className="text-2xl font-bold text-primary">
                {feedItems.length}
              </div>
              <div className="text-xs text-muted-foreground">Articles</div>
            </div>
            <div className="text-center p-3 rounded-lg bg-muted/50 border">
              <div className="flex items-center justify-center gap-1">
                <Image className="w-4 h-4 text-primary" />
                <span className="text-lg font-bold">{itemsWithImages.length}</span>
              </div>
              <div className="text-xs text-muted-foreground">With Images</div>
            </div>
            <div className="text-center p-3 rounded-lg bg-muted/50 border">
              <div className="text-sm font-medium text-foreground truncate">
                {sourceLabels[sourceType] || "URL"}
              </div>
              <div className="text-xs text-muted-foreground">Source</div>
            </div>
          </div>

          {/* Source Info */}
          {feedTitle && (
            <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
              <div className="text-xs text-muted-foreground mb-1">Source</div>
              <div className="font-medium text-sm truncate">{feedTitle}</div>
            </div>
          )}

          {/* Image Warning */}
          {hasImageWarning && (
            <div className="p-3 rounded-lg bg-muted/80 border border-muted-foreground/20 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              <div>
                <div className="text-sm font-medium">
                  {itemsWithoutImages.length} items missing images
                </div>
                <div className="text-xs text-muted-foreground">
                  You can add stock images or upload your own in the next steps.
                </div>
              </div>
            </div>
          )}

          {/* Article Preview List */}
          <div className="space-y-2">
            <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Articles Preview
            </div>
            <ScrollArea className="h-[180px]">
              <div className="space-y-2 pr-4">
                {feedItems.slice(0, 8).map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    {item.image ? (
                      <img
                        src={item.image}
                        alt=""
                        className="w-10 h-10 rounded object-cover flex-shrink-0 bg-muted"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded bg-muted flex items-center justify-center flex-shrink-0">
                        <FileText className="w-4 h-4 text-muted-foreground" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium line-clamp-1">
                        {item.title}
                      </div>
                      {item.description && (
                        <div className="text-xs text-muted-foreground line-clamp-1">
                          {item.description.replace(/<[^>]*>/g, '').substring(0, 80)}
                        </div>
                      )}
                    </div>
                    {item.image && (
                      <Badge variant="secondary" className="text-[10px] flex-shrink-0">
                        <Image className="w-2.5 h-2.5 mr-0.5" />
                      </Badge>
                    )}
                  </div>
                ))}
                {feedItems.length > 8 && (
                  <div className="text-xs text-center text-muted-foreground py-2">
                    +{feedItems.length - 8} more articles
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={onChangeSource}
              className="flex-1 gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Change Source
            </Button>
            <Button onClick={onConfirm} className="flex-1 gap-2">
              Continue
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
