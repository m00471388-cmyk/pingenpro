import { FileText, ShoppingBag, Package, Quote, Lightbulb, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type PinType = "blog" | "affiliate" | "product" | "quote" | "tips";

interface PinTypeSelectorProps {
  selectedType: PinType;
  onTypeChange: (type: PinType) => void;
  detectedType?: PinType;
}

const PIN_TYPES = [
  { 
    id: "blog" as PinType, 
    name: "Blog Post", 
    icon: FileText, 
    desc: "Article or tutorial",
    titleFormula: "How to...",
    cta: "Read More"
  },
  { 
    id: "affiliate" as PinType, 
    name: "Affiliate", 
    icon: ShoppingBag, 
    desc: "Product review",
    titleFormula: "Best/Top...",
    cta: "Check Price"
  },
  { 
    id: "product" as PinType, 
    name: "Product", 
    icon: Package, 
    desc: "E-commerce item",
    titleFormula: "Product + Benefit",
    cta: "Shop Now"
  },
  { 
    id: "quote" as PinType, 
    name: "Quote", 
    icon: Quote, 
    desc: "Inspirational",
    titleFormula: "Short quote",
    cta: "Save"
  },
  { 
    id: "tips" as PinType, 
    name: "Ideas & Tips", 
    icon: Lightbulb, 
    desc: "How-to list",
    titleFormula: "X Ways to...",
    cta: "Learn More"
  },
];

export const PinTypeSelector = ({ selectedType, onTypeChange, detectedType }: PinTypeSelectorProps) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium">Pin Type</h3>
        {detectedType && (
          <span className="text-xs text-muted-foreground">
            Auto-detected: <span className="text-primary font-medium">{PIN_TYPES.find(t => t.id === detectedType)?.name}</span>
          </span>
        )}
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {PIN_TYPES.map((type) => {
          const Icon = type.icon;
          const isSelected = selectedType === type.id;
          const isDetected = detectedType === type.id;
          
          return (
            <button
              key={type.id}
              onClick={() => onTypeChange(type.id)}
              className={cn(
                "relative flex flex-col items-center gap-1.5 p-3 rounded-lg border transition-all text-center",
                isSelected 
                  ? "border-primary bg-primary/10 text-foreground" 
                  : "border-muted hover:border-primary/30 hover:bg-muted/50"
              )}
            >
              {isDetected && !isSelected && (
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-white rounded-full" />
                </div>
              )}
              {isSelected && (
                <CheckCircle2 className="absolute -top-1 -right-1 w-4 h-4 text-primary" />
              )}
              <Icon className={cn(
                "w-5 h-5",
                isSelected ? "text-primary" : "text-muted-foreground"
              )} />
              <span className="text-xs font-medium">{type.name}</span>
            </button>
          );
        })}
      </div>
      
      {/* Selected type details */}
      <div className="text-xs text-muted-foreground bg-muted/30 rounded-lg p-2 flex items-center justify-between">
        <span>{PIN_TYPES.find(t => t.id === selectedType)?.desc}</span>
        <span className="text-primary">CTA: "{PIN_TYPES.find(t => t.id === selectedType)?.cta}"</span>
      </div>
    </div>
  );
};

// Enhanced content metadata for pin type detection
interface ContentMetadata {
  title?: string;
  hasPrice?: boolean;
  hasProductSchema?: boolean;
  hasAffiliateLinks?: boolean;
  hasBulletPoints?: boolean;
  hasQuotes?: boolean;
}

// E-commerce domain patterns for product detection
const ECOMMERCE_DOMAINS = [
  // Major international platforms
  'amazon.', 'amzn.', 'amazon.in', 'amazon.co.uk', 'amazon.de', 'amazon.fr',
  'ebay.', 'etsy.', 'alibaba.', 'aliexpress.',
  'walmart.', 'target.', 'bestbuy.', 'costco.',
  
  // Shopify indicators
  '.myshopify.com', 'shopify.com/products', 'shop.app',
  
  // Indian e-commerce
  'flipkart.', 'myntra.', 'ajio.', 'snapdeal.', 'meesho.',
  'nykaa.', 'tatacliq.', 'jiomart.', 'paytmmall.', 'bigbasket.',
  
  // Fashion/Lifestyle
  'zara.', 'hm.', 'uniqlo.', 'asos.', 'shein.', 'nordstrom.',
  'macys.', 'gap.', 'forever21.', 'fashionnova.',
  
  // Electronics
  'newegg.', 'bhphotovideo.', 'adorama.',
  
  // Other platforms
  'gumroad.com', 'shopee.', 'lazada.', 'rakuten.',
  'wayfair.', 'overstock.', 'homedepot.', 'lowes.',
];

// Auto-detect pin type from URL or content
export const detectPinType = (url: string, content?: ContentMetadata): PinType => {
  const urlLower = url.toLowerCase();
  
  // Try to extract hostname for domain-based detection
  let hostname = '';
  try {
    hostname = new URL(url).hostname.toLowerCase();
  } catch {
    hostname = urlLower;
  }
  
  // E-commerce domain detection (HIGHEST PRIORITY)
  for (const domain of ECOMMERCE_DOMAINS) {
    if (hostname.includes(domain) || urlLower.includes(domain)) {
      return 'product';
    }
  }
  
  // Shopify store detection patterns
  if (urlLower.includes('/products/') || urlLower.includes('/collections/') || 
      urlLower.includes('/cart') || urlLower.includes('/checkout')) {
    return 'product';
  }
  
  // Product detection - URL patterns
  if (urlLower.includes('/product/') || urlLower.includes('/shop/') || 
      urlLower.includes('/item/') || urlLower.includes('/store/') ||
      urlLower.includes('/buy/') || urlLower.includes('/p/')) {
    return 'product';
  }
  
  // Affiliate detection - URL patterns
  if (urlLower.includes('amazon.') || urlLower.includes('amzn.') || 
      urlLower.includes('/dp/') || urlLower.includes('?tag=') || 
      urlLower.includes('affiliate') || urlLower.includes('/ref=') ||
      urlLower.includes('?ref=') || urlLower.includes('shareAsale') ||
      urlLower.includes('clickbank') || urlLower.includes('rakuten') ||
      urlLower.includes('commission') || urlLower.includes('partner')) {
    return 'affiliate';
  }
  
  // Quote detection - URL patterns
  if (urlLower.includes('/quote') || urlLower.includes('/inspiration') ||
      urlLower.includes('/motivat') || urlLower.includes('/wisdom')) {
    return 'quote';
  }
  
  // Tips/listicle detection - URL patterns
  if (urlLower.includes('/tips') || urlLower.includes('/ideas') ||
      urlLower.includes('/how-to') || urlLower.includes('/guide') ||
      urlLower.includes('/tutorial') || urlLower.includes('/ways-to') ||
      urlLower.includes('/steps') || urlLower.includes('/hacks')) {
    return 'tips';
  }
  
  // Content-based detection if metadata available
  if (content) {
    // Product/affiliate from schema or price
    if (content.hasProductSchema || content.hasPrice) {
      return 'product';
    }
    
    // Affiliate from link patterns
    if (content.hasAffiliateLinks) {
      return 'affiliate';
    }
    
    // Quote from content type
    if (content.hasQuotes) {
      return 'quote';
    }
    
    // Tips/listicle detection from title
    const titleLower = content.title?.toLowerCase() || '';
    if (/\d+\s+(ways|tips|ideas|things|steps|reasons|hacks|tricks|secrets|best|top)/i.test(titleLower)) {
      return 'tips';
    }
    
    // Check for how-to patterns
    if (/how\s+to|guide\s+to|tutorial|diy/i.test(titleLower)) {
      return 'tips';
    }
    
    // Bullet points suggest tips/list content
    if (content.hasBulletPoints) {
      return 'tips';
    }
  }
  
  // Default to blog
  return 'blog';
};
