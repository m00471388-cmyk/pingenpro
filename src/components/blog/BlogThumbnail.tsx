import { useSiteSettings } from "@/hooks/useSEO";

interface BlogThumbnailProps {
  title: string;
  category: string;
  featuredImage?: string | null;
  className?: string;
}

// Generate a consistent color based on category
const getCategoryColor = (category: string): { bg: string; accent: string } => {
  const colors = [
    { bg: "from-rose-500 to-pink-600", accent: "bg-rose-400" },
    { bg: "from-violet-500 to-purple-600", accent: "bg-violet-400" },
    { bg: "from-blue-500 to-indigo-600", accent: "bg-blue-400" },
    { bg: "from-emerald-500 to-teal-600", accent: "bg-emerald-400" },
    { bg: "from-amber-500 to-orange-600", accent: "bg-amber-400" },
    { bg: "from-cyan-500 to-sky-600", accent: "bg-cyan-400" },
  ];
  
  let hash = 0;
  for (let i = 0; i < category.length; i++) {
    hash = category.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  return colors[Math.abs(hash) % colors.length];
};

export const BlogThumbnail = ({ title, category, featuredImage, className = "" }: BlogThumbnailProps) => {
  const { data: siteSettings } = useSiteSettings();
  const siteName = siteSettings?.branding?.site_name || "PinGen";
  const logoUrl = siteSettings?.branding?.logo_url;
  const categoryColor = getCategoryColor(category);

  const hasRealImage = featuredImage && !featuredImage.includes('placeholder');

  if (hasRealImage) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img
          src={featuredImage}
          alt={title}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
            (e.target as HTMLImageElement).nextElementSibling?.classList.remove("hidden");
          }}
        />
        {/* Logo overlay */}
        <div className="absolute bottom-3 left-3 flex items-center gap-2 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-lg">
          {logoUrl ? (
            <img src={logoUrl} alt={siteName} className="h-5 w-5 object-contain" />
          ) : (
            <div className="h-5 w-5 rounded bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-[10px] font-bold text-white">P</span>
            </div>
          )}
          <span className="text-xs font-semibold text-foreground">{siteName}</span>
        </div>
      </div>
    );
  }

  // Generated branded thumbnail
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${categoryColor.bg} ${className}`}>
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-white rounded-full blur-3xl translate-x-1/4 translate-y-1/4" />
      </div>
      
      {/* Content */}
      <div className="relative h-full flex flex-col justify-between p-5">
        {/* Category tag */}
        <div className="flex justify-between items-start">
          <span className={`${categoryColor.accent} text-white text-xs font-medium px-2.5 py-1 rounded-full`}>
            {category}
          </span>
        </div>
        
        {/* Title preview */}
        <div className="flex-1 flex items-center justify-center px-2">
          <h3 className="text-white text-center font-bold text-lg leading-tight line-clamp-3 drop-shadow-lg">
            {title}
          </h3>
        </div>
        
        {/* Logo branding */}
        <div className="flex items-center justify-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full self-center">
          {logoUrl ? (
            <img src={logoUrl} alt={siteName} className="h-5 w-5 object-contain brightness-0 invert" />
          ) : (
            <div className="h-5 w-5 rounded bg-white flex items-center justify-center">
              <span className="text-[10px] font-bold bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">P</span>
            </div>
          )}
          <span className="text-white text-sm font-semibold">{siteName}</span>
        </div>
      </div>
    </div>
  );
};

export default BlogThumbnail;
