import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Globe, 
  Rss, 
  FileSpreadsheet, 
  ExternalLink,
  Sparkles,
  ArrowRight 
} from "lucide-react";

interface EmptyStateProps {
  onTryExample: (url: string) => void;
}

const EXAMPLE_URLS = [
  { 
    label: "TechCrunch", 
    url: "https://techcrunch.com/feed/",
    type: "RSS Feed"
  },
  { 
    label: "CSS-Tricks", 
    url: "https://css-tricks.com/feed/",
    type: "RSS Feed"
  },
  { 
    label: "Smashing Magazine", 
    url: "https://www.smashingmagazine.com/feed/",
    type: "RSS Feed"
  },
];

export const EmptyState = ({ onTryExample }: EmptyStateProps) => {
  return (
    <Card className="p-8 bg-card/80 backdrop-blur-sm border shadow-lg max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-primary/20">
          <Sparkles className="w-8 h-8 text-primary" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Create Your First Pinterest Pins</h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          Generate beautiful, SEO-optimized Pinterest pins from your blog posts, RSS feeds, or any URL.
        </p>
      </div>

      {/* Content Sources */}
      <div className="mb-8">
        <h3 className="text-sm font-medium text-muted-foreground mb-4 text-center">
          Choose how you want to generate pins:
        </h3>
        <div className="grid gap-3">
          <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/30 border hover:border-primary/30 transition-colors">
            <div className="p-2 rounded-lg bg-primary/10">
              <Globe className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="font-medium">Blog or Article URL</p>
              <p className="text-sm text-muted-foreground">Paste any blog post URL to extract content</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/30 border hover:border-primary/30 transition-colors">
            <div className="p-2 rounded-lg bg-primary/10">
              <Rss className="w-5 h-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="font-medium">RSS Feed</p>
              <p className="text-sm text-muted-foreground">Connect your blog's RSS to bulk generate pins</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/30 border hover:border-primary/30 transition-colors opacity-60">
            <div className="p-2 rounded-lg bg-muted">
              <FileSpreadsheet className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <p className="font-medium">CSV Upload</p>
              <p className="text-sm text-muted-foreground">Upload multiple URLs at once (Pro feature)</p>
            </div>
            <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">Pro</span>
          </div>
        </div>
      </div>

      {/* Example URLs */}
      <div>
        <h3 className="text-sm font-medium text-muted-foreground mb-3 text-center">
          Try with example feeds:
        </h3>
        <div className="flex flex-wrap justify-center gap-2">
          {EXAMPLE_URLS.map((example) => (
            <Button
              key={example.url}
              variant="outline"
              size="sm"
              onClick={() => onTryExample(example.url)}
              className="gap-2"
            >
              <ExternalLink className="w-3 h-3" />
              {example.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Help Text */}
      <div className="mt-8 pt-6 border-t text-center">
        <p className="text-sm text-muted-foreground">
          Paste your URL in the input above and click <strong>Fetch Content</strong> to get started
        </p>
      </div>
    </Card>
  );
};
