import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Loader2, Key, Activity, UserPlus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const AdminApiKeys = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [genEmail, setGenEmail] = useState("");

  const { data: keys, isLoading } = useQuery({
    queryKey: ["admin-api-keys"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("api_keys")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const { data: profiles } = useQuery({
    queryKey: ["admin-profiles-for-keys"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("user_id, email");
      if (error) throw error;
      return data;
    },
  });

  const emailMap = new Map(profiles?.map((p) => [p.user_id, p.email]) || []);

  const toggleMutation = useMutation({
    mutationFn: async ({ id, is_active }: { id: string; is_active: boolean }) => {
      const { error } = await supabase
        .from("api_keys")
        .update({ is_active })
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-api-keys"] });
      toast({ title: "API key updated" });
    },
  });

  const generateKeyMutation = useMutation({
    mutationFn: async (email: string) => {
      // Look up user_id from profiles
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("user_id")
        .eq("email", email.trim().toLowerCase())
        .maybeSingle();
      if (profileError) throw profileError;
      if (!profile) throw new Error("No user found with that email.");

      // Insert API key for that user (admin ALL policy allows this)
      const { error } = await supabase
        .from("api_keys")
        .insert({ user_id: profile.user_id });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-api-keys"] });
      toast({ title: "API key generated successfully" });
      setGenEmail("");
    },
    onError: (err: Error) => {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    },
  });

  const totalKeys = keys?.length || 0;
  const activeKeys = keys?.filter((k) => k.is_active).length || 0;
  const totalUsage = keys?.reduce((sum, k) => sum + k.usage_count, 0) || 0;

  return (
    <AdminLayout title="API Keys" description="Overview of all issued API keys and usage.">
      <div className="space-y-6">

        {/* Generate Key for User */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserPlus className="h-5 w-5" />
              Generate API Key for User
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form
              className="flex items-end gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                if (genEmail.trim()) generateKeyMutation.mutate(genEmail);
              }}
            >
              <div className="flex-1 space-y-1.5">
                <Label htmlFor="gen-email">User Email</Label>
                <Input
                  id="gen-email"
                  type="email"
                  placeholder="user@example.com"
                  value={genEmail}
                  onChange={(e) => setGenEmail(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" disabled={generateKeyMutation.isPending || !genEmail.trim()}>
                {generateKeyMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Key className="h-4 w-4 mr-2" />}
                Generate Key
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="grid sm:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-3xl font-bold text-primary">{totalKeys}</p>
              <p className="text-sm text-muted-foreground">Total Keys</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-3xl font-bold text-green-500">{activeKeys}</p>
              <p className="text-sm text-muted-foreground">Active Keys</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <Activity className="h-6 w-6 text-primary mx-auto mb-1" />
              <p className="text-3xl font-bold">{totalUsage}</p>
              <p className="text-sm text-muted-foreground">Total API Calls</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All API Keys</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            ) : !keys?.length ? (
              <p className="text-center py-8 text-muted-foreground">No API keys issued yet.</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Key</TableHead>
                    <TableHead>Usage</TableHead>
                    <TableHead>Daily Limit</TableHead>
                    <TableHead>Active</TableHead>
                    <TableHead>Created</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {keys.map((k) => (
                    <TableRow key={k.id}>
                      <TableCell className="text-xs">{emailMap.get(k.user_id) || k.user_id.slice(0, 8)}</TableCell>
                      <TableCell className="font-mono text-xs">{k.api_key.slice(0, 12)}...</TableCell>
                      <TableCell>{k.usage_count}</TableCell>
                      <TableCell>{k.daily_limit}</TableCell>
                      <TableCell>
                        <Switch
                          checked={k.is_active}
                          onCheckedChange={(is_active) => toggleMutation.mutate({ id: k.id, is_active })}
                        />
                      </TableCell>
                      <TableCell className="text-sm">{new Date(k.created_at).toLocaleDateString()}</TableCell>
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

export default AdminApiKeys;
