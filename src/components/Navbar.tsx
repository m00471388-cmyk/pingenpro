import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Menu, X, Sparkles, Layers, CreditCard, BookOpen, ArrowRight, User, Settings, LogOut, Shield, Wand2, Calendar, Palette, ChevronDown, Type, FileText, Hash, ImageIcon, Calculator, Search, FolderOpen, History, Lock, Coins } from "lucide-react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { useAuth } from "@/contexts/AuthContext";
import AuthModal from "@/components/auth/AuthModal";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useSiteBranding } from "@/hooks/useSiteBranding";
import { toast } from "@/hooks/use-toast";
import { useSubscription } from "@/hooks/useSubscription";
import { useCredits } from "@/hooks/useCredits";
import AnnouncementBar from "@/components/AnnouncementBar";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<"login" | "signup">("login");
  const { user, signOut, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const { siteName, logoUrl } = useSiteBranding();
  const { isPro } = useSubscription();
  const { creditsRemaining, isUnlimited, loading: creditsLoading } = useCredits();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: "Features", href: "/features", icon: Layers },
    { label: "Templates", href: "/templates", icon: Palette },
    { label: "Pricing", href: "/pricing", icon: CreditCard },
    { label: "Blog", href: "/blog", icon: BookOpen },
  ];

  const freeTools = [
    { label: "Keyword Research", href: "/keyword-research", icon: Search },
    { label: "Title Generator", href: "/pinterest-title-generator", icon: Type },
    { label: "Description Generator", href: "/pinterest-description-generator", icon: FileText },
    { label: "Hashtag Generator", href: "/pinterest-hashtag-generator", icon: Hash },
    { label: "Image Size Checker", href: "/pinterest-image-size-checker", icon: ImageIcon },
    { label: "Character Counter", href: "/pinterest-character-counter", icon: Calculator },
  ];

  const openAuthModal = (tab: "login" | "signup") => {
    setAuthModalTab(tab);
    setAuthModalOpen(true);
  };

  const handleSignOut = async () => {
    await signOut();
    toast({ title: "Signed out", description: "You've been successfully logged out." });
    window.location.href = "/auth";
  };

  const getUserInitials = () => {
    if (!user) return "U";
    const name = user.user_metadata?.full_name || user.email || "";
    const parts = name.split(" ");
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50">
        <AnnouncementBar />
        <header
          className={`transition-all duration-500 ${
            isScrolled
              ? "bg-white shadow-md border-b border-border/50"
              : "bg-white border-b border-border/30"
          }`}
        >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20 py-2">
            {/* Premium Logo */}
            <a href="/" className="flex items-center gap-2.5 group pl-1">
              {logoUrl ? (
                <img src={logoUrl} alt={siteName} className="h-9 w-auto md:h-10 object-contain" />
              ) : (
                <>
                  <BrandIcon size="md" className="group-hover:shadow-primary/40 group-hover:scale-105 transition-all duration-300" />
                  <div className="flex flex-col">
                    <span className="font-bold text-base md:text-lg text-foreground tracking-tight group-hover:text-primary transition-colors duration-300">
                      {siteName.split(" ")[0] || "PinGen"}
                    </span>
                    <span className="text-[9px] md:text-[10px] text-muted-foreground font-medium tracking-widest uppercase -mt-0.5">
                      {siteName.split(" ").slice(1).join(" ") || "Pro Studio"}
                    </span>
                  </div>
                </>
              )}
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {!user && (
                <a
                  href="/features"
                  className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-all duration-300 font-medium group"
                >
                  <Layers className="w-4 h-4 text-primary/70 group-hover:text-primary transition-colors duration-300" />
                  <span>Features</span>
                  <div className="absolute bottom-1 left-4 right-4 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full" />
                </a>
              )}

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-all duration-300 font-medium group">
                    <Wand2 className="w-4 h-4 text-primary/70 group-hover:text-primary transition-colors duration-300" />
                    <span>Free Tools</span>
                    <ChevronDown className="w-4 h-4 transition-transform duration-200" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 bg-background border shadow-lg z-[60]" align="start">
                  {freeTools.map((tool) => (
                    <DropdownMenuItem key={tool.href} asChild>
                      <Link to={tool.href} className="flex items-center gap-2 cursor-pointer">
                        <tool.icon className="w-4 h-4 text-primary" />
                        {tool.label}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <a
                href="/templates"
                className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-all duration-300 font-medium group"
              >
                <Palette className="w-4 h-4 text-primary/70 group-hover:text-primary transition-colors duration-300" />
                <span>Templates</span>
                <div className="absolute bottom-1 left-4 right-4 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full" />
              </a>

              {!user && (
                <>
                  <a
                    href="/pricing"
                    className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-all duration-300 font-medium group"
                  >
                    <CreditCard className="w-4 h-4 text-primary/70 group-hover:text-primary transition-colors duration-300" />
                    <span>Pricing</span>
                    <div className="absolute bottom-1 left-4 right-4 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full" />
                  </a>
                  <a
                    href="/blog"
                    className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-all duration-300 font-medium group"
                  >
                    <BookOpen className="w-4 h-4 text-primary/70 group-hover:text-primary transition-colors duration-300" />
                    <span>Blog</span>
                    <div className="absolute bottom-1 left-4 right-4 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full" />
                  </a>
                </>
              )}

              <a
                href="/generate"
                className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-all duration-300 font-medium group"
              >
                <Wand2 className="w-4 h-4 text-primary/70 group-hover:text-primary transition-colors duration-300" />
                <span>Generate</span>
                <div className="absolute bottom-1 left-4 right-4 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full" />
              </a>

              {user && (
                <>
                  {isPro ? (
                    <a
                      href="/scheduled"
                      className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-all duration-300 font-medium group"
                    >
                      <Calendar className="w-4 h-4 text-primary/70 group-hover:text-primary transition-colors duration-300" />
                      <span>Schedule</span>
                      <div className="absolute bottom-1 left-4 right-4 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full" />
                    </a>
                  ) : (
                    <button
                      onClick={() => {
                        toast({ title: "Pro Feature", description: "Scheduling is a Pro feature. Upgrade to unlock!" });
                        navigate("/pricing");
                      }}
                      className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-all duration-300 font-medium group"
                    >
                      <Calendar className="w-4 h-4 text-muted-foreground/50" />
                      <span>Schedule</span>
                      <Lock className="w-3.5 h-3.5 text-amber-500" />
                      <div className="absolute bottom-1 left-4 right-4 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full" />
                    </button>
                  )}
                  <a
                    href="/drafts"
                    className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-all duration-300 font-medium group"
                  >
                    <FolderOpen className="w-4 h-4 text-primary/70 group-hover:text-primary transition-colors duration-300" />
                    <span>Drafts</span>
                    <div className="absolute bottom-1 left-4 right-4 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full" />
                  </a>
                  <a
                    href="/history"
                    className="relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-all duration-300 font-medium group"
                  >
                    <History className="w-4 h-4 text-primary/70 group-hover:text-primary transition-colors duration-300" />
                    <span>History</span>
                    <div className="absolute bottom-1 left-4 right-4 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full" />
                  </a>
                </>
              )}
            </nav>

            {/* CTA Buttons / User Menu */}
            <div className="hidden md:flex items-center gap-3">
              {/* Credit Badge */}
              {user && !creditsLoading && !isUnlimited && (
                <Link
                  to="/profile"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold hover:bg-primary/20 transition-colors"
                >
                  <Coins className="w-3.5 h-3.5" />
                  {creditsRemaining}
                </Link>
              )}
              {loading ? (
                <div className="w-8 h-8 rounded-full bg-muted animate-pulse" />
              ) : user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                      <Avatar className="h-10 w-10 border-2 border-primary/20">
                        <AvatarImage src={user.user_metadata?.avatar_url} />
                        <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white font-semibold">
                          {getUserInitials()}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56 bg-background" align="end">
                    <div className="flex items-center gap-2 p-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user.user_metadata?.avatar_url} />
                        <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-xs">
                          {getUserInitials()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <p className="text-sm font-medium">{user.user_metadata?.full_name || "User"}</p>
                        <p className="text-xs text-muted-foreground truncate max-w-[160px]">{user.email}</p>
                      </div>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => window.location.href = "/profile"}>
                      <User className="mr-2 h-4 w-4" />
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => window.location.href = "/generate"}>
                      <Wand2 className="mr-2 h-4 w-4" />
                      Generate Pins
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => window.location.href = "/drafts"}>
                      <FolderOpen className="mr-2 h-4 w-4" />
                      My Drafts
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => window.location.href = "/history"}>
                      <History className="mr-2 h-4 w-4" />
                      Posting History
                    </DropdownMenuItem>
                    {isAdmin && (
                      <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => window.location.href = "/admin"}>
                          <Shield className="mr-2 h-4 w-4" />
                          Admin Dashboard
                        </DropdownMenuItem>
                      </>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleSignOut} className="text-destructive">
                      <LogOut className="mr-2 h-4 w-4" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <>
                  <button
                    onClick={() => openAuthModal("login")}
                    className="text-muted-foreground hover:text-foreground transition-colors font-medium px-4 py-2 rounded-lg hover:bg-muted"
                  >
                    Log in
                  </button>
                  <Button
                    onClick={() => openAuthModal("signup")}
                    className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-semibold px-6 rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-105 transition-all duration-300 group"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden relative p-3 rounded-xl hover:bg-secondary transition-all duration-300 border border-transparent hover:border-border overflow-hidden group"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              <div className="relative w-5 h-5">
                <span className={`absolute top-1 left-0 w-5 h-0.5 bg-foreground rounded-full transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
                <span className={`absolute top-2.5 left-0 w-5 h-0.5 bg-foreground rounded-full transition-all duration-300 ${mobileMenuOpen ? 'opacity-0 scale-0' : ''}`} />
                <span className={`absolute top-4 left-0 w-5 h-0.5 bg-foreground rounded-full transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
              </div>
            </button>
          </div>
        </div>
      </header>
      </div>

      {/* Mobile Slide-Out Sidebar */}
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[55] bg-black/50 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />
      {/* Sidebar Panel */}
      <div
        className={`fixed top-0 right-0 z-[60] h-full w-[280px] max-w-[85vw] bg-background border-l border-border shadow-2xl transition-transform duration-300 ease-out md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            <BrandIcon size="sm" />
            <span className="font-bold text-sm text-foreground">Menu</span>
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Sidebar Content */}
        <ScrollArea className="h-[calc(100%-65px)]">
          <nav className="flex flex-col p-4 space-y-1">
            {/* Main Nav Links */}
            {navLinks
              .filter((link) => {
                if (user) return !["Features", "Pricing", "Blog"].includes(link.label);
                return true;
              })
              .map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex items-center gap-3 text-foreground hover:text-primary font-medium py-3 px-3 rounded-xl hover:bg-primary/5 transition-all duration-200"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <link.icon className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-sm">{link.label}</span>
                </a>
              ))}

            {/* Free Tools Section */}
            <div className="my-2 border-t border-border/50" />
            <p className="text-xs text-muted-foreground px-3 py-1 font-semibold uppercase tracking-wider">Free Tools</p>
            {freeTools.map((tool) => (
              <Link
                key={tool.href}
                to={tool.href}
                className="flex items-center gap-3 text-foreground hover:text-primary font-medium py-2.5 px-3 rounded-xl hover:bg-primary/5 transition-all duration-200"
                onClick={() => setMobileMenuOpen(false)}
              >
                <div className="w-7 h-7 rounded-lg bg-accent/10 flex items-center justify-center">
                  <tool.icon className="w-3.5 h-3.5 text-accent" />
                </div>
                <span className="text-sm">{tool.label}</span>
              </Link>
            ))}

            {/* Generate */}
            <div className="my-2 border-t border-border/50" />
            <a
              href="/generate"
              className="flex items-center gap-3 text-foreground hover:text-primary font-medium py-3 px-3 rounded-xl hover:bg-primary/5 transition-all duration-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-md shadow-primary/20">
                <Wand2 className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm font-semibold">Generate Pins</span>
            </a>

            {/* Logged-in links */}
            {user && (
              <>
                {isPro ? (
                  <a
                    href="/scheduled"
                    className="flex items-center gap-3 text-foreground hover:text-primary font-medium py-3 px-3 rounded-xl hover:bg-primary/5 transition-all duration-200"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                      <Calendar className="w-4 h-4 text-accent" />
                    </div>
                    <span className="text-sm">Schedule</span>
                  </a>
                ) : (
                  <button
                    className="flex items-center gap-3 text-foreground hover:text-primary font-medium py-3 px-3 rounded-xl hover:bg-primary/5 transition-all duration-200 w-full"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      toast({ title: "Pro Feature", description: "Scheduling is a Pro feature. Upgrade to unlock!" });
                      navigate("/pricing");
                    }}
                  >
                    <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                      <Calendar className="w-4 h-4 text-accent" />
                    </div>
                    <span className="text-sm">Schedule</span>
                    <Lock className="w-3.5 h-3.5 text-amber-500 ml-auto" />
                  </button>
                )}
                <a
                  href="/drafts"
                  className="flex items-center gap-3 text-foreground hover:text-primary font-medium py-3 px-3 rounded-xl hover:bg-primary/5 transition-all duration-200"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <FolderOpen className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-sm">My Drafts</span>
                </a>
                <a
                  href="/history"
                  className="flex items-center gap-3 text-foreground hover:text-primary font-medium py-3 px-3 rounded-xl hover:bg-primary/5 transition-all duration-200"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <History className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-sm">History</span>
                </a>
              </>
            )}

            {/* User Section */}
            <div className="pt-3 mt-3 border-t border-border/50 space-y-2">
              {!loading && user ? (
                <>
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
                    <Avatar className="h-9 w-9 border-2 border-primary/20">
                      <AvatarImage src={user.user_metadata?.avatar_url} />
                      <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-xs font-semibold">
                        {getUserInitials()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{user.user_metadata?.full_name || "User"}</p>
                      <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href="/profile"
                      className="flex items-center justify-center gap-1.5 text-muted-foreground hover:text-foreground py-2.5 px-3 text-xs font-medium rounded-lg hover:bg-muted transition-colors border border-border/50"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <User className="w-3.5 h-3.5" />
                      Profile
                    </a>
                    {isAdmin && (
                      <a
                        href="/admin"
                        className="flex items-center justify-center gap-1.5 text-muted-foreground hover:text-foreground py-2.5 px-3 text-xs font-medium rounded-lg hover:bg-muted transition-colors border border-border/50"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <Shield className="w-3.5 h-3.5" />
                        Admin
                      </a>
                    )}
                  </div>

                  <Button
                    onClick={() => {
                      handleSignOut();
                      setMobileMenuOpen(false);
                    }}
                    variant="outline"
                    size="sm"
                    className="w-full justify-center text-destructive hover:bg-destructive/10 hover:text-destructive border-destructive/30"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                </>
              ) : (
                <div className="space-y-2">
                  <button
                    onClick={() => {
                      openAuthModal("login");
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-foreground py-3 px-4 text-sm font-medium rounded-xl hover:bg-muted transition-colors text-center border border-border"
                  >
                    Log in
                  </button>
                  <Button
                    onClick={() => {
                      openAuthModal("signup");
                      setMobileMenuOpen(false);
                    }}
                    className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 font-semibold rounded-xl shadow-lg py-5 text-sm group"
                  >
                    <span>Get Started Free</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </div>
              )}
            </div>
          </nav>
        </ScrollArea>
      </div>

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        defaultTab={authModalTab}
      />
    </>
  );
};

export default Navbar;
