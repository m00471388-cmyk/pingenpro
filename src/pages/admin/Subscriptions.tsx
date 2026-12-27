import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Loader2, CreditCard, DollarSign, TrendingUp, Search } from "lucide-react";

interface SubscriptionWithUser {
  id: string;
  user_id: string;
  plan_id: string;
  status: string;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  current_period_end: string | null;
  created_at: string;
  user_email?: string | null;
  user_name?: string | null;
  user_avatar?: string | null;
}

const AdminSubscriptions = () => {
  const [subscriptions, setSubscriptions] = useState<SubscriptionWithUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchSubscriptions = async () => {
      try {
        // Fetch subscriptions
        const { data: subsData, error: subsError } = await supabase
          .from("subscriptions")
          .select("*")
          .order("created_at", { ascending: false });

        if (subsError) throw subsError;

        // Fetch profiles to get user emails
        const { data: profilesData, error: profilesError } = await supabase
          .from("profiles")
          .select("user_id, email, full_name, avatar_url");

        if (profilesError) throw profilesError;

        // Merge subscriptions with profile data
        const subscriptionsWithUsers = subsData?.map((sub) => {
          const profile = profilesData?.find((p) => p.user_id === sub.user_id);
          return {
            ...sub,
            user_email: profile?.email,
            user_name: profile?.full_name,
            user_avatar: profile?.avatar_url,
          };
        }) || [];

        setSubscriptions(subscriptionsWithUsers);
      } catch (error) {
        console.error("Error fetching subscriptions:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSubscriptions();
  }, []);

  const filteredSubscriptions = subscriptions.filter(
    (sub) =>
      sub.user_email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.user_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.plan_id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    total: subscriptions.length,
    active: subscriptions.filter((s) => s.status === "active").length,
    pro: subscriptions.filter((s) => s.plan_id === "pro").length,
    agency: subscriptions.filter((s) => s.plan_id === "agency").length,
    mrr: subscriptions.filter((s) => s.plan_id === "pro").length * 19 +
         subscriptions.filter((s) => s.plan_id === "agency").length * 49,
  };

  const getPlanBadgeVariant = (planId: string) => {
    switch (planId) {
      case "agency":
        return "default";
      case "pro":
        return "secondary";
      default:
        return "outline";
    }
  };

  const getUserInitials = (name: string | null | undefined) => {
    if (!name) return "U";
    const parts = name.split(" ");
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <AdminLayout title="Subscriptions" description="Track subscription status and revenue">
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <CreditCard className="h-8 w-8 text-blue-600" />
                <Badge variant="secondary">Total</Badge>
              </div>
              <p className="text-3xl font-bold mt-2">{stats.total}</p>
              <p className="text-sm text-muted-foreground">Subscriptions</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <TrendingUp className="h-8 w-8 text-green-600" />
                <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Active</Badge>
              </div>
              <p className="text-3xl font-bold mt-2">{stats.active}</p>
              <p className="text-sm text-muted-foreground">Active Users</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <CreditCard className="h-8 w-8 text-amber-600" />
                <Badge variant="secondary">Pro</Badge>
              </div>
              <p className="text-3xl font-bold mt-2">{stats.pro}</p>
              <p className="text-sm text-muted-foreground">Pro Subscribers</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <DollarSign className="h-8 w-8 text-primary" />
                <Badge>MRR</Badge>
              </div>
              <p className="text-3xl font-bold mt-2">${stats.mrr}</p>
              <p className="text-sm text-muted-foreground">Monthly Revenue</p>
            </CardContent>
          </Card>
        </div>

        {/* Subscriptions Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-primary" />
                <CardTitle>All Subscriptions</CardTitle>
              </div>
              <Badge variant="secondary">{filteredSubscriptions.length} total</Badge>
            </div>
            <CardDescription>
              <div className="relative mt-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by email, name, plan..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 max-w-sm"
                />
              </div>
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Plan</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Period End</TableHead>
                      <TableHead>Created</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSubscriptions.map((sub) => (
                      <TableRow key={sub.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={sub.user_avatar || undefined} />
                              <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-xs">
                                {getUserInitials(sub.user_name)}
                              </AvatarFallback>
                            </Avatar>
                            <span className="font-medium">
                              {sub.user_name || "Unnamed User"}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm text-muted-foreground">
                            {sub.user_email || "-"}
                          </span>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getPlanBadgeVariant(sub.plan_id)}>
                            {sub.plan_id.charAt(0).toUpperCase() + sub.plan_id.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={sub.status === "active" ? "default" : "secondary"}
                            className={sub.status === "active" ? "bg-green-100 text-green-700 hover:bg-green-100" : ""}
                          >
                            {sub.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {sub.current_period_end
                            ? new Date(sub.current_period_end).toLocaleDateString()
                            : "-"}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {new Date(sub.created_at).toLocaleDateString()}
                        </TableCell>
                      </TableRow>
                    ))}
                    {filteredSubscriptions.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                          No subscriptions found
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminSubscriptions;
