import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import {
  Clock,
  CheckCircle2,
  XCircle,
  Calendar,
  Loader2,
  Trash2,
  RefreshCw,
  ArrowLeft,
  Sparkles,
  AlertTriangle,
  ExternalLink,
  Pencil,
  CalendarDays,
  TrendingUp,
  Pin,
  Link2,
  Timer,
  Play,
  Zap,
} from "lucide-react";
import { CompactLoader } from "@/components/ui/PageLoader";
import { format, differenceInMinutes, differenceInHours, differenceInDays, isPast } from "date-fns";
import { useScheduledPins } from "@/hooks/useScheduledPins";
import { usePinterestAccount } from "@/hooks/usePinterestAccount";
import { ConnectedAccounts } from "@/components/schedule/ConnectedAccounts";
import { EditScheduledPinModal } from "@/components/schedule/EditScheduledPinModal";
import { MiniPinPreview } from "@/components/schedule/MiniPinPreview";
import { useQueryClient } from "@tanstack/react-query";

// Helper function to get time remaining
const getTimeRemaining = (scheduledTime: string) => {
  const scheduled = new Date(scheduledTime);
  const now = new Date();
  
  if (isPast(scheduled)) {
    return { text: "Posting now...", urgency: "immediate" as const };
  }
  
  const minutesLeft = differenceInMinutes(scheduled, now);
  const hoursLeft = differenceInHours(scheduled, now);
  const daysLeft = differenceInDays(scheduled, now);
  
  if (daysLeft > 0) {
    return { text: `${daysLeft}d ${hoursLeft % 24}h left`, urgency: "relaxed" as const };
  } else if (hoursLeft > 0) {
    return { text: `${hoursLeft}h ${minutesLeft % 60}m left`, urgency: hoursLeft < 2 ? "urgent" as const : "soon" as const };
  } else {
    return { text: `${minutesLeft}m left`, urgency: "urgent" as const };
  }
};

const getUrgencyColor = (urgency: "relaxed" | "soon" | "urgent" | "immediate") => {
  switch (urgency) {
    case "relaxed": return "text-green-600 dark:text-green-400";
    case "soon": return "text-amber-600 dark:text-amber-400";
    case "urgent": return "text-red-600 dark:text-red-400";
    case "immediate": return "text-blue-600 dark:text-blue-400 animate-pulse";
  }
};

const Scheduled = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [statusFilter, setStatusFilter] = useState("all");
  const [editingPin, setEditingPin] = useState<any>(null);
  const [, setTick] = useState(0); // For real-time countdown updates
  const [runningScheduler, setRunningScheduler] = useState(false);
  const [lastSchedulerRun, setLastSchedulerRun] = useState<Date | null>(null);
  const [displayCount, setDisplayCount] = useState(20); // Pagination state

  const queryClient = useQueryClient();

  // Handle Pinterest OAuth callback redirect
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pinterestConnected = params.get("pinterest_connected");
    const pinterestError = params.get("pinterest_error");

    if (pinterestConnected === "true") {
      // Invalidate Pinterest queries to auto-reload profile data
      queryClient.invalidateQueries({ queryKey: ["pinterest-account"] });
      queryClient.invalidateQueries({ queryKey: ["pinterest-boards"] });
      toast({
        title: "Pinterest Connected!",
        description: "Your Pinterest account has been successfully connected. You can now schedule and post pins.",
      });
      // If we're in a popup, notify opener and close
      if (window.opener) {
        try {
          window.opener.postMessage({ type: "pinterest_oauth_result", success: true }, "*");
        } catch (e) { /* ignore */ }
        setTimeout(() => window.close(), 500);
        return;
      }
      // Clean the URL params
      navigate("/scheduled", { replace: true });
    } else if (pinterestError) {
      const errorMessages: Record<string, string> = {
        missing_code_or_state: "OAuth flow was interrupted. Please try connecting again.",
        credentials_not_configured: "Pinterest API credentials are not configured. Contact admin.",
        invalid_state: "Invalid OAuth state. Please try connecting again.",
        token_exchange_failed: "Failed to exchange authorization code. Please try again.",
        no_access_token: "No access token received from Pinterest. Please try again.",
        account_update_failed: "Failed to save Pinterest account. Please try again.",
      };
      toast({
        title: "Pinterest Connection Failed",
        description: errorMessages[pinterestError] || `Error: ${pinterestError}`,
        variant: "destructive",
      });
      navigate("/scheduled", { replace: true });
    }
  }, [navigate, toast, queryClient]);
  const {
    scheduledPins, 
    logs, 
    isLoading, 
    pendingCount, 
    postedCount, 
    failedCount,
    cancelScheduledPin,
    isCancelling,
    refetch,
  } = useScheduledPins(statusFilter);
  const { isMockMode } = usePinterestAccount();

  const totalCount = pendingCount + postedCount + failedCount;
  
  // Paginated pins
  const displayedPins = scheduledPins.slice(0, displayCount);
  const hasMore = scheduledPins.length > displayCount;

  // Run scheduler function
  const runScheduler = useCallback(async () => {
    if (runningScheduler) return;
    
    setRunningScheduler(true);
    try {
      const { data, error } = await supabase.functions.invoke("pinterest-scheduler");
      if (error) throw error;
      
      setLastSchedulerRun(new Date());
      
      if (data.posted > 0 || data.failed > 0) {
        toast({
          title: "Scheduler Complete",
          description: `Posted: ${data.posted}, Failed: ${data.failed}`,
        });
      }
      
      refetch();
    } catch (error: any) {
      console.error("Scheduler error:", error);
      toast({
        title: "Scheduler Error",
        description: error.message || "Failed to run scheduler",
        variant: "destructive",
      });
    } finally {
      setRunningScheduler(false);
    }
  }, [runningScheduler, refetch, toast]);

  // Auto-run scheduler when there are pending pins past due
  useEffect(() => {
    const hasPendingPastDue = scheduledPins.some(
      pin => pin.status === "pending" && isPast(new Date(pin.scheduled_for))
    );
    
    if (hasPendingPastDue && !runningScheduler) {
      runScheduler();
    }
  }, [scheduledPins, runningScheduler, runScheduler]);

  // Update countdown every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setTick(t => t + 1);
    }, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4 text-amber-500" />;
      case "processing":
        return <Loader2 className="h-4 w-4 text-blue-500 animate-spin" />;
      case "posted":
        return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case "failed":
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      pending: "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800",
      processing: "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800",
      posted: "bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800",
      failed: "bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800",
    };
    return variants[status] || "";
  };

  return (
    <div className="min-h-screen bg-muted/30 flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-28">
        {/* Background Pattern */}
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.3)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.3)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>

        <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8 max-w-7xl">
          {/* Header Section */}
          <div className="mb-6 sm:mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3 sm:gap-4">
                <Button 
                  variant="outline" 
                  size="icon" 
                  onClick={() => navigate(-1)}
                  className="rounded-full bg-background shadow-sm hover:shadow-md transition-shadow flex-shrink-0"
                >
                  <ArrowLeft className="h-5 w-5" />
                </Button>
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-2xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shadow-lg shadow-primary/20 flex-shrink-0">
                    <CalendarDays className="h-5 w-5 sm:h-6 sm:w-6 text-primary-foreground" />
                  </div>
                  <div className="min-w-0">
                    <h1 className="text-xl sm:text-2xl font-bold flex items-center gap-2 flex-wrap">
                      Scheduled Pins
                      {isMockMode && (
                        <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400 text-[10px] sm:text-xs">
                          <AlertTriangle className="h-3 w-3 mr-1" />
                          Sandbox
                        </Badge>
                      )}
                    </h1>
                    <p className="text-muted-foreground text-xs sm:text-sm">
                      Manage your Pinterest posting schedule
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 flex-wrap justify-end">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => refetch()}
                  className="gap-2 bg-background shadow-sm hover:shadow-md transition-shadow"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span className="hidden sm:inline">Refresh</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={runScheduler}
                  disabled={runningScheduler}
                  className="gap-2 bg-background shadow-sm hover:shadow-md transition-shadow"
                >
                  {runningScheduler ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Play className="h-4 w-4" />
                  )}
                  <span className="hidden sm:inline">Run</span>
                </Button>
                <Button 
                  onClick={() => navigate("/generate")}
                  size="sm"
                  className="gap-2 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg shadow-primary/20"
                >
                  <Sparkles className="h-4 w-4" />
                  <span className="hidden xs:inline">Create</span>
                </Button>
              </div>
            </div>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 mb-6 sm:mb-8">
            <Card className="bg-background/80 backdrop-blur-sm border-border/50 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="pt-3 pb-2 sm:pt-5 sm:pb-4 px-3 sm:px-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xl sm:text-3xl font-bold">{totalCount}</p>
                    <p className="text-xs sm:text-sm text-muted-foreground font-medium">Total</p>
                  </div>
                  <div className="h-8 w-8 sm:h-12 sm:w-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                    <Pin className="h-4 w-4 sm:h-6 sm:w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-amber-50 to-amber-100/80 dark:from-amber-900/20 dark:to-amber-800/10 border-amber-200/50 dark:border-amber-800/30 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="pt-3 pb-2 sm:pt-5 sm:pb-4 px-3 sm:px-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xl sm:text-3xl font-bold text-amber-600 dark:text-amber-400">{pendingCount}</p>
                    <p className="text-xs sm:text-sm text-amber-700/70 dark:text-amber-400/70 font-medium">Pending</p>
                  </div>
                  <div className="h-8 w-8 sm:h-12 sm:w-12 rounded-xl bg-amber-500/20 flex items-center justify-center">
                    <Clock className="h-4 w-4 sm:h-6 sm:w-6 text-amber-500" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-green-100/80 dark:from-green-900/20 dark:to-green-800/10 border-green-200/50 dark:border-green-800/30 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="pt-3 pb-2 sm:pt-5 sm:pb-4 px-3 sm:px-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xl sm:text-3xl font-bold text-green-600 dark:text-green-400">{postedCount}</p>
                    <p className="text-xs sm:text-sm text-green-700/70 dark:text-green-400/70 font-medium">Posted</p>
                  </div>
                  <div className="h-8 w-8 sm:h-12 sm:w-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                    <CheckCircle2 className="h-4 w-4 sm:h-6 sm:w-6 text-green-500" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-red-50 to-red-100/80 dark:from-red-900/20 dark:to-red-800/10 border-red-200/50 dark:border-red-800/30 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="pt-3 pb-2 sm:pt-5 sm:pb-4 px-3 sm:px-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xl sm:text-3xl font-bold text-red-600 dark:text-red-400">{failedCount}</p>
                    <p className="text-xs sm:text-sm text-red-700/70 dark:text-red-400/70 font-medium">Failed</p>
                  </div>
                  <div className="h-8 w-8 sm:h-12 sm:w-12 rounded-xl bg-red-500/20 flex items-center justify-center">
                    <XCircle className="h-4 w-4 sm:h-6 sm:w-6 text-red-500" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-4 sm:space-y-6">
              {/* Scheduled Pins List */}
              <Card className="bg-background/80 backdrop-blur-sm shadow-xl border-border/50 overflow-hidden">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">Scheduled Posts</CardTitle>
                      <CardDescription>
                        View and manage your Pinterest pins
                      </CardDescription>
                    </div>
                    <TrendingUp className="h-5 w-5 text-muted-foreground" />
                  </div>
                </CardHeader>
                <CardContent>
                  <Tabs value={statusFilter} onValueChange={setStatusFilter}>
                    <TabsList className="mb-4 bg-muted/50 p-1 w-full sm:w-auto flex-wrap h-auto gap-1">
                      <TabsTrigger value="all" className="data-[state=active]:bg-background data-[state=active]:shadow-sm text-xs sm:text-sm px-2 sm:px-3">
                        All
                      </TabsTrigger>
                      <TabsTrigger value="pending" className="data-[state=active]:bg-background data-[state=active]:shadow-sm text-xs sm:text-sm px-2 sm:px-3">
                        Pending
                        {pendingCount > 0 && (
                          <Badge variant="secondary" className="ml-1 sm:ml-2 h-4 sm:h-5 px-1 sm:px-1.5 text-[10px] sm:text-xs bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                            {pendingCount}
                          </Badge>
                        )}
                      </TabsTrigger>
                      <TabsTrigger value="posted" className="data-[state=active]:bg-background data-[state=active]:shadow-sm text-xs sm:text-sm px-2 sm:px-3">
                        Posted
                      </TabsTrigger>
                      <TabsTrigger value="failed" className="data-[state=active]:bg-background data-[state=active]:shadow-sm text-xs sm:text-sm px-2 sm:px-3">
                        Failed
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value={statusFilter} className="mt-0">
                      {isLoading ? (
                        <CompactLoader message="Loading scheduled pins..." />
                      ) : scheduledPins.length === 0 ? (
                        <div className="text-center py-16 px-4">
                          <div className="w-20 h-20 mx-auto rounded-full bg-muted flex items-center justify-center mb-4">
                            <Calendar className="h-10 w-10 text-muted-foreground/50" />
                          </div>
                          <h3 className="font-semibold text-lg mb-1">No scheduled pins</h3>
                          <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                            {statusFilter === "all" 
                              ? "Schedule pins from the Generate page to see them here"
                              : `No ${statusFilter} pins found`
                            }
                          </p>
                          <Button 
                            className="mt-6 gap-2 shadow-lg"
                            onClick={() => navigate("/generate")}
                          >
                            <Sparkles className="h-4 w-4" />
                            Generate Pins
                          </Button>
                        </div>
                      ) : (
                        <ScrollArea className="h-[400px] sm:h-[500px] pr-2">
                          <div className="space-y-2 sm:space-y-3">
                            {displayedPins.map((pin) => (
                              <div
                                key={pin.id}
                                className="group flex items-start sm:items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl border bg-card/50 hover:bg-card hover:shadow-md transition-all duration-200"
                              >
                                {/* Pin Image - Use MiniPinPreview for template rendering */}
                                <div className="flex-shrink-0">
                                  <MiniPinPreview pin={{
                                    title: pin.pin_data.title,
                                    description: pin.pin_data.description,
                                    imageUrl: pin.pin_data.imageUrl,
                                    palette: pin.pin_data.palette,
                                    templateVariant: (pin.pin_data as any).templateVariant,
                                    brandName: (pin.pin_data as any).brandName,
                                    websiteDisplay: pin.pin_data.websiteDisplay,
                                    websiteUrl: pin.pin_data.websiteUrl,
                                  }} />
                                </div>

                                {/* Pin Info */}
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                                    {getStatusIcon(pin.status)}
                                    <Badge 
                                      variant="outline" 
                                      className={`text-xs font-medium ${getStatusBadge(pin.status)}`}
                                    >
                                      {pin.status}
                                    </Badge>
                                    <Badge variant="secondary" className="text-xs font-normal">
                                      {pin.board_name}
                                    </Badge>
                                  </div>
                                  <h4 className="font-semibold text-sm line-clamp-1 mb-1">
                                    {pin.pin_data.title}
                                  </h4>
                                  <div className="flex items-center gap-3 flex-wrap">
                                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                                      <Clock className="h-3 w-3" />
                                      {pin.status === "posted" && pin.posted_at
                                        ? `Posted ${format(new Date(pin.posted_at), "MMM d, yyyy 'at' h:mm a")}`
                                        : format(new Date(pin.scheduled_for), "MMM d 'at' h:mm a")
                                      }
                                    </p>
                                    {/* Time Remaining Display */}
                                    {pin.status === "pending" && (
                                      <span className={`text-xs font-medium flex items-center gap-1 ${getUrgencyColor(getTimeRemaining(pin.scheduled_for).urgency)}`}>
                                        <Timer className="h-3 w-3" />
                                        {getTimeRemaining(pin.scheduled_for).text}
                                      </span>
                                    )}
                                  </div>
                                  {pin.error_message && (
                                    <p className="text-xs text-destructive mt-1 line-clamp-1 flex items-center gap-1">
                                      <AlertTriangle className="h-3 w-3" />
                                      {pin.error_message}
                                    </p>
                                  )}
                                </div>

                                {/* Actions - always visible on mobile */}
                                <div className="flex items-center gap-0.5 sm:gap-1 flex-shrink-0">
                                  {pin.status === "pending" && (
                                    <>
                                      <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => setEditingPin(pin)}
                                        title="Edit schedule"
                                        className="h-8 w-8 rounded-full hover:bg-primary/10 hover:text-primary"
                                      >
                                        <Pencil className="h-4 w-4" />
                                      </Button>
                                      <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8 rounded-full text-destructive hover:text-destructive hover:bg-destructive/10"
                                        onClick={() => cancelScheduledPin(pin.id)}
                                        disabled={isCancelling}
                                        title="Delete"
                                      >
                                        <Trash2 className="h-4 w-4" />
                                      </Button>
                                    </>
                                  )}
                                  {pin.pinterest_pin_id && !pin.pinterest_pin_id.startsWith("mock_") && (
                                    <Button
                                      variant="ghost"
                                      size="icon"
                                      asChild
                                      title="View on Pinterest"
                                      className="h-8 w-8 rounded-full hover:bg-primary/10 hover:text-primary"
                                    >
                                      <a
                                        href={`https://pinterest.com/pin/${pin.pinterest_pin_id}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                      >
                                        <ExternalLink className="h-4 w-4" />
                                      </a>
                                    </Button>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                          
                          {/* Load More Button */}
                          {hasMore && (
                            <div className="pt-4 text-center">
                              <Button 
                                variant="outline" 
                                onClick={() => setDisplayCount(prev => prev + 20)}
                                className="gap-2"
                              >
                                <RefreshCw className="h-4 w-4" />
                                Load More ({scheduledPins.length - displayCount} remaining)
                              </Button>
                            </div>
                          )}
                        </ScrollArea>
                      )}
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Scheduler Status Card */}
              <Card className="bg-gradient-to-br from-primary/10 to-accent/10 backdrop-blur-sm shadow-xl border-primary/20">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Zap className="h-4 w-4 text-primary" />
                    Auto-Post Scheduler
                  </CardTitle>
                  <CardDescription>
                    Process pending pins automatically
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button
                    onClick={runScheduler}
                    disabled={runningScheduler}
                    className="w-full gap-2 bg-gradient-to-r from-primary to-accent"
                  >
                    {runningScheduler ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" />
                        Run Scheduler Now
                      </>
                    )}
                  </Button>
                  
                  {lastSchedulerRun && (
                    <p className="text-xs text-muted-foreground text-center">
                      Last run: {format(lastSchedulerRun, "h:mm a")}
                    </p>
                  )}
                  
                  {pendingCount > 0 && (
                    <div className="p-3 rounded-lg bg-amber-100/50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
                      <p className="text-xs text-amber-700 dark:text-amber-400 flex items-center gap-2">
                        <Clock className="h-3 w-3" />
                        {pendingCount} pin{pendingCount > 1 ? 's' : ''} waiting to post
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Connected Accounts - renders its own Card */}
              <ConnectedAccounts />

              {/* Activity Log */}
              <Card className="bg-background/80 backdrop-blur-sm shadow-xl border-border/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    Activity Log
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[300px] pr-4">
                    {logs.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-8">
                        <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-3">
                          <Clock className="h-6 w-6 text-muted-foreground/50" />
                        </div>
                        <p className="text-sm text-muted-foreground text-center">
                          No activity yet
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {logs.map((log, index) => (
                          <div key={log.id} className="relative">
                            {index !== logs.length - 1 && (
                              <div className="absolute left-[7px] top-6 bottom-0 w-px bg-border" />
                            )}
                            <div className="flex gap-3">
                              <div className="flex-shrink-0 mt-0.5">
                                {log.event_type === "posted" && (
                                  <div className="h-4 w-4 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                                    <CheckCircle2 className="h-2.5 w-2.5 text-green-500" />
                                  </div>
                                )}
                                {log.event_type === "failed" && (
                                  <div className="h-4 w-4 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                                    <XCircle className="h-2.5 w-2.5 text-red-500" />
                                  </div>
                                )}
                                {log.event_type === "scheduled" && (
                                  <div className="h-4 w-4 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                                    <Clock className="h-2.5 w-2.5 text-blue-500" />
                                  </div>
                                )}
                                {log.event_type === "cancelled" && (
                                  <div className="h-4 w-4 rounded-full bg-muted flex items-center justify-center">
                                    <Trash2 className="h-2.5 w-2.5 text-muted-foreground" />
                                  </div>
                                )}
                              </div>
                              <div className="flex-1 min-w-0 pb-4">
                                <p className="text-xs font-medium line-clamp-2">{log.message}</p>
                                <p className="text-xs text-muted-foreground mt-0.5">
                                  {format(new Date(log.created_at), "MMM d, h:mm a")}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      {/* Edit Modal */}
      <EditScheduledPinModal
        pin={editingPin}
        isOpen={!!editingPin}
        onClose={() => setEditingPin(null)}
      />
    </div>
  );
};

export default Scheduled;
