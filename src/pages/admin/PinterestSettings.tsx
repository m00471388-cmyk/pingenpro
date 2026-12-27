import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Loader2, Save, TestTube, Copy, ExternalLink, AlertTriangle, CheckCircle2, Shield, Key } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface PinterestConfig {
  sandboxMode: boolean;
  clientId: string;
  clientSecretConfigured: boolean;
}

const PinterestSettings = () => {
  const [config, setConfig] = useState<PinterestConfig>({
    sandboxMode: true,
    clientId: "",
    clientSecretConfigured: false,
  });
  const [clientSecret, setClientSecret] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<"success" | "error" | null>(null);

  const callbackUrl = `${window.location.origin}/api/pinterest-callback`;
  const supabaseCallbackUrl = `https://iynwnhlwggpeksbrvhxa.supabase.co/functions/v1/pinterest-oauth-callback`;

  useEffect(() => {
    fetchConfig();
  }, []);

  const fetchConfig = async () => {
    try {
      const { data, error } = await supabase
        .from("app_config")
        .select("key, value")
        .in("key", ["pinterest_sandbox_mode", "pinterest_client_id", "pinterest_client_secret_configured"]);

      if (error) throw error;

      const sandboxMode = data?.find((c) => c.key === "pinterest_sandbox_mode")?.value;
      const clientId = data?.find((c) => c.key === "pinterest_client_id")?.value;
      const clientSecretConfigured = data?.find((c) => c.key === "pinterest_client_secret_configured")?.value;

      setConfig({
        sandboxMode: sandboxMode === "true" || sandboxMode === true,
        clientId: typeof clientId === "string" ? clientId : "",
        clientSecretConfigured: clientSecretConfigured === "true" || clientSecretConfigured === true,
      });
    } catch (error) {
      console.error("Error fetching config:", error);
      toast.error("Failed to load Pinterest settings");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      // Update sandbox mode
      await supabase
        .from("app_config")
        .upsert(
          { key: "pinterest_sandbox_mode", value: config.sandboxMode ? "true" : "false" },
          { onConflict: "key" }
        );

      // Update client ID (store as plain string, not JSON.stringify)
      await supabase
        .from("app_config")
        .upsert(
          { key: "pinterest_client_id", value: config.clientId },
          { onConflict: "key" }
        );

      // If client secret was provided, mark as configured
      if (clientSecret) {
        await supabase
          .from("app_config")
          .upsert(
            { key: "pinterest_client_secret_configured", value: "true" },
            { onConflict: "key" }
          );
        setConfig((prev) => ({ ...prev, clientSecretConfigured: true }));
        setClientSecret("");
        toast.info("Note: Client Secret needs to be added to Supabase Secrets manually for security");
      }

      toast.success("Pinterest settings saved successfully");
    } catch (error) {
      console.error("Error saving config:", error);
      toast.error("Failed to save Pinterest settings");
    } finally {
      setSaving(false);
    }
  };

  const handleTestConnection = async () => {
    setTesting(true);
    setTestResult(null);
    try {
      // Call the pinterest-connect edge function to test
      const { data, error } = await supabase.functions.invoke("pinterest-connect", {
        body: { action: "status" },
      });

      if (error) throw error;
      
      setTestResult("success");
      toast.success("Pinterest connection test successful");
    } catch (error) {
      console.error("Test failed:", error);
      setTestResult("error");
      toast.error("Pinterest connection test failed");
    } finally {
      setTesting(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard");
  };

  if (loading) {
    return (
      <AdminLayout title="Pinterest Settings" description="Loading...">
        <div className="flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="Pinterest Settings" description="Configure Pinterest integration and API credentials">
      <div className="space-y-6 max-w-4xl">
        {/* Mode Selection */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              Integration Mode
            </CardTitle>
            <CardDescription>
              Choose between sandbox mode for testing or production mode for real Pinterest posting
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-4 rounded-xl border bg-muted/30">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Label htmlFor="sandbox-mode" className="font-medium">Sandbox Mode</Label>
                  <Badge variant={config.sandboxMode ? "default" : "secondary"}>
                    {config.sandboxMode ? "Active" : "Inactive"}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {config.sandboxMode
                    ? "All scheduling features work, but pins are simulated (not posted to real Pinterest)"
                    : "Pins will be posted to real Pinterest accounts (requires API credentials)"}
                </p>
              </div>
              <Switch
                id="sandbox-mode"
                checked={config.sandboxMode}
                onCheckedChange={(checked) => setConfig((prev) => ({ ...prev, sandboxMode: checked }))}
              />
            </div>

            {!config.sandboxMode && (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Production Mode Active</AlertTitle>
                <AlertDescription>
                  Pins will be posted to real Pinterest accounts. Make sure API credentials are configured correctly.
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        {/* API Credentials */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Key className="h-5 w-5 text-primary" />
              API Credentials
            </CardTitle>
            <CardDescription>
              Required for production mode. Get credentials from{" "}
              <a
                href="https://developers.pinterest.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline inline-flex items-center gap-1"
              >
                Pinterest Developer Portal
                <ExternalLink className="h-3 w-3" />
              </a>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="client-id">Client ID</Label>
              <Input
                id="client-id"
                placeholder="Enter Pinterest Client ID"
                value={config.clientId}
                onChange={(e) => setConfig((prev) => ({ ...prev, clientId: e.target.value }))}
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="client-secret">Client Secret</Label>
                {config.clientSecretConfigured && (
                  <Badge variant="outline" className="text-emerald-600 border-emerald-600">
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    Configured
                  </Badge>
                )}
              </div>
              <Input
                id="client-secret"
                type="password"
                placeholder={config.clientSecretConfigured ? "••••••••••••••••" : "Enter Pinterest Client Secret"}
                value={clientSecret}
                onChange={(e) => setClientSecret(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                For security, the client secret is stored in Supabase Secrets, not in the database.
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Button onClick={handleTestConnection} variant="outline" disabled={testing}>
                {testing ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <TestTube className="h-4 w-4 mr-2" />
                )}
                Test Connection
              </Button>
              {testResult === "success" && (
                <Badge variant="outline" className="text-emerald-600 border-emerald-600">
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  Connection OK
                </Badge>
              )}
              {testResult === "error" && (
                <Badge variant="destructive">
                  <AlertTriangle className="h-3 w-3 mr-1" />
                  Connection Failed
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>

        {/* OAuth Callback URL */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>OAuth Callback URL</CardTitle>
            <CardDescription>
              Add this URL to your Pinterest app's redirect URIs
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2">
              <Input
                value={supabaseCallbackUrl}
                readOnly
                className="font-mono text-sm"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={() => copyToClipboard(supabaseCallbackUrl)}
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Copy this URL and add it to your Pinterest Developer App settings under "Redirect URIs"
            </p>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button onClick={handleSave} disabled={saving} size="lg">
            {saving ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Save className="h-4 w-4 mr-2" />
            )}
            Save Settings
          </Button>
        </div>

        {/* Setup Instructions */}
        <Card className="border-0 shadow-lg bg-muted/30">
          <CardHeader>
            <CardTitle className="text-base">Quick Setup Guide</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
              <li>Create an app at Pinterest Developer Portal</li>
              <li>Copy your Client ID and Client Secret</li>
              <li>Add the OAuth Callback URL to your app's redirect URIs</li>
              <li>Enter credentials above and save</li>
              <li>
                Add <code className="px-1 py-0.5 rounded bg-muted text-foreground">PINTEREST_CLIENT_SECRET</code> to Supabase secrets
              </li>
              <li>Disable Sandbox Mode to enable real posting</li>
              <li>Test the connection to verify everything works</li>
            </ol>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default PinterestSettings;
