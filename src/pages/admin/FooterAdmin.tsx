import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { 
  Link2, 
  Plus, 
  Trash2, 
  Loader2, 
  GripVertical,
  Pencil,
  Save,
  X
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface FooterLink {
  id: string;
  category: string;
  label: string;
  href: string;
  icon_name: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
}

const iconOptions = [
  "Sparkles", "CreditCard", "Layers", "Wand2", "Building2", 
  "Mail", "BookOpen", "Shield", "FileCheck", "Users",
  "Home", "Settings", "HelpCircle", "Info", "ExternalLink"
];

const categoryOptions = ["product", "company", "legal", "resources"];

const FooterAdmin = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [editingLink, setEditingLink] = useState<FooterLink | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newLink, setNewLink] = useState({
    category: "product",
    label: "",
    href: "",
    icon_name: "Link2",
    is_active: true,
  });

  const { data: footerLinks, isLoading } = useQuery({
    queryKey: ["footer-links-admin"],
    queryFn: async (): Promise<FooterLink[]> => {
      const { data, error } = await supabase
        .from("footer_links")
        .select("*")
        .order("category")
        .order("sort_order");

      if (error) throw error;
      return data || [];
    },
  });

  const addMutation = useMutation({
    mutationFn: async (link: typeof newLink) => {
      const maxSort = footerLinks
        ?.filter(l => l.category === link.category)
        .reduce((max, l) => Math.max(max, l.sort_order), -1) ?? -1;

      const { error } = await supabase
        .from("footer_links")
        .insert({
          ...link,
          sort_order: maxSort + 1,
        });

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["footer-links-admin"] });
      queryClient.invalidateQueries({ queryKey: ["footer-links"] });
      setShowAddDialog(false);
      setNewLink({ category: "product", label: "", href: "", icon_name: "Link2", is_active: true });
      toast({ title: "Link Added", description: "Footer link has been added successfully." });
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (link: FooterLink) => {
      const { error } = await supabase
        .from("footer_links")
        .update({
          category: link.category,
          label: link.label,
          href: link.href,
          icon_name: link.icon_name,
          is_active: link.is_active,
        })
        .eq("id", link.id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["footer-links-admin"] });
      queryClient.invalidateQueries({ queryKey: ["footer-links"] });
      setEditingLink(null);
      toast({ title: "Link Updated", description: "Footer link has been updated." });
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("footer_links")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["footer-links-admin"] });
      queryClient.invalidateQueries({ queryKey: ["footer-links"] });
      toast({ title: "Link Deleted", description: "Footer link has been removed." });
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const groupedLinks = footerLinks?.reduce((acc, link) => {
    if (!acc[link.category]) acc[link.category] = [];
    acc[link.category].push(link);
    return acc;
  }, {} as Record<string, FooterLink[]>) || {};

  return (
    <AdminLayout
      title="Footer Links"
      description="Manage footer navigation links"
      actions={
        <Button onClick={() => setShowAddDialog(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Link
        </Button>
      }
    >
      {isLoading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <div className="space-y-6">
          {categoryOptions.map((category) => (
            <Card key={category}>
              <CardHeader>
                <CardTitle className="capitalize">{category}</CardTitle>
                <CardDescription>
                  {groupedLinks[category]?.length || 0} link{(groupedLinks[category]?.length || 0) !== 1 ? "s" : ""}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!groupedLinks[category]?.length ? (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No links in this category
                  </p>
                ) : (
                  <div className="space-y-2">
                    {groupedLinks[category]?.map((link) => (
                      <div
                        key={link.id}
                        className={`flex items-center justify-between p-3 rounded-lg border ${
                          !link.is_active ? "opacity-50" : ""
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <GripVertical className="h-4 w-4 text-muted-foreground cursor-move" />
                          <div>
                            <p className="font-medium">{link.label}</p>
                            <p className="text-sm text-muted-foreground">{link.href}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={link.is_active}
                            onCheckedChange={(checked) => 
                              updateMutation.mutate({ ...link, is_active: checked })
                            }
                          />
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setEditingLink(link)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive"
                            onClick={() => deleteMutation.mutate(link.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Add Link Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Footer Link</DialogTitle>
            <DialogDescription>Create a new navigation link for the footer</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Category</Label>
              <Select
                value={newLink.category}
                onValueChange={(value) => setNewLink({ ...newLink, category: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categoryOptions.map((cat) => (
                    <SelectItem key={cat} value={cat} className="capitalize">
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Label</Label>
              <Input
                value={newLink.label}
                onChange={(e) => setNewLink({ ...newLink, label: e.target.value })}
                placeholder="Link text"
              />
            </div>
            <div className="space-y-2">
              <Label>URL</Label>
              <Input
                value={newLink.href}
                onChange={(e) => setNewLink({ ...newLink, href: e.target.value })}
                placeholder="/page or https://..."
              />
            </div>
            <div className="space-y-2">
              <Label>Icon</Label>
              <Select
                value={newLink.icon_name || ""}
                onValueChange={(value) => setNewLink({ ...newLink, icon_name: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select icon" />
                </SelectTrigger>
                <SelectContent>
                  {iconOptions.map((icon) => (
                    <SelectItem key={icon} value={icon}>
                      {icon}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => addMutation.mutate(newLink)}
              disabled={!newLink.label || !newLink.href || addMutation.isPending}
            >
              {addMutation.isPending && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
              Add Link
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Link Dialog */}
      <Dialog open={!!editingLink} onOpenChange={() => setEditingLink(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Footer Link</DialogTitle>
            <DialogDescription>Update the link details</DialogDescription>
          </DialogHeader>
          {editingLink && (
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Category</Label>
                <Select
                  value={editingLink.category}
                  onValueChange={(value) => setEditingLink({ ...editingLink, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categoryOptions.map((cat) => (
                      <SelectItem key={cat} value={cat} className="capitalize">
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Label</Label>
                <Input
                  value={editingLink.label}
                  onChange={(e) => setEditingLink({ ...editingLink, label: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>URL</Label>
                <Input
                  value={editingLink.href}
                  onChange={(e) => setEditingLink({ ...editingLink, href: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Icon</Label>
                <Select
                  value={editingLink.icon_name || ""}
                  onValueChange={(value) => setEditingLink({ ...editingLink, icon_name: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select icon" />
                  </SelectTrigger>
                  <SelectContent>
                    {iconOptions.map((icon) => (
                      <SelectItem key={icon} value={icon}>
                        {icon}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingLink(null)}>
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
            <Button
              onClick={() => editingLink && updateMutation.mutate(editingLink)}
              disabled={updateMutation.isPending}
            >
              {updateMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Save className="h-4 w-4 mr-2" />
              )}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
};

export default FooterAdmin;
