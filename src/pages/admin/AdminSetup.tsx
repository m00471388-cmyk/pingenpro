import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { 
  Shield, 
  Plus, 
  Trash2, 
  Mail, 
  Loader2, 
  UserPlus,
  AlertCircle,
  CheckCircle,
  Rocket
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface ApprovedEmail {
  id: string;
  email: string;
  created_at: string;
  added_by: string | null;
}

const AdminSetup = () => {
  const { toast } = useToast();
  const { user, isAdmin } = useAuth();
  const queryClient = useQueryClient();
  const [newEmail, setNewEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [isFirstTimeSetup, setIsFirstTimeSetup] = useState(false);

  // Check if this is first-time setup (no admins exist)
  useEffect(() => {
    const checkFirstTimeSetup = async () => {
      // Use SECURITY DEFINER RPC function to bypass RLS
      const { data, error } = await supabase.rpc("no_admins_exist");
      
      if (error) {
        console.error("Error checking admin status:", error);
        setIsFirstTimeSetup(false);
        return;
      }
      
      setIsFirstTimeSetup(data === true);
    };
    checkFirstTimeSetup();
  }, []);

  // Fetch approved admin emails
  const { data: approvedEmails, isLoading } = useQuery({
    queryKey: ["approved-admin-emails"],
    queryFn: async (): Promise<ApprovedEmail[]> => {
      // If first time setup or admin, fetch from database
      const { data, error } = await supabase
        .from("admin_approved_emails")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        // If RLS error, return empty for first-time setup
        if (isFirstTimeSetup) return [];
        throw error;
      }
      return data || [];
    },
    enabled: isAdmin || isFirstTimeSetup,
  });

  // Add email mutation
  const addEmailMutation = useMutation({
    mutationFn: async (email: string) => {
      const { error } = await supabase
        .from("admin_approved_emails")
        .insert({
          email: email.toLowerCase().trim(),
          added_by: user?.id,
        });

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["approved-admin-emails"] });
      setNewEmail("");
      toast({
        title: "Email Added",
        description: "The email has been added to the approved admin list.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message.includes("duplicate") 
          ? "This email is already in the approved list."
          : error.message,
        variant: "destructive",
      });
    },
  });

  // Remove email mutation
  const removeEmailMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("admin_approved_emails")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["approved-admin-emails"] });
      toast({
        title: "Email Removed",
        description: "The email has been removed from the approved admin list.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      setEmailError("Email is required");
      return false;
    }
    if (!emailRegex.test(email)) {
      setEmailError("Please enter a valid email address");
      return false;
    }
    setEmailError("");
    return true;
  };

  const handleAddEmail = () => {
    if (!validateEmail(newEmail)) return;
    addEmailMutation.mutate(newEmail);
  };

  return (
    <AdminLayout title="Admin Setup" description="Manage approved admin email addresses">
      <div className="max-w-4xl space-y-8">
        {/* First Time Setup Banner */}
        {isFirstTimeSetup && (
          <Card className="border-primary/30 bg-primary/5">
            <CardContent className="p-4 flex items-start gap-3">
              <Rocket className="h-5 w-5 text-primary mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-foreground">First Time Setup</p>
                <p className="mt-1 text-muted-foreground">
                  Add your email address below and sign up/login with that email to become the first admin.
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Info Card */}
        <Card className="border-accent/30 bg-accent/5">
          <CardContent className="p-4 flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-accent mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-foreground">How Admin Access Works</p>
              <p className="mt-1 text-muted-foreground">
                When a user signs up with an email address that's on the approved list, 
                they will automatically be granted admin access. You can add Gmail or any 
                email address to this list.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Add New Email */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserPlus className="h-5 w-5" />
              Add Admin Email
            </CardTitle>
            <CardDescription>
              Add an email address that should have admin access
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <div className="flex-1">
                <Label htmlFor="email" className="sr-only">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@example.com"
                  value={newEmail}
                  onChange={(e) => {
                    setNewEmail(e.target.value);
                    if (emailError) validateEmail(e.target.value);
                  }}
                  onKeyDown={(e) => e.key === "Enter" && handleAddEmail()}
                  className={emailError ? "border-destructive" : ""}
                />
                {emailError && (
                  <p className="text-sm text-destructive mt-1">{emailError}</p>
                )}
              </div>
              <Button
                onClick={handleAddEmail}
                disabled={addEmailMutation.isPending}
              >
                {addEmailMutation.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  <Plus className="h-4 w-4 mr-2" />
                )}
                Add Email
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Approved Emails List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5" />
              Approved Admin Emails
            </CardTitle>
            <CardDescription>
              {approvedEmails?.length || 0} email{(approvedEmails?.length || 0) !== 1 ? "s" : ""} in the approved list
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            ) : approvedEmails?.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Mail className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No approved emails yet</p>
                <p className="text-sm">Add an email address above to get started</p>
              </div>
            ) : (
              <div className="space-y-3">
                {approvedEmails?.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Mail className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{item.email}</p>
                        <p className="text-sm text-muted-foreground">
                          Added {new Date(item.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary" className="gap-1">
                        <CheckCircle className="h-3 w-3" />
                        Approved
                      </Badge>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-muted-foreground hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Remove Admin Email?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This will remove <strong>{item.email}</strong> from the approved admin list. 
                              New signups with this email will no longer get admin access automatically.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => removeEmailMutation.mutate(item.id)}
                              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                              Remove
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminSetup;
