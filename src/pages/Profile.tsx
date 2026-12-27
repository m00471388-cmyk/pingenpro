import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useSubscription } from "@/hooks/useSubscription";
import { useCredits } from "@/hooks/useCredits";
import { useUsageLimits } from "@/hooks/useUsageLimits";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { User, Mail, CreditCard, Loader2, Camera, Crown, Zap, Rocket, ExternalLink, RefreshCw, Pin, Check, X, Copy, Key, Trash2, Eye, EyeOff, Gift, Share2 } from "lucide-react";
import { ConnectedAccounts } from "@/components/schedule/ConnectedAccounts";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const Profile = () => {
  const { user } = useAuth();
  const { subscription, planId, loading, isPro, isBusiness, refetch } = useSubscription();
  const { creditsRemaining, creditsUsed, totalCredits, isUnlimited, refetchCredits } = useCredits();
  const { getFeatureLimits } = useUsageLimits();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [saving, setSaving] = useState(false);
  const [managingSubscription, setManagingSubscription] = useState(false);
  const [refreshingSubscription, setRefreshingSubscription] = useState(false);

  // Auto-sync subscription & credits on mount
  useEffect(() => {
    if (user) {
      setFullName(user.user_metadata?.full_name || "");
      // Sync credits with current plan by calling check-subscription
      supabase.functions.invoke("check-subscription").then(() => {
        refetch();
        refetchCredits();
      }).catch(console.error);
    }
  }, [user]);

  const featureLimits = getFeatureLimits();

  const handleUpdateProfile = async () => {
    if (!user) return;
    setSaving(true);
    try {
      const { error: authError } = await supabase.auth.updateUser({ data: { full_name: fullName } });
      if (authError) throw authError;
      const { error: profileError } = await supabase.from("profiles").update({ full_name: fullName }).eq("user_id", user.id);
      if (profileError) throw profileError;
      toast({ title: "Profile updated", description: "Your profile has been updated successfully." });
    } catch (error: unknown) {
      toast({ title: "Error", description: error instanceof Error ? error.message : "Failed to update profile", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const handleManageSubscription = async () => {
    setManagingSubscription(true);
    try {
      const { data, error } = await supabase.functions.invoke("customer-portal");
      if (error) throw error;
      if (data?.url) window.location.href = data.url;
    } catch (error: unknown) {
      toast({ title: "Error", description: error instanceof Error ? error.message : "Failed to open subscription portal", variant: "destructive" });
    } finally {
      setManagingSubscription(false);
    }
  };

  const handleRefreshSubscription = async () => {
    setRefreshingSubscription(true);
    try {
      const { data, error } = await supabase.functions.invoke("check-subscription");
      if (error) throw error;
      await refetch();
      await refetchCredits();
      toast({ title: "Subscription refreshed", description: `Your plan: ${data?.plan_id || "free"}` });
    } catch (error: unknown) {
      toast({ title: "Error", description: error instanceof Error ? error.message : "Failed to refresh", variant: "destructive" });
    } finally {
      setRefreshingSubscription(false);
    }
  };

  const getUserInitials = () => {
    if (!user) return "U";
    const name = fullName || user.email || "";
    const parts = name.split(" ");
    return parts.length >= 2 ? `${parts[0][0]}${parts[1][0]}`.toUpperCase() : name.substring(0, 2).toUpperCase();
  };

  const getPlanIcon = () => {
    if (isBusiness) return <Rocket className="h-5 w-5" />;
    if (isPro) return <Crown className="h-5 w-5" />;
    return <Zap className="h-5 w-5" />;
  };

  const getPlanColor = () => {
    if (isBusiness) return "bg-gradient-to-r from-violet-500 to-purple-600";
    if (isPro) return "bg-gradient-to-r from-amber-500 to-orange-600";
    return "bg-gradient-to-r from-gray-400 to-gray-500";
  };

  const getPlanDisplayName = () => {
    if (planId === "business" || planId === "agency") return "Business";
    if (planId === "pro") return "Pro";
    return "Starter";
  };

  const creditPercentage = isUnlimited ? 0 : totalCredits > 0 ? ((totalCredits - creditsRemaining) / totalCredits) * 100 : 0;

  const [loadingTimeout, setLoadingTimeout] = useState(false);
  useEffect(() => {
    if (loading) {
      const timeout = setTimeout(() => setLoadingTimeout(true), 5000);
      return () => clearTimeout(timeout);
    }
  }, [loading]);

  if (loading && !loadingTimeout) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 rounded-full border-4 border-muted border-t-primary animate-spin" />
        <p className="text-sm text-muted-foreground">Loading your profile...</p>
      </div>
    );
  }

  const tierFeatures = [
    { key: "scheduling", label: "Pinterest Scheduling", enabled: featureLimits.scheduling },
    { key: "bulk_generation", label: "Bulk Pin Generation", enabled: featureLimits.bulk_generation },
    { key: "api_access", label: "API Access", enabled: featureLimits.api_access },
    { key: "team_members", label: "Team Members", enabled: featureLimits.team_members > 0 },
    { key: "priority_support", label: "Priority Support", enabled: featureLimits.priority_support },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 pt-28 pb-16">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold">My Profile</h1>
            <p className="text-muted-foreground">Manage your account settings and subscription</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Profile Card */}
            <Card className="md:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  Profile Information
                </CardTitle>
                <CardDescription>Update your personal details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <Avatar className="h-20 w-20 border-4 border-primary/20">
                      <AvatarImage src={user?.user_metadata?.avatar_url} />
                      <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-xl font-bold">
                        {getUserInitials()}
                      </AvatarFallback>
                    </Avatar>
                    <button className="absolute bottom-0 right-0 p-1.5 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors">
                      <Camera className="h-3 w-3" />
                    </button>
                  </div>
                  <div>
                    <p className="font-semibold text-lg">{fullName || "Set your name"}</p>
                    <p className="text-sm text-muted-foreground">{user?.email}</p>
                  </div>
                </div>
                <Separator />
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input id="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Enter your full name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input id="email" value={user?.email || ""} disabled className="pl-10 bg-muted" />
                    </div>
                    <p className="text-xs text-muted-foreground">Email cannot be changed</p>
                  </div>
                  <Button onClick={handleUpdateProfile} disabled={saving} className="bg-gradient-to-r from-primary to-accent">
                    {saving && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                    Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Subscription Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-primary" />
                  Subscription
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className={`p-4 rounded-xl text-white ${getPlanColor()}`}>
                  <div className="flex items-center gap-2 mb-1">
                    {getPlanIcon()}
                    <span className="font-bold text-lg">{getPlanDisplayName()} Plan</span>
                  </div>
                  <p className="text-sm opacity-90">
                    {isUnlimited ? "Unlimited credits" : `${totalCredits} credits/month`}
                  </p>
                </div>
                <Badge variant={subscription?.status === "active" ? "default" : "secondary"} className="w-full justify-center py-1">
                  Status: {subscription?.status || "Active"}
                </Badge>
                {subscription?.current_period_end && (
                  <p className="text-xs text-muted-foreground text-center">
                    Renews: {new Date(subscription.current_period_end).toLocaleDateString()}
                  </p>
                )}
                <div className="space-y-2">
                  {isPro && (
                    <Button onClick={handleManageSubscription} disabled={managingSubscription} variant="outline" className="w-full">
                      {managingSubscription ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <ExternalLink className="h-4 w-4 mr-2" />}
                      Manage Subscription
                    </Button>
                  )}
                  {!isPro && (
                    <Button onClick={() => navigate("/pricing")} variant="outline" className="w-full">Upgrade Plan</Button>
                  )}
                  <Button onClick={handleRefreshSubscription} disabled={refreshingSubscription} variant="ghost" size="sm" className="w-full text-muted-foreground">
                    {refreshingSubscription ? <Loader2 className="h-3 w-3 animate-spin mr-2" /> : <RefreshCw className="h-3 w-3 mr-2" />}
                    Refresh Status
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Credits Meter */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-primary" />
                Monthly Credits
              </CardTitle>
              <CardDescription>
                {isUnlimited
                  ? "You have unlimited credits on the Business plan"
                  : "Credits reset at the start of each billing period"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isUnlimited ? (
                <div className="text-center py-4">
                  <p className="text-3xl font-bold text-primary">∞</p>
                  <p className="text-sm text-muted-foreground mt-1">Unlimited credits • {creditsUsed} used this period</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary">{creditsRemaining}</span>
                    <span className="text-sm text-muted-foreground">of {totalCredits} remaining</span>
                  </div>
                  <Progress value={creditPercentage} className="h-3" />
                  <p className="text-xs text-muted-foreground">{creditsUsed} credits used this month</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Feature Access */}
          <Card>
            <CardHeader>
              <CardTitle>Plan Features</CardTitle>
              <CardDescription>What's included in your {getPlanDisplayName()} plan</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-3">
                {tierFeatures.map((f) => (
                  <div key={f.key} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    {f.enabled ? (
                      <div className="w-6 h-6 rounded-full bg-green-500/10 flex items-center justify-center">
                        <Check className="h-4 w-4 text-green-500" />
                      </div>
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center">
                        <X className="h-4 w-4 text-muted-foreground" />
                      </div>
                    )}
                    <span className={`text-sm ${f.enabled ? "text-foreground" : "text-muted-foreground"}`}>{f.label}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Referral Section */}
          <ReferralCard userId={user?.id} />

          {/* API Key Management (Business only) */}
          {isBusiness ? (
            <ApiKeyCard userId={user?.id} />
          ) : isPro ? (
            <Card>
              <CardContent className="pt-6 text-center space-y-2">
                <Key className="h-6 w-6 text-muted-foreground mx-auto" />
                <p className="font-medium">API Access</p>
                <p className="text-sm text-muted-foreground">
                  Upgrade to the Business plan to unlock API access and integrate PinGen Pro into your workflow.
                </p>
                <Button variant="outline" size="sm" onClick={() => navigate("/pricing")}>
                  View Business Plan
                </Button>
              </CardContent>
            </Card>
          ) : null}

          {/* Pinterest Activity */}
          <PinterestActivityCard userId={user?.id} />
          <ConnectedAccounts />
        </div>
      </main>
      <FooterNew />
    </div>
  );
};

function ReferralCard({ userId }: { userId?: string }) {
  const { toast } = useToast();

  const { data: profile } = useQuery({
    queryKey: ["profile-referral", userId],
    queryFn: async () => {
      if (!userId) return null;
      const { data, error } = await supabase
        .from("profiles")
        .select("referral_code")
        .eq("user_id", userId)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
    enabled: !!userId,
  });

  const { data: referralCount } = useQuery({
    queryKey: ["referral-count", userId],
    queryFn: async () => {
      if (!userId) return 0;
      const { count, error } = await supabase
        .from("referrals")
        .select("*", { count: "exact", head: true })
        .eq("referrer_id", userId);
      if (error) return 0;
      return count || 0;
    },
    enabled: !!userId,
  });

  const referralCode = profile?.referral_code;
  const referralLink = referralCode ? `https://pingen.pro/auth?ref=${referralCode}` : "";

  const copyLink = () => {
    navigator.clipboard.writeText(referralLink);
    toast({ title: "Copied!", description: "Referral link copied to clipboard." });
  };

  if (!referralCode) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Gift className="h-5 w-5 text-primary" />
          Referral Program
        </CardTitle>
        <CardDescription>Invite friends and earn 10 bonus credits per signup.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="text-center p-3 rounded-lg bg-muted/50">
            <p className="text-2xl font-bold text-primary">{referralCount || 0}</p>
            <p className="text-xs text-muted-foreground">People Referred</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-muted/50">
            <p className="text-2xl font-bold text-primary">{(referralCount || 0) * 10}</p>
            <p className="text-xs text-muted-foreground">Bonus Credits Earned</p>
          </div>
        </div>
        <div className="space-y-2">
          <Label>Your Referral Link</Label>
          <div className="flex gap-2">
            <Input value={referralLink} readOnly className="font-mono text-xs bg-muted" />
            <Button variant="outline" size="icon" onClick={copyLink}>
              <Copy className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
          <p className="text-sm font-medium mb-1">How it works</p>
          <ol className="text-xs text-muted-foreground space-y-1 list-decimal list-inside">
            <li>Share your unique link with friends</li>
            <li>They sign up using your link</li>
            <li>You both get 10 bonus credits!</li>
          </ol>
        </div>
      </CardContent>
    </Card>
  );
}

function ApiKeyCard({ userId }: { userId?: string }) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [showKey, setShowKey] = useState(false);

  const { data: apiKey, isLoading } = useQuery({
    queryKey: ["user-api-key", userId],
    queryFn: async () => {
      if (!userId) return null;
      const { data, error } = await supabase
        .from("api_keys")
        .select("*")
        .eq("user_id", userId)
        .eq("is_active", true)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
    enabled: !!userId,
  });

  const createMutation = useMutation({
    mutationFn: async () => {
      if (!userId) throw new Error("No user");
      const { error } = await supabase
        .from("api_keys")
        .insert({ user_id: userId });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-api-key"] });
      toast({ title: "API key created!" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to create API key", variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async () => {
      if (!apiKey) return;
      const { error } = await supabase
        .from("api_keys")
        .delete()
        .eq("id", apiKey.id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-api-key"] });
      setShowKey(false);
      toast({ title: "API key deleted" });
    },
  });

  const copyKey = () => {
    if (apiKey) {
      navigator.clipboard.writeText(apiKey.api_key);
      toast({ title: "Copied!", description: "API key copied to clipboard." });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Key className="h-5 w-5 text-primary" />
          API Access
        </CardTitle>
        <CardDescription>
          Manage your API key for programmatic access. <a href="/api-docs" className="text-primary underline">View docs →</a>
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {isLoading ? (
          <Loader2 className="h-5 w-5 animate-spin mx-auto" />
        ) : apiKey ? (
          <>
            <div className="space-y-2">
              <Label>Your API Key</Label>
              <div className="flex gap-2">
                <Input
                  value={showKey ? apiKey.api_key : "pk_" + "•".repeat(28)}
                  readOnly
                  className="font-mono text-xs bg-muted"
                />
                <Button variant="outline" size="icon" onClick={() => setShowKey(!showKey)}>
                  {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
                <Button variant="outline" size="icon" onClick={copyKey}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-3 rounded-lg bg-muted/50 text-center">
                <p className="text-xl font-bold text-primary">{apiKey.usage_count}</p>
                <p className="text-xs text-muted-foreground">API Calls Made</p>
              </div>
              <div className="p-3 rounded-lg bg-muted/50 text-center">
                <p className="text-xl font-bold text-primary">{apiKey.daily_limit}</p>
                <p className="text-xs text-muted-foreground">Daily Limit</p>
              </div>
            </div>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => deleteMutation.mutate()}
              disabled={deleteMutation.isPending}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete Key
            </Button>
          </>
        ) : (
          <div className="text-center py-4 space-y-3">
            <p className="text-sm text-muted-foreground">No API key yet. Generate one to start using the API.</p>
            <Button onClick={() => createMutation.mutate()} disabled={createMutation.isPending}>
              {createMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Key className="h-4 w-4 mr-2" />}
              Generate API Key
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function PinterestActivityCard({ userId }: { userId?: string }) {
  const { data: postedPins, isLoading } = useQuery({
    queryKey: ["posted-pins-stats", userId],
    queryFn: async () => {
      if (!userId) return [];
      const { data, error } = await supabase
        .from("scheduled_pins")
        .select("board_name, posted_at")
        .eq("user_id", userId)
        .eq("status", "posted")
        .order("posted_at", { ascending: false });
      if (error) throw error;
      return data || [];
    },
    enabled: !!userId,
  });

  const stats = useMemo(() => {
    if (!postedPins || postedPins.length === 0) return null;
    const byBoard: Record<string, number> = {};
    let last7 = 0;
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - 7);
    postedPins.forEach((p) => {
      byBoard[p.board_name] = (byBoard[p.board_name] || 0) + 1;
      if (p.posted_at && new Date(p.posted_at) > cutoff) last7++;
    });
    return { total: postedPins.length, last7, byBoard };
  }, [postedPins]);

  if (isLoading || !stats) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Pin className="h-5 w-5 text-primary" />
          Pinterest Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid sm:grid-cols-3 gap-4 mb-4">
          <div className="text-center p-3 rounded-lg bg-muted/50">
            <p className="text-2xl font-bold text-primary">{stats.total}</p>
            <p className="text-xs text-muted-foreground">Total Posted</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-muted/50">
            <p className="text-2xl font-bold text-primary">{stats.last7}</p>
            <p className="text-xs text-muted-foreground">Last 7 Days</p>
          </div>
          <div className="text-center p-3 rounded-lg bg-muted/50">
            <p className="text-2xl font-bold text-primary">{Object.keys(stats.byBoard).length}</p>
            <p className="text-xs text-muted-foreground">Boards Used</p>
          </div>
        </div>
        {Object.keys(stats.byBoard).length > 0 && (
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">Posts per Board</p>
            {Object.entries(stats.byBoard)
              .sort(([, a], [, b]) => (b as number) - (a as number))
              .map(([board, count]) => (
                <div key={board} className="flex items-center justify-between text-sm">
                  <span className="truncate">{board}</span>
                  <Badge variant="secondary">{count as number}</Badge>
                </div>
              ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default Profile;
