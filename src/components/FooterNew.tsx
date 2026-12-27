import { useQuery } from "@tanstack/react-query";
import { 
  Code,
  Twitter, 
  Instagram, 
  Youtube, 
  Linkedin,
  Layers,
  Sparkles,
  CreditCard,
  Building2,
  Mail,
  Shield,
  FileCheck,
  BookOpen,
  Wand2,
  HelpCircle,
  Home,
  Settings,
  Info,
  ExternalLink,
  Users
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useSiteBranding } from "@/hooks/useSiteBranding";
import { BrandIcon } from "@/components/ui/BrandIcon";

// Icon map for dynamic rendering
const iconMap: Record<string, React.ElementType> = {
  Code,
  Sparkles,
  CreditCard,
  Layers,
  Wand2,
  Building2,
  Mail,
  BookOpen,
  Shield,
  FileCheck,
  Users,
  Home,
  Settings,
  HelpCircle,
  Info,
  ExternalLink,
  Twitter,
  Instagram,
  Youtube,
  Linkedin,
  Type: Mail, // Map Type to Mail as fallback
  FileText: BookOpen, // Map FileText to BookOpen as fallback
  Hash: Sparkles, // Map Hash to Sparkles as fallback
  Image: Layers, // Map Image to Layers as fallback
  Calendar: CreditCard, // Map Calendar to CreditCard as fallback
  Rss: ExternalLink, // Map Rss to ExternalLink as fallback
  Grid3X3: Layers, // Map Grid3X3 to Layers as fallback
};

interface FooterLink {
  id: string;
  category: string;
  label: string;
  href: string;
  icon_name: string | null;
  sort_order: number;
  is_active: boolean;
}

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

const FooterNew = () => {
  const { siteName, logoUrl } = useSiteBranding();
  // Fetch footer links from database
  const { data: footerLinks } = useQuery({
    queryKey: ["footer-links"],
    queryFn: async (): Promise<FooterLink[]> => {
      const { data, error } = await supabase
        .from("footer_links")
        .select("*")
        .eq("is_active", true)
        .order("sort_order");

      if (error) throw error;
      return data || [];
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // Group links by category
  const groupedLinks = footerLinks?.reduce((acc, link) => {
    if (!acc[link.category]) acc[link.category] = [];
    acc[link.category].push(link);
    return acc;
  }, {} as Record<string, FooterLink[]>) || {};

  const categoryOrder = ["product", "resources", "company", "legal"];
  const categoryTitles: Record<string, string> = {
    product: "Product",
    resources: "Free Tools",
    company: "Company", 
    legal: "Legal",
  };

  return (
    <footer className="bg-foreground text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Logo & Description - Takes more space */}
          <div className="lg:col-span-4">
            <a href="/" className="flex items-center gap-3 mb-5">
              {logoUrl ? (
                <img src={logoUrl} alt={siteName} className="h-12 w-auto object-contain" />
              ) : (
                <>
                  <BrandIcon size="md" className="w-12 h-12 rounded-2xl" />
                  <div>
                    <span className="font-bold text-2xl text-white block leading-tight">{siteName.split(" ")[0] || "PinGen"}</span>
                    <span className="text-xs text-white/50 uppercase tracking-wider">{siteName.split(" ").slice(1).join(" ") || "Pro Studio"}</span>
                  </div>
                </>
              )}
            </a>
            <p className="text-white/60 mb-6 leading-relaxed max-w-sm">
              The #1 AI-powered Pinterest pin generator and scheduler. Create stunning pins, write SEO-optimized titles, and grow your Pinterest traffic 10x faster.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Grid */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {categoryOrder.map((category) => {
              const links = groupedLinks[category];
              if (!links?.length) return null;

              return (
                <div key={category}>
                  <h4 className="font-semibold text-white mb-5 text-sm uppercase tracking-wider">
                    {categoryTitles[category] || category}
                  </h4>
                  <ul className="space-y-3">
                    {links.map((link) => {
                      const IconComponent = link.icon_name ? iconMap[link.icon_name] : null;
                      
                      return (
                        <li key={link.id}>
                          <a
                            href={link.href}
                            className="flex items-center gap-2 text-white/60 hover:text-white transition-colors group"
                          >
                            {IconComponent && (
                              <IconComponent className="w-4 h-4 text-white/40 group-hover:text-primary transition-colors" />
                            )}
                            <span className="text-sm">{link.label}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">
              © {new Date().getFullYear()} {siteName}. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-white/40 text-sm">
              <span>Made with</span>
              <span className="text-primary">❤️</span>
              <span>for Pinterest creators worldwide</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterNew;
