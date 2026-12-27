import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Loader2, Users, Gift, TrendingUp } from "lucide-react";

const AdminReferrals = () => {
  const { data: referrals, isLoading } = useQuery({
    queryKey: ["admin-referrals"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("referrals")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const { data: profiles } = useQuery({
    queryKey: ["admin-profiles-for-referrals"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("user_id, email, referral_code");
      if (error) throw error;
      return data;
    },
  });

  const emailMap = new Map(profiles?.map((p) => [p.user_id, p.email]) || []);

  const totalReferrals = referrals?.length || 0;
  const rewarded = referrals?.filter((r) => r.reward_given).length || 0;
  const totalCredits = referrals?.reduce((sum, r) => sum + r.bonus_credits, 0) || 0;

  return (
    <AdminLayout title="Referrals" description="Track referral activity and rewards.">
      <div className="space-y-6">

        <div className="grid sm:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6 text-center">
              <TrendingUp className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-3xl font-bold">{totalReferrals}</p>
              <p className="text-sm text-muted-foreground">Total Referrals</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <Gift className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <p className="text-3xl font-bold">{rewarded}</p>
              <p className="text-sm text-muted-foreground">Rewards Given</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <span className="text-3xl font-bold text-primary">{totalCredits}</span>
              <p className="text-sm text-muted-foreground">Bonus Credits Issued</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Referrals</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            ) : !referrals?.length ? (
              <p className="text-center py-8 text-muted-foreground">No referrals yet.</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Referrer</TableHead>
                    <TableHead>Referred</TableHead>
                    <TableHead>Credits</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {referrals.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell className="font-mono text-xs">{emailMap.get(r.referrer_id) || r.referrer_id.slice(0, 8)}</TableCell>
                      <TableCell className="font-mono text-xs">{emailMap.get(r.referred_id) || r.referred_id.slice(0, 8)}</TableCell>
                      <TableCell>{r.bonus_credits}</TableCell>
                      <TableCell>
                        <Badge variant={r.reward_given ? "default" : "secondary"}>
                          {r.reward_given ? "Rewarded" : "Pending"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">{new Date(r.created_at).toLocaleDateString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminReferrals;
