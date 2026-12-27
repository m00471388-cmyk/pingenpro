import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Plus, Edit2, Trash2, Globe, Search } from "lucide-react";
import type { SEOSettings } from "@/hooks/useSEO";

interface PageSEOTableProps {
  onAddClick?: () => void;
}

const PageSEOTable = ({ onAddClick }: PageSEOTableProps) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const [editingSettings, setEditingSettings] = useState<SEOSettings | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    page_path: "",
    meta_title: "",
    meta_description: "",
    canonical_url: "",
    og_image: "",
    no_index: false,
    no_follow: false,
  });

  const { data: seoSettings, isLoading } = useQuery({
    queryKey: ["admin-seo-settings"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("seo_settings")
        .select("*")
        .order("page_path", { ascending: true });
      if (error) throw error;
      return data as SEOSettings[];
    },
  });

  const saveSEOMutation = useMutation({
    mutationFn: async (settings: Partial<SEOSettings>) => {
      if (editingSettings) {
        const { error } = await supabase
          .from("seo_settings")
          .update({
            page_path: settings.page_path,
            meta_title: settings.meta_title,
            meta_description: settings.meta_description,
            canonical_url: settings.canonical_url,
            og_image: settings.og_image,
            no_index: settings.no_index,
            no_follow: settings.no_follow,
          })
          .eq("id", editingSettings.id);
        if (error) throw error;
      } else {
        const newSettings = {
          page_path: settings.page_path!,
          meta_title: settings.meta_title,
          meta_description: settings.meta_description,
          canonical_url: settings.canonical_url,
          og_image: settings.og_image,
          no_index: settings.no_index ?? false,
          no_follow: settings.no_follow ?? false,
        };
        const { error } = await supabase.from("seo_settings").insert(newSettings);
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-seo-settings"] });
      setIsDialogOpen(false);
      setEditingSettings(null);
      toast({ title: editingSettings ? "SEO settings updated" : "SEO settings created" });
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const deleteSEOMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("seo_settings").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-seo-settings"] });
      toast({ title: "SEO settings deleted" });
    },
  });

  const handleEdit = (settings: SEOSettings) => {
    setEditingSettings(settings);
    setFormData({
      page_path: settings.page_path,
      meta_title: settings.meta_title || "",
      meta_description: settings.meta_description || "",
      canonical_url: settings.canonical_url || "",
      og_image: settings.og_image || "",
      no_index: settings.no_index,
      no_follow: settings.no_follow,
    });
    setIsDialogOpen(true);
  };

  const handleCreate = () => {
    setEditingSettings(null);
    setFormData({
      page_path: "",
      meta_title: "",
      meta_description: "",
      canonical_url: "",
      og_image: "",
      no_index: false,
      no_follow: false,
    });
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    saveSEOMutation.mutate({
      page_path: formData.page_path,
      meta_title: formData.meta_title || null,
      meta_description: formData.meta_description || null,
      canonical_url: formData.canonical_url || null,
      og_image: formData.og_image || null,
      no_index: formData.no_index,
      no_follow: formData.no_follow,
    });
  };

  const staticPages = ["/", "/features", "/pricing", "/about", "/contact", "/blog", "/templates"];
  const existingPaths = seoSettings?.map((s) => s.page_path) || [];
  const missingPages = staticPages.filter((p) => !existingPaths.includes(p));

  return (
    <>
      {missingPages.length > 0 && (
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <Search className="h-5 w-5 text-amber-600" />
              <div>
                <p className="font-medium text-amber-900">Missing SEO Settings</p>
                <p className="text-sm text-amber-700">
                  {missingPages.length} pages don't have custom SEO settings
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              {missingPages.slice(0, 3).map((path) => (
                <Badge key={path} variant="outline" className="bg-background">
                  {path}
                </Badge>
              ))}
              {missingPages.length > 3 && (
                <Badge variant="outline" className="bg-background">
                  +{missingPages.length - 3} more
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" />
              Page SEO Settings
            </CardTitle>
            <CardDescription>Manage meta tags, titles, and descriptions for each page</CardDescription>
          </div>
          <Button onClick={handleCreate}>
            <Plus className="h-4 w-4 mr-2" />
            Add Page
          </Button>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Page Path</TableHead>
                  <TableHead>Meta Title</TableHead>
                  <TableHead>Index Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {seoSettings?.map((settings) => (
                  <TableRow key={settings.id}>
                    <TableCell className="font-mono text-sm">{settings.page_path}</TableCell>
                    <TableCell className="max-w-xs truncate">
                      {settings.meta_title || <span className="text-muted-foreground">Default</span>}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Badge variant={settings.no_index ? "destructive" : "default"}>
                          {settings.no_index ? "noindex" : "index"}
                        </Badge>
                        <Badge variant={settings.no_follow ? "destructive" : "secondary"}>
                          {settings.no_follow ? "nofollow" : "follow"}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="sm" onClick={() => handleEdit(settings)}>
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteSEOMutation.mutate(settings.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {seoSettings?.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                      No SEO settings configured yet
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingSettings ? "Edit SEO Settings" : "Add Page SEO"}</DialogTitle>
            <DialogDescription>Configure SEO metadata for a specific page</DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="page_path">Page Path</Label>
              <Input
                id="page_path"
                value={formData.page_path}
                onChange={(e) => setFormData({ ...formData, page_path: e.target.value })}
                placeholder="e.g., /pricing"
                disabled={!!editingSettings}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="meta_title">Meta Title</Label>
              <Input
                id="meta_title"
                value={formData.meta_title}
                onChange={(e) => setFormData({ ...formData, meta_title: e.target.value })}
                maxLength={60}
              />
              <p className="text-xs text-muted-foreground">{formData.meta_title.length}/60 characters</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="meta_description">Meta Description</Label>
              <Textarea
                id="meta_description"
                value={formData.meta_description}
                onChange={(e) => setFormData({ ...formData, meta_description: e.target.value })}
                maxLength={160}
                rows={3}
              />
              <p className="text-xs text-muted-foreground">{formData.meta_description.length}/160 characters</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="canonical_url">Canonical URL</Label>
              <Input
                id="canonical_url"
                value={formData.canonical_url}
                onChange={(e) => setFormData({ ...formData, canonical_url: e.target.value })}
                placeholder="https://..."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="og_image">OG Image URL</Label>
              <Input
                id="og_image"
                value={formData.og_image}
                onChange={(e) => setFormData({ ...formData, og_image: e.target.value })}
                placeholder="https://..."
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="no_index">No Index (hide from search engines)</Label>
              <Switch
                id="no_index"
                checked={formData.no_index}
                onCheckedChange={(checked) => setFormData({ ...formData, no_index: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="no_follow">No Follow (don't follow links)</Label>
              <Switch
                id="no_follow"
                checked={formData.no_follow}
                onCheckedChange={(checked) => setFormData({ ...formData, no_follow: checked })}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={saveSEOMutation.isPending}>
              {saveSEOMutation.isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              {editingSettings ? "Update" : "Create"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default PageSEOTable;
