import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import { SEOHead } from "@/components/seo/SEOHead";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Code, Key, Shield, Zap, Clock, AlertTriangle, Lock } from "lucide-react";
import { useSubscription } from "@/hooks/useSubscription";
import { useAuth } from "@/contexts/AuthContext";

const ApiDocs = () => {
  const { user } = useAuth();
  const { isBusiness, loading } = useSubscription();

  const showFullDocs = !user || isBusiness; // logged-out sees marketing, business sees full docs

  return (
    <div className="min-h-screen bg-background">
      <SEOHead pagePath="/api-docs" title="API Documentation | PinGen Pro" description="Integrate PinGen Pro into your workflow with our REST API. Generate pins, manage templates, and automate your Pinterest strategy." />
      <Navbar />
      <main className="container mx-auto px-4 pt-28 pb-16">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-3">
            <Badge variant="secondary" className="mb-2">Business Plan</Badge>
            <h1 className="text-4xl font-bold">API Documentation</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Integrate PinGen Pro into your workflow with our REST API. Generate pins, manage templates, and automate your Pinterest strategy programmatically.
            </p>
          </div>

          {/* Upgrade banner for logged-in non-business users */}
          {user && !isBusiness && !loading && (
            <Card className="border-primary/30 bg-primary/5">
              <CardContent className="pt-6 text-center space-y-3">
                <Lock className="h-8 w-8 text-primary mx-auto" />
                <h3 className="text-xl font-bold">API Access is a Business Plan Feature</h3>
                <p className="text-muted-foreground">
                  Upgrade to the Business plan to unlock full API access, generate API keys, and integrate PinGen Pro into your workflow.
                </p>
                <a href="/pricing" className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                  Upgrade to Business
                </a>
              </CardContent>
            </Card>
          )}

          {/* Authentication */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Key className="h-5 w-5 text-primary" />
                Authentication
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                All API requests require an API key passed in the <code className="px-1.5 py-0.5 rounded bg-muted font-mono text-sm">X-API-Key</code> header.
              </p>
              {showFullDocs ? (
                <>
                  <p className="text-sm text-muted-foreground mb-2">
                    <strong>Base URL:</strong> <code className="px-1.5 py-0.5 rounded bg-muted font-mono text-xs">https://api.pingen.pro</code> (via Cloudflare)
                  </p>
                  <p className="text-sm text-muted-foreground mb-3">
                    <strong>Direct URL:</strong> <code className="px-1.5 py-0.5 rounded bg-muted font-mono text-xs break-all">https://elkgyipcytryvnajiiaf.supabase.co/functions/v1/api-gateway</code>
                  </p>
                  <div className="bg-muted rounded-lg p-4 font-mono text-sm overflow-x-auto">
                    <pre>{`curl -X POST https://api.pingen.pro/v1/pins/generate \\
  -H "X-API-Key: pk_your_api_key_here" \\
  -H "Content-Type: application/json" \\
  -d '{"title": "My Pin", "template_id": "1"}'`}</pre>
                  </div>
                  <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
                    <AlertTriangle className="h-5 w-5 text-amber-500 mt-0.5 flex-shrink-0" />
                    <p className="text-sm">
                      Keep your API key secret. Never expose it in client-side code or public repositories. You can generate and manage keys from your <a href="/profile" className="text-primary underline">Profile page</a>.
                    </p>
                  </div>
                </>
              ) : (
                <p className="text-sm text-muted-foreground italic">Upgrade to Business to view full code examples.</p>
              )}
            </CardContent>
          </Card>

          {/* Rate Limits */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Rate Limits
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-muted/50 text-center">
                  <p className="text-2xl font-bold text-primary">1,000</p>
                  <p className="text-sm text-muted-foreground">Requests / day</p>
                </div>
                <div className="p-4 rounded-lg bg-muted/50 text-center">
                  <p className="text-2xl font-bold text-primary">60</p>
                  <p className="text-sm text-muted-foreground">Requests / minute</p>
                </div>
                <div className="p-4 rounded-lg bg-muted/50 text-center">
                  <p className="text-2xl font-bold text-primary">1 credit</p>
                  <p className="text-sm text-muted-foreground">Per generation</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                Rate limits reset daily at midnight UTC. Exceeding limits returns <code className="px-1 py-0.5 rounded bg-muted font-mono text-xs">429 Too Many Requests</code>.
              </p>
            </CardContent>
          </Card>

          {/* Endpoints — only for business or logged-out */}
          {showFullDocs ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="h-5 w-5 text-primary" />
                  Endpoints
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge className="bg-green-600">POST</Badge>
                    <code className="font-mono text-sm">/v1/pins/generate</code>
                  </div>
                  <p className="text-sm text-muted-foreground">Generate a pin image from a template with custom content.</p>
                  <div className="bg-muted rounded-lg p-4 font-mono text-sm overflow-x-auto">
                    <pre>{`{
  "title": "10 Tips for Pinterest SEO",
  "subtitle": "Boost your reach in 2025",
  "template_id": "1",
  "style": {
    "primary_color": "#E91E63",
    "font": "Playfair Display"
  }
}`}</pre>
                  </div>
                </div>
                <Separator />
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge className="bg-blue-600">GET</Badge>
                    <code className="font-mono text-sm">/v1/templates</code>
                  </div>
                  <p className="text-sm text-muted-foreground">List all available pin templates with preview URLs.</p>
                  <div className="bg-muted rounded-lg p-4 font-mono text-sm overflow-x-auto">
                    <pre>{`// Response
{
  "templates": [
    { "id": "1", "name": "Blog Post", "category": "blog" },
    { "id": "2", "name": "Recipe Card", "category": "food" }
  ],
  "total": 360
}`}</pre>
                  </div>
                </div>
                <Separator />
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Badge className="bg-blue-600">GET</Badge>
                    <code className="font-mono text-sm">/v1/usage</code>
                  </div>
                  <p className="text-sm text-muted-foreground">Check your current API usage and remaining daily quota.</p>
                  <div className="bg-muted rounded-lg p-4 font-mono text-sm overflow-x-auto">
                    <pre>{`// Response
{
  "daily_limit": 1000,
  "used_today": 42,
  "remaining": 958,
  "credits_remaining": 458
}`}</pre>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-dashed">
              <CardContent className="pt-6 text-center space-y-2">
                <Lock className="h-6 w-6 text-muted-foreground mx-auto" />
                <p className="font-medium">Endpoints & Code Examples</p>
                <p className="text-sm text-muted-foreground">Upgrade to Business to view all endpoint details and code examples.</p>
              </CardContent>
            </Card>
          )}

          {/* Error Codes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Error Codes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[
                  { code: "400", desc: "Bad Request — Invalid parameters" },
                  { code: "401", desc: "Unauthorized — Missing or invalid API key" },
                  { code: "403", desc: "Forbidden — API access not enabled on your plan" },
                  { code: "429", desc: "Too Many Requests — Rate limit exceeded" },
                  { code: "500", desc: "Internal Server Error — Something went wrong" },
                ].map((e) => (
                  <div key={e.code} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <Badge variant="outline" className="font-mono">{e.code}</Badge>
                    <span className="text-sm">{e.desc}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Get Started */}
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="pt-6 text-center space-y-3">
              <Zap className="h-8 w-8 text-primary mx-auto" />
              <h3 className="text-xl font-bold">Ready to get started?</h3>
              <p className="text-muted-foreground">
                API access is available on the Business plan. Generate your API key from your profile.
              </p>
              <div className="flex justify-center gap-3">
                <a href="/profile" className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                  Get API Key
                </a>
                <a href="/pricing" className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-accent">
                  View Plans
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <FooterNew />
    </div>
  );
};

export default ApiDocs;
