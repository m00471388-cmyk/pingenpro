import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Activity, AlertTriangle, Clock, Zap } from "lucide-react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { format, subDays, startOfDay } from "date-fns";

type TimeRange = "today" | "7days" | "30days";

const getStartDate = (range: TimeRange) => {
  if (range === "today") return startOfDay(new Date()).toISOString();
  if (range === "7days") return subDays(new Date(), 7).toISOString();
  return subDays(new Date(), 30).toISOString();
};

const ApiMonitoring = () => {
  const [timeRange, setTimeRange] = useState<TimeRange>("today");
  const startDate = getStartDate(timeRange);

  // Summary stats
  const { data: logs = [] } = useQuery({
    queryKey: ["api-monitoring-logs", timeRange],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("api_request_logs")
        .select("*")
        .gte("created_at", startDate)
        .order("created_at", { ascending: false })
        .limit(1000);
      if (error) throw error;
      return data || [];
    },
    refetchInterval: 30000,
  });

  // Recent errors
  const { data: recentErrors = [] } = useQuery({
    queryKey: ["api-monitoring-errors", timeRange],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("api_request_logs")
        .select("*")
        .gte("created_at", startDate)
        .gte("status_code", 400)
        .order("created_at", { ascending: false })
        .limit(20);
      if (error) throw error;
      return data || [];
    },
    refetchInterval: 30000,
  });

  // Compute stats
  const totalRequests = logs.length;
  const errorCount = logs.filter((l) => l.status_code >= 400).length;
  const errorRate = totalRequests > 0 ? ((errorCount / totalRequests) * 100).toFixed(1) : "0";
  const avgResponseTime = totalRequests > 0
    ? Math.round(logs.reduce((sum, l) => sum + (l.response_time_ms || 0), 0) / totalRequests)
    : 0;
  const creditsUsed = logs.reduce((sum, l) => sum + (l.credits_used || 0), 0);

  // Volume chart data
  const volumeData = (() => {
    const buckets: Record<string, { label: string; requests: number; errors: number }> = {};
    const isToday = timeRange === "today";

    logs.forEach((l) => {
      const d = new Date(l.created_at);
      const key = isToday
        ? format(d, "HH:00")
        : format(d, "MM/dd");
      if (!buckets[key]) buckets[key] = { label: key, requests: 0, errors: 0 };
      buckets[key].requests++;
      if (l.status_code >= 400) buckets[key].errors++;
    });

    return Object.values(buckets).sort((a, b) => a.label.localeCompare(b.label));
  })();

  // Endpoint breakdown
  const endpointData = (() => {
    const map: Record<string, number> = {};
    logs.forEach((l) => {
      map[l.endpoint] = (map[l.endpoint] || 0) + 1;
    });
    return Object.entries(map).map(([name, count]) => ({ name, count }));
  })();

  // Per-key stats
  const keyStats = (() => {
    const map: Record<string, { key_id: string; total: number; errors: number; credits: number }> = {};
    logs.forEach((l) => {
      const kid = l.api_key_id || "unknown";
      if (!map[kid]) map[kid] = { key_id: kid, total: 0, errors: 0, credits: 0 };
      map[kid].total++;
      if (l.status_code >= 400) map[kid].errors++;
      map[kid].credits += l.credits_used || 0;
    });
    return Object.values(map).sort((a, b) => b.total - a.total).slice(0, 10);
  })();

  return (
    <AdminLayout title="API Monitoring" description="Real-time API gateway usage, errors and credits">
      {/* Time range selector */}
      <div className="flex gap-2 mb-6">
        {(["today", "7days", "30days"] as TimeRange[]).map((r) => (
          <Button key={r} variant={timeRange === r ? "default" : "outline"} size="sm" onClick={() => setTimeRange(r)}>
            {r === "today" ? "Today" : r === "7days" ? "7 Days" : "30 Days"}
          </Button>
        ))}
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Requests</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent><p className="text-2xl font-bold">{totalRequests.toLocaleString()}</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Error Rate</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent><p className="text-2xl font-bold">{errorRate}%</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg Response Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent><p className="text-2xl font-bold">{avgResponseTime}ms</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Credits Used</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent><p className="text-2xl font-bold">{creditsUsed}</p></CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader><CardTitle className="text-base">Request Volume</CardTitle></CardHeader>
          <CardContent className="h-[260px]">
            {volumeData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={volumeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="label" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Area type="monotone" dataKey="requests" stroke="hsl(var(--primary))" fill="hsl(var(--primary) / 0.2)" />
                  <Area type="monotone" dataKey="errors" stroke="hsl(var(--destructive))" fill="hsl(var(--destructive) / 0.2)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-muted-foreground">No data yet</div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Endpoint Breakdown</CardTitle></CardHeader>
          <CardContent className="h-[260px]">
            {endpointData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={endpointData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" fontSize={11} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-muted-foreground">No data yet</div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Top API Keys */}
      <Card className="mb-8">
        <CardHeader><CardTitle className="text-base">Top API Keys</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Key ID</TableHead>
                <TableHead>Requests</TableHead>
                <TableHead>Errors</TableHead>
                <TableHead>Credits</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {keyStats.length === 0 ? (
                <TableRow><TableCell colSpan={4} className="text-center text-muted-foreground">No data</TableCell></TableRow>
              ) : keyStats.map((k) => (
                <TableRow key={k.key_id}>
                  <TableCell className="font-mono text-xs">{k.key_id.slice(0, 8)}…</TableCell>
                  <TableCell>{k.total}</TableCell>
                  <TableCell>{k.errors}</TableCell>
                  <TableCell>{k.credits}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Recent Errors */}
      <Card>
        <CardHeader><CardTitle className="text-base">Recent Errors</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Time</TableHead>
                <TableHead>Endpoint</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Error</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentErrors.length === 0 ? (
                <TableRow><TableCell colSpan={4} className="text-center text-muted-foreground">No errors</TableCell></TableRow>
              ) : recentErrors.map((e) => (
                <TableRow key={e.id}>
                  <TableCell className="text-xs whitespace-nowrap">{format(new Date(e.created_at), "MMM dd HH:mm:ss")}</TableCell>
                  <TableCell className="font-mono text-xs">{e.endpoint}</TableCell>
                  <TableCell>
                    <Badge variant={e.status_code >= 500 ? "destructive" : "secondary"}>{e.status_code}</Badge>
                  </TableCell>
                  <TableCell className="text-xs max-w-[200px] truncate">{e.error_message || "—"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </AdminLayout>
  );
};

export default ApiMonitoring;
