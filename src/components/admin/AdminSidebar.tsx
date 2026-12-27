import { forwardRef } from "react";
import { useLocation } from "react-router-dom";
import { NavLink } from "@/components/NavLink";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import {
  LayoutDashboard,
  Users,
  CreditCard,
  FileText,
  Globe,
  ImageIcon,
  DollarSign,
  Link2,
  Palette,
  Settings,
  Shield,
  LogOut,
  Sparkles,
  ChevronLeft,
  Mail,
  Home,
  TrendingUp,
  Bell,
  Pin,
  Activity,
} from "lucide-react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { useSiteBranding } from "@/hooks/useSiteBranding";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const menuItems = {
  overview: [
    { title: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { title: "Users", href: "/admin/users", icon: Users },
    { title: "Subscriptions", href: "/admin/subscriptions", icon: CreditCard },
    { title: "Contact Messages", href: "/admin/contact-messages", icon: Mail, showBadge: true },
  ],
  content: [
    { title: "Homepage", href: "/admin/homepage", icon: Home },
    { title: "Pricing Page", href: "/admin/pricing", icon: DollarSign },
    { title: "Blog Posts", href: "/admin/blog", icon: FileText },
    { title: "SEO Settings", href: "/admin/seo", icon: Globe },
    { title: "SEO Generator", href: "/admin/seo-generator", icon: Globe },
    { title: "Image Generator", href: "/admin/image-generator", icon: ImageIcon },
    { title: "AI Settings", href: "/admin/ai-settings", icon: Sparkles },
  ],
  configuration: [
    { title: "Plans", href: "/admin/plans", icon: DollarSign },
    { title: "Feature Flags", href: "/admin/feature-flags", icon: Shield },
    { title: "Referrals", href: "/admin/referrals", icon: Users },
    { title: "API Keys", href: "/admin/api-keys", icon: Link2 },
    { title: "Footer Links", href: "/admin/footer", icon: Link2 },
    { title: "Pinterest", href: "/admin/pinterest", icon: Pin },
    { title: "API Monitoring", href: "/admin/api-monitoring", icon: Activity },
    { title: "Appearance", href: "/admin/appearance", icon: Palette },
    { title: "Settings", href: "/admin/settings", icon: Settings },
    { title: "Admin Setup", href: "/admin/setup", icon: Shield },
  ],
};

const AdminSidebarComponent = forwardRef<HTMLDivElement, Record<string, never>>((_, ref) => {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();
  const { signOut, user } = useAuth();
  const { siteName } = useSiteBranding();

  // Fetch unread message count
  const { data: unreadCount } = useQuery({
    queryKey: ["contact-messages-unread-count"],
    queryFn: async () => {
      const { count, error } = await supabase
        .from("contact_messages")
        .select("*", { count: "exact", head: true })
        .eq("is_read", false);

      if (error) return 0;
      return count || 0;
    },
    staleTime: 30 * 1000,
  });

  const isActive = (path: string) => {
    if (path === "/admin") {
      return location.pathname === "/admin";
    }
    return location.pathname.startsWith(path);
  };

  const handleSignOut = async () => {
    await signOut();
    window.location.href = "/auth";
  };

  const renderMenuItem = (item: typeof menuItems.overview[0]) => (
    <SidebarMenuItem key={item.href}>
      <SidebarMenuButton asChild isActive={isActive(item.href)}>
        <NavLink
          to={item.href}
          end={item.href === "/admin"}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200"
          activeClassName="bg-primary text-primary-foreground font-medium shadow-md"
        >
          <item.icon className="h-4 w-4 flex-shrink-0" />
          {!collapsed && (
            <>
              <span className="flex-grow text-sm">{item.title}</span>
              {item.showBadge && unreadCount && unreadCount > 0 && (
                <Badge variant="destructive" className="h-5 min-w-5 flex items-center justify-center text-xs">
                  {unreadCount > 99 ? "99+" : unreadCount}
                </Badge>
              )}
            </>
          )}
        </NavLink>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );

  return (
    <Sidebar collapsible="icon" className="border-r border-border bg-card">
      {/* Profile Section */}
      <SidebarHeader className="p-4 pb-2">
        <div className={`flex items-center gap-3 p-3 rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-primary/10 ${collapsed ? "justify-center" : ""}`}>
          <Avatar className="h-10 w-10 ring-2 ring-primary/20 ring-offset-2 ring-offset-card">
            <AvatarImage src="" />
            <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-primary-foreground font-bold text-sm">
              {user?.email?.slice(0, 2).toUpperCase() || "AD"}
            </AvatarFallback>
          </Avatar>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate text-foreground">
                Admin
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {user?.email || "admin@example.com"}
              </p>
            </div>
          )}
        </div>
      </SidebarHeader>

      {/* Brand */}
      {!collapsed && (
        <div className="px-4 py-2">
          <a href="/" className="flex items-center gap-2.5 group">
            <BrandIcon size="sm" />
            <div className="flex flex-col">
              <span className="font-bold text-sm text-foreground tracking-tight">
                {siteName}
              </span>
              <span className="text-[10px] text-muted-foreground font-medium tracking-wider uppercase">
                Admin Panel
              </span>
            </div>
          </a>
        </div>
      )}

      <Separator className="my-2 mx-4" />

      <SidebarContent className="px-2">
        {/* Overview Section */}
        <SidebarGroup>
          <SidebarGroupLabel className="text-[10px] font-bold text-muted-foreground/80 uppercase tracking-widest px-3 mb-1">
            {!collapsed && "Overview"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-0.5">
              {menuItems.overview.map(renderMenuItem)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Content Section */}
        <SidebarGroup className="mt-4">
          <SidebarGroupLabel className="text-[10px] font-bold text-muted-foreground/80 uppercase tracking-widest px-3 mb-1">
            {!collapsed && "Content"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-0.5">
              {menuItems.content.map(renderMenuItem)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Configuration Section */}
        <SidebarGroup className="mt-4">
          <SidebarGroupLabel className="text-[10px] font-bold text-muted-foreground/80 uppercase tracking-widest px-3 mb-1">
            {!collapsed && "Settings"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-0.5">
              {menuItems.configuration.map(renderMenuItem)}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3">
        <div className="space-y-1">
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-xl"
            onClick={() => window.location.href = "/"}
          >
            <ChevronLeft className="h-4 w-4 mr-2" />
            {!collapsed && "Back to Site"}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10 rounded-xl"
            onClick={handleSignOut}
          >
            <LogOut className="h-4 w-4 mr-2" />
            {!collapsed && "Sign Out"}
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
});

AdminSidebarComponent.displayName = "AdminSidebar";

export const AdminSidebar = AdminSidebarComponent;
export default AdminSidebar;
