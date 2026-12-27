import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Globe, Rss, FileSpreadsheet, Loader2, Sparkles, Upload, X, FileText, Map } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

type SourceType = "url" | "rss" | "csv" | "sitemap";

interface SourceStepProps {
  feedUrl: string;
  onFeedUrlChange: (url: string) => void;
  onFetch: () => void;
  isLoading: boolean;
  isPro?: boolean;
}

// Dynamic example URLs based on Pro status
const getExampleUrls = (isPro: boolean) => {
  if (isPro) {
    return [
      { name: "TechCrunch RSS", url: "https://techcrunch.com/feed/" },
      { name: "CSS-Tricks RSS", url: "https://css-tricks.com/feed/" },
      { name: "Smashing Mag RSS", url: "https://www.smashingmagazine.com/feed/" },
    ];
  }
  return [
    { name: "TechCrunch", url: "https://techcrunch.com/2024/01/15/example-article" },
    { name: "CSS-Tricks", url: "https://css-tricks.com/understanding-react-hooks/" },
    { name: "Smashing Mag", url: "https://www.smashingmagazine.com/2024/01/web-design-trends/" },
  ];
};

const SOURCE_OPTIONS = [
  {
    id: "url" as SourceType,
    icon: Globe,
    title: "Blog or Article",
    desc: "Paste any URL",
    pro: false,
  },
  {
    id: "rss" as SourceType,
    icon: Rss,
    title: "RSS Feed",
    desc: "Bulk generate",
    pro: true,
  },
  {
    id: "sitemap" as SourceType,
    icon: Map,
    title: "Sitemap",
    desc: "Auto-discover",
    pro: true,
  },
  {
    id: "csv" as SourceType,
    icon: FileSpreadsheet,
    title: "CSV Upload",
    desc: "Multiple URLs",
    pro: true,
  },
];

// Enhanced URL type detection with comprehensive patterns
const detectInputUrlType = (url: string): "article" | "rss" | "sitemap" => {
  const urlLower = url.toLowerCase();
  
  // RSS patterns (comprehensive)
  const rssPatterns = [
    '/feed', '/rss', '.rss', '/atom',
    'feeds.feedburner', '/rss.xml', 'feed.xml',
    '/feed/', '/feeds/', 'rss2.xml',
    '/index.xml', '.atom', '/atom.xml',
    '/rss20.xml', '/feed.rss', '/feedburner',
    'feedly.com', '/syndication'
  ];
  
  if (rssPatterns.some(pattern => urlLower.includes(pattern))) {
    return "rss";
  }
  
  // Sitemap patterns
  const sitemapPatterns = [
    'sitemap', 'site-map', 'sitemap.xml',
    'sitemap_index', 'post-sitemap', 'page-sitemap',
    'sitemapindex', 'sitemap-index'
  ];
  
  if (sitemapPatterns.some(pattern => urlLower.includes(pattern))) {
    return "sitemap";
  }
  
  // Check for .xml extension without sitemap (likely RSS)
  if (urlLower.endsWith('.xml') && !urlLower.includes('sitemap')) {
    return "rss";
  }
  
  return "article";
};

export const SourceStep = ({
  feedUrl,
  onFeedUrlChange,
  onFetch,
  isLoading,
  isPro = false,
}: SourceStepProps) => {
  const [selectedSource, setSelectedSource] = useState<SourceType>("url");
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [csvUrls, setCsvUrls] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSourceSelect = (source: SourceType) => {
    if (source !== "url" && !isPro) {
      toast({
        title: "Pro Feature",
        description: `${source === "rss" ? "RSS Feed" : "CSV Upload"} is a Pro feature. Upgrade to unlock bulk generation.`,
        variant: "destructive",
      });
      return;
    }
    setSelectedSource(source);
    // Clear CSV state when switching away
    if (source !== "csv") {
      setCsvFile(null);
      setCsvUrls([]);
    }
  };

  // CSV file upload handler
  const handleCsvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setCsvFile(file);
    
    try {
      const text = await file.text();
      const lines = text.split('\n');
      const urls: string[] = [];
      
      for (const line of lines) {
        // Extract URLs from each line (handle CSV with headers, commas, etc.)
        const urlMatch = line.match(/https?:\/\/[^\s,;"']+/);
        if (urlMatch) {
          const cleanUrl = urlMatch[0].trim().replace(/[,;"']$/, '');
          if (cleanUrl) urls.push(cleanUrl);
        }
      }
      
      if (urls.length === 0) {
        toast({
          title: "No URLs Found",
          description: "Could not find any valid URLs in the CSV file. Make sure URLs start with http:// or https://",
          variant: "destructive",
        });
        return;
      }
      
      setCsvUrls(urls);
      onFeedUrlChange(urls.join('\n'));
      
      toast({
        title: "CSV Parsed",
        description: `Found ${urls.length} URLs ready for processing.`,
      });
    } catch (error) {
      toast({
        title: "Parse Error",
        description: "Failed to parse CSV file. Please check the format.",
        variant: "destructive",
      });
    }
  };

  const clearCsvFile = () => {
    setCsvFile(null);
    setCsvUrls([]);
    onFeedUrlChange("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleFetch = () => {
    if (!feedUrl.trim() && selectedSource !== "csv") return;
    if (selectedSource === "csv" && csvUrls.length === 0) {
      toast({
        title: "No URLs",
        description: "Please upload a CSV file with URLs first.",
        variant: "destructive",
      });
      return;
    }
    
    // Per-tab input type validation
    if (feedUrl.trim() && selectedSource !== "csv") {
      const detectedType = detectInputUrlType(feedUrl);
      
      // Blog tab: reject RSS/Sitemap URLs
      if (selectedSource === "url") {
        if (detectedType === "rss") {
          toast({
            title: "RSS Feed Detected",
            description: isPro 
              ? "This looks like an RSS feed. Please switch to the RSS tab to process it."
              : "RSS feeds are a Pro feature. Please enter a single blog article URL, or upgrade to Pro.",
            variant: "destructive",
          });
          return;
        }
        if (detectedType === "sitemap") {
          toast({
            title: "Sitemap Detected",
            description: isPro
              ? "This looks like a sitemap. Please switch to the Sitemap tab to process it."
              : "Sitemaps are a Pro feature. Please enter a single blog article URL, or upgrade to Pro.",
            variant: "destructive",
          });
          return;
        }
      }
      
      // RSS tab: reject sitemap and article URLs
      if (selectedSource === "rss") {
        if (detectedType === "sitemap") {
          toast({
            title: "Sitemap Detected",
            description: "This looks like a sitemap URL. Please switch to the Sitemap tab.",
            variant: "destructive",
          });
          return;
        }
        if (detectedType === "article") {
          toast({
            title: "Article URL Detected",
            description: "This looks like a blog article, not an RSS feed. Try adding /feed or /rss to the URL, or switch to the Blog tab.",
            variant: "destructive",
          });
          return;
        }
      }
      
      // Sitemap tab: reject RSS and article URLs
      if (selectedSource === "sitemap") {
        if (detectedType === "rss") {
          toast({
            title: "RSS Feed Detected",
            description: "This looks like an RSS feed, not a sitemap. Please switch to the RSS tab.",
            variant: "destructive",
          });
          return;
        }
        if (detectedType === "article") {
          toast({
            title: "Article URL Detected",
            description: "This looks like a blog article, not a sitemap. Try the Blog tab, or enter a URL like example.com/sitemap.xml.",
            variant: "destructive",
          });
          return;
        }
      }
    }
    
    onFetch();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && feedUrl.trim()) {
      handleFetch();
    }
  };

  const exampleUrls = getExampleUrls(isPro);

  return (
    <div className="flex items-center justify-center min-h-[60vh] p-4">
      <Card className="w-full max-w-lg border-2 shadow-xl bg-card/95 backdrop-blur">
        <CardContent className="p-6 sm:p-8 space-y-6">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-2">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold">Create Pinterest Pins</h1>
            <p className="text-muted-foreground">
              Choose your content source to get started
            </p>
          </div>

          {/* Source Type Selection */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {SOURCE_OPTIONS.map((source) => {
              const Icon = source.icon;
              const isSelected = selectedSource === source.id;
              const isDisabled = source.pro && !isPro;

              return (
                <button
                  key={source.id}
                  onClick={() => handleSourceSelect(source.id)}
                  className={cn(
                    "relative flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all text-center",
                    isSelected
                      ? "border-primary bg-primary/10"
                      : "border-muted hover:border-primary/30 hover:bg-muted/50",
                    isDisabled && "opacity-50 cursor-not-allowed"
                  )}
                >
                  {source.pro && (
                    <Badge
                      variant="secondary"
                      className="absolute -top-2 -right-2 text-[10px] px-1.5 py-0 bg-accent text-accent-foreground"
                    >
                      Pro
                    </Badge>
                  )}
                  <Icon
                    className={cn(
                      "w-5 h-5",
                      isSelected ? "text-primary" : "text-muted-foreground"
                    )}
                  />
                  <span className="text-xs font-medium">{source.title}</span>
                  <span className="text-[10px] text-muted-foreground">
                    {source.desc}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Input Section - Dynamic based on source type */}
          <div className="space-y-3">
            {selectedSource === "csv" ? (
              // CSV Upload Mode
              <div className="space-y-3">
                <label className="text-sm font-medium">Upload CSV File</label>
                
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv,.txt"
                  onChange={handleCsvUpload}
                  className="hidden"
                />
                
                {csvFile ? (
                  <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                    <FileText className="w-8 h-8 text-primary" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{csvFile.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {csvUrls.length} URLs found
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={clearCsvFile}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <Button
                    variant="outline"
                    className="w-full h-24 border-dashed flex flex-col gap-2"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload className="w-6 h-6 text-muted-foreground" />
                    <span className="text-sm">Click to upload CSV</span>
                    <span className="text-xs text-muted-foreground">
                      One URL per line or column
                    </span>
                  </Button>
                )}
                
                <p className="text-xs text-muted-foreground">
                  Upload a CSV file with blog article URLs. Max 20 URLs per batch.
                </p>
              </div>
            ) : selectedSource === "sitemap" ? (
              // Sitemap Input Mode
              <>
                <label className="text-sm font-medium">Sitemap URL</label>
                <Input
                  placeholder="https://example.com/sitemap.xml"
                  value={feedUrl}
                  onChange={(e) => onFeedUrlChange(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="h-12 text-base"
                />
                <p className="text-xs text-muted-foreground">
                  Enter a sitemap URL to auto-discover and generate pins from all pages.
                </p>
              </>
            ) : (
              // URL/RSS Input Mode
              <>
                <label className="text-sm font-medium">
                  {selectedSource === "rss" ? "RSS Feed URL" : "Blog Article URL"}
                </label>
                <Input
                  placeholder={
                    selectedSource === "rss"
                      ? "https://example.com/feed/"
                      : "https://example.com/blog-post"
                  }
                  value={feedUrl}
                  onChange={(e) => onFeedUrlChange(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="h-12 text-base"
                />
                <p className="text-xs text-muted-foreground">
                  {selectedSource === "rss" 
                    ? "Enter an RSS feed URL to generate pins from multiple articles."
                    : "We'll extract title, images, and content automatically."
                  }
                </p>
              </>
            )}
          </div>

          {/* Fetch Button */}
          <Button
            onClick={handleFetch}
            disabled={isLoading || (selectedSource !== "csv" && !feedUrl.trim()) || (selectedSource === "csv" && csvUrls.length === 0)}
            className="w-full h-12 text-base font-semibold gap-2"
            size="lg"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Fetching Content...
              </>
            ) : (
              <>
                <Globe className="w-4 h-4" />
                {selectedSource === "csv" ? `Process ${csvUrls.length} URLs` : "Fetch Content"}
              </>
            )}
          </Button>

          {/* Example URLs - Only show for URL/RSS mode */}
          {selectedSource !== "csv" && (
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-2">
                Try an example{!isPro && selectedSource === "url" ? " (single articles for free users)" : ""}:
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {exampleUrls.map((example) => (
                  <button
                    key={example.name}
                    onClick={() => onFeedUrlChange(example.url)}
                    className="text-xs text-primary hover:text-primary/80 hover:underline transition-colors"
                  >
                    {example.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
