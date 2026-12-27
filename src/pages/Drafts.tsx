import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import {
  Loader2,
  Trash2,
  Sparkles,
  ArrowLeft,
  FileText,
  Search,
  CheckSquare,
  Square,
  SortAsc,
  SortDesc,
  Calendar,
  X,
} from "lucide-react";
import { CompactLoader } from "@/components/ui/PageLoader";
import SEOHead from "@/components/seo/SEOHead";

type SortOption = "newest" | "oldest" | "title";

const Drafts = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const [drafts, setDrafts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!user) return;
    const fetchDrafts = async () => {
      setIsLoading(true);
      const { data, error } = await supabase
        .from("generated_pins")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching drafts:", error);
      } else {
        setDrafts(data || []);
      }
      setIsLoading(false);
    };
    fetchDrafts();
  }, [user]);

  // Filter & sort
  const filteredDrafts = useMemo(() => {
    let result = drafts;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((d) => {
        const pinData =
          typeof d.pin_data === "string" ? JSON.parse(d.pin_data) : d.pin_data;
        return (
          (pinData?.title || "").toLowerCase().includes(q) ||
          (pinData?.description || "").toLowerCase().includes(q)
        );
      });
    }

    result = [...result].sort((a, b) => {
      if (sortBy === "newest")
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      if (sortBy === "oldest")
        return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      // title
      const aData =
        typeof a.pin_data === "string" ? JSON.parse(a.pin_data) : a.pin_data;
      const bData =
        typeof b.pin_data === "string" ? JSON.parse(b.pin_data) : b.pin_data;
      return (aData?.title || "").localeCompare(bData?.title || "");
    });

    return result;
  }, [drafts, searchQuery, sortBy]);

  const allSelected =
    filteredDrafts.length > 0 &&
    filteredDrafts.every((d) => selectedIds.has(d.id));

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredDrafts.map((d) => d.id)));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const deleteDraft = async (id: string) => {
    const { error } = await supabase
      .from("generated_pins")
      .delete()
      .eq("id", id);
    if (error) {
      toast({
        title: "Error",
        description: "Failed to delete draft",
        variant: "destructive",
      });
    } else {
      setDrafts((prev) => prev.filter((d) => d.id !== id));
      setSelectedIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
      toast({ title: "Deleted", description: "Draft removed successfully" });
    }
  };

  const bulkDelete = async () => {
    if (selectedIds.size === 0) return;
    setIsDeleting(true);
    const ids = Array.from(selectedIds);
    const { error } = await supabase
      .from("generated_pins")
      .delete()
      .in("id", ids);
    if (error) {
      toast({
        title: "Error",
        description: "Failed to delete selected drafts",
        variant: "destructive",
      });
    } else {
      setDrafts((prev) => prev.filter((d) => !selectedIds.has(d.id)));
      setSelectedIds(new Set());
      toast({
        title: "Deleted",
        description: `${ids.length} draft${ids.length > 1 ? "s" : ""} removed`,
      });
    }
    setIsDeleting(false);
  };

  return (
    <div className="min-h-screen bg-muted/30 flex flex-col">
      <SEOHead
        pagePath="/drafts"
        title="My Drafts"
        description="View and manage your saved pin drafts."
      />
      <Navbar />
      <main className="flex-1 pt-28">
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigate(-1)}
              className="rounded-full"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-3 flex-1">
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shadow-lg shadow-primary/20">
                <FileText className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">My Drafts</h1>
                <p className="text-muted-foreground text-sm">
                  {drafts.length} saved pin{drafts.length !== 1 ? "s" : ""}
                </p>
              </div>
            </div>
          </div>

          {/* Toolbar */}
          {!isLoading && drafts.length > 0 && (
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search drafts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 h-10"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2"
                  >
                    <X className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                  </button>
                )}
              </div>

              {/* Sort */}
              <Select
                value={sortBy}
                onValueChange={(v) => setSortBy(v as SortOption)}
              >
                <SelectTrigger className="w-[160px] h-10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">
                    <span className="flex items-center gap-2">
                      <SortDesc className="h-3 w-3" /> Newest
                    </span>
                  </SelectItem>
                  <SelectItem value="oldest">
                    <span className="flex items-center gap-2">
                      <SortAsc className="h-3 w-3" /> Oldest
                    </span>
                  </SelectItem>
                  <SelectItem value="title">
                    <span className="flex items-center gap-2">
                      <SortAsc className="h-3 w-3" /> Title A-Z
                    </span>
                  </SelectItem>
                </SelectContent>
              </Select>

              {/* Select All / Bulk Delete */}
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={toggleSelectAll}
                  className="gap-2 h-10"
                >
                  {allSelected ? (
                    <CheckSquare className="h-4 w-4" />
                  ) : (
                    <Square className="h-4 w-4" />
                  )}
                  {allSelected ? "Deselect" : "Select All"}
                </Button>
                {selectedIds.size > 0 && (
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={bulkDelete}
                    disabled={isDeleting}
                    className="gap-2 h-10"
                  >
                    {isDeleting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}
                    Delete {selectedIds.size}
                  </Button>
                )}
              </div>
            </div>
          )}

          {/* Content */}
          {isLoading ? (
            <CompactLoader message="Loading drafts..." />
          ) : filteredDrafts.length === 0 ? (
            <Card className="bg-background/80 backdrop-blur-sm shadow-lg">
              <CardContent className="flex flex-col items-center justify-center py-16">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                  <Sparkles className="h-8 w-8 text-muted-foreground/50" />
                </div>
                <p className="text-muted-foreground mb-4">
                  {searchQuery
                    ? "No drafts match your search."
                    : "No drafts yet. Generate some pins first!"}
                </p>
                {!searchQuery && (
                  <Button
                    onClick={() => navigate("/generate")}
                    className="gap-2"
                  >
                    <Sparkles className="h-4 w-4" />
                    Generate Pins
                  </Button>
                )}
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredDrafts.map((draft) => {
                const pinData =
                  typeof draft.pin_data === "string"
                    ? JSON.parse(draft.pin_data)
                    : draft.pin_data;
                const isSelected = selectedIds.has(draft.id);

                return (
                  <Card
                    key={draft.id}
                    className={`bg-background/80 backdrop-blur-sm shadow-lg overflow-hidden group transition-all ${
                      isSelected
                        ? "ring-2 ring-primary border-primary"
                        : "hover:shadow-xl"
                    }`}
                  >
                    <CardContent className="p-0">
                      {/* Image / Preview */}
                      <div
                        className="relative aspect-[2/3] bg-muted flex items-center justify-center overflow-hidden cursor-pointer"
                        onClick={() => toggleSelect(draft.id)}
                      >
                        {pinData?.imageUrl ? (
                          <img
                            src={pinData.imageUrl}
                            alt={pinData?.title || "Pin"}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <FileText className="h-12 w-12 text-muted-foreground/30" />
                        )}

                        {/* Checkbox overlay */}
                        <div
                          className={`absolute top-2 left-2 transition-opacity ${
                            isSelected || selectedIds.size > 0
                              ? "opacity-100"
                              : "opacity-0 group-hover:opacity-100"
                          }`}
                        >
                          <div
                            className={`w-6 h-6 rounded-md border-2 flex items-center justify-center ${
                              isSelected
                                ? "bg-primary border-primary"
                                : "bg-background/80 border-border"
                            }`}
                          >
                            {isSelected && (
                              <svg
                                className="w-4 h-4 text-primary-foreground"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={3}
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            )}
                          </div>
                        </div>

                        {/* Template badge */}
                        {pinData?.templateId && (
                          <Badge
                            variant="secondary"
                            className="absolute top-2 right-2 text-[10px] bg-background/80 backdrop-blur-sm"
                          >
                            {pinData.templateId}
                          </Badge>
                        )}
                      </div>

                      {/* Info */}
                      <div className="p-3">
                        <h3 className="font-medium text-sm line-clamp-2 mb-1">
                          {pinData?.title || "Untitled Pin"}
                        </h3>
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
                          <Calendar className="h-3 w-3" />
                          {new Date(draft.created_at).toLocaleDateString()}
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1 text-xs"
                            onClick={() => navigate("/generate")}
                          >
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs text-destructive hover:bg-destructive/10"
                            onClick={() => deleteDraft(draft.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Drafts;
