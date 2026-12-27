import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import Navbar from "@/components/Navbar";
import FooterNew from "@/components/FooterNew";
import { MiniPinPreview } from "@/components/schedule/MiniPinPreview";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { format, subDays, isAfter } from "date-fns";
import { History as HistoryIcon, Pin, Calendar, BarChart3, ExternalLink, Filter } from "lucide-react";
import { CompactLoader } from "@/components/ui/PageLoader";
import { SEOHead } from "@/components/seo/SEOHead";

const HistoryPage = () => {
  const { user } = useAuth();
  const [boardFilter, setBoardFilter] = useState<string>("all");
  const [dateFilter, setDateFilter] = useState<string>("all");

  const { data: postedPins, isLoading } = useQuery({
    queryKey: ["posted-pins", user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("scheduled_pins")
        .select("*")
        .eq("user_id", user.id)
        .eq("status", "posted")
        .order("posted_at", { ascending: false });
      if (error) throw error;
      return data || [];
    },
    enabled: !!user,
  });

  const boards = useMemo(() => {
    if (!postedPins) return [];
    const unique = [...new Set(postedPins.map((p) => p.board_name))];
    return unique.sort();
  }, [postedPins]);

  const filteredPins = useMemo(() => {
    if (!postedPins) return [];
    let filtered = postedPins;

    if (boardFilter !== "all") {
      filtered = filtered.filter((p) => p.board_name === boardFilter);
    }

    if (dateFilter !== "all") {
      const days = parseInt(dateFilter);
      const cutoff = subDays(new Date(), days);
      filtered = filtered.filter((p) => p.posted_at && isAfter(new Date(p.posted_at), cutoff));
    }

    return filtered;
  }, [postedPins, boardFilter, dateFilter]);

  const stats = useMemo(() => {
    if (!postedPins) return { total: 0, thisWeek: 0, thisMonth: 0, byBoard: {} as Record<string, number> };
    const now = new Date();
    const week = subDays(now, 7);
    const month = subDays(now, 30);

    const byBoard: Record<string, number> = {};
    let thisWeek = 0;
    let thisMonth = 0;

    postedPins.forEach((p) => {
      byBoard[p.board_name] = (byBoard[p.board_name] || 0) + 1;
      if (p.posted_at) {
        const d = new Date(p.posted_at);
        if (isAfter(d, week)) thisWeek++;
        if (isAfter(d, month)) thisMonth++;
      }
    });

    return { total: postedPins.length, thisWeek, thisMonth, byBoard };
  }, [postedPins]);

  return (
    <div className="min-h-screen bg-background">
      <SEOHead pagePath="/history" title="Posting History | PinGen Pro" description="View your posted Pinterest pins history." noIndex={true} />
      <Navbar />
      <main className="container mx-auto px-4 pt-28 pb-16">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold flex items-center justify-center gap-2">
              <HistoryIcon className="h-7 w-7 text-primary" />
              Posting History
            </h1>
            <p className="text-muted-foreground">All your posted Pinterest pins in one place</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-4 pb-3 text-center">
                <p className="text-2xl font-bold text-primary">{stats.total}</p>
                <p className="text-xs text-muted-foreground">Total Posted</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-4 pb-3 text-center">
                <p className="text-2xl font-bold text-primary">{stats.thisWeek}</p>
                <p className="text-xs text-muted-foreground">This Week</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-4 pb-3 text-center">
                <p className="text-2xl font-bold text-primary">{stats.thisMonth}</p>
                <p className="text-xs text-muted-foreground">This Month</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-4 pb-3 text-center">
                <p className="text-2xl font-bold text-primary">{boards.length}</p>
                <p className="text-xs text-muted-foreground">Boards Used</p>
              </CardContent>
            </Card>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3 items-center">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Select value={boardFilter} onValueChange={setBoardFilter}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="All Boards" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Boards</SelectItem>
                {boards.map((b) => (
                  <SelectItem key={b} value={b}>
                    {b} ({stats.byBoard[b] || 0})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={dateFilter} onValueChange={setDateFilter}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="All Time" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Time</SelectItem>
                <SelectItem value="7">Last 7 Days</SelectItem>
                <SelectItem value="30">Last 30 Days</SelectItem>
                <SelectItem value="90">Last 90 Days</SelectItem>
              </SelectContent>
            </Select>
            <Badge variant="secondary" className="ml-auto">
              {filteredPins.length} pins
            </Badge>
          </div>

          {/* Pin List */}
          {isLoading ? (
            <CompactLoader message="Loading posting history..." />
          ) : filteredPins.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <Pin className="h-12 w-12 mx-auto text-muted-foreground/40" />
              <p className="text-muted-foreground">No posted pins found</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredPins.map((pin) => {
                const pinData = pin.pin_data as any;
                return (
                  <Card key={pin.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex gap-4 items-start">
                        <MiniPinPreview
                          pin={{
                            title: pinData?.title || "",
                            description: pinData?.description || "",
                            imageUrl: pinData?.imageUrl,
                            templateVariant: pinData?.templateVariant,
                            brandName: pinData?.brandName,
                            websiteDisplay: pinData?.websiteDisplay,
                            websiteUrl: pinData?.websiteUrl,
                            palette: pinData?.palette,
                          }}
                          size="lg"
                        />
                        <div className="flex-1 min-w-0 space-y-1">
                          <h3 className="font-semibold text-sm line-clamp-2">{pinData?.title || "Untitled"}</h3>
                          <p className="text-xs text-muted-foreground line-clamp-2">{pinData?.description || ""}</p>
                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            <Badge variant="outline" className="text-xs">
                              <Calendar className="h-3 w-3 mr-1" />
                              {pin.board_name}
                            </Badge>
                            {pin.posted_at && (
                              <span className="text-xs text-muted-foreground">
                                {format(new Date(pin.posted_at), "MMM d, yyyy 'at' h:mm a")}
                              </span>
                            )}
                            {pin.pinterest_pin_id && (
                              <a
                                href={`https://www.pinterest.com/pin/${pin.pinterest_pin_id}/`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs text-primary hover:underline flex items-center gap-1"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <ExternalLink className="h-3 w-3" />
                                View on Pinterest
                              </a>
                            )}
                          </div>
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
      <FooterNew />
    </div>
  );
};

export default HistoryPage;
