import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { format, subMonths, subDays, startOfDay, endOfDay, startOfMonth } from "date-fns";

interface MonthlyData {
  month: string;
  users: number;
  pins: number;
  revenue: number;
}

interface WeeklyData {
  day: string;
  value: number;
}

interface RecentActivity {
  id: string;
  user: string;
  action: string;
  time: string;
  type: "signup" | "upgrade" | "create" | "connect" | "schedule";
}

interface PerformanceMetrics {
  pinsToday: number;
  successRate: number;
  newSignups: number;
  scheduledPins: number;
}

interface TopTemplate {
  name: string;
  uses: number;
}

export function useAdminDashboardData() {
  // Fetch monthly analytics data
  const { data: analyticsData = [], isLoading: analyticsLoading } = useQuery({
    queryKey: ["admin-analytics"],
    queryFn: async (): Promise<MonthlyData[]> => {
      const months: MonthlyData[] = [];
      const now = new Date();

      for (let i = 6; i >= 0; i--) {
        const monthStart = startOfMonth(subMonths(now, i));
        const monthEnd = i === 0 ? now : startOfMonth(subMonths(now, i - 1));
        const monthName = format(monthStart, "MMM");

        // Get user signups for this month
        const { count: usersCount } = await supabase
          .from("profiles")
          .select("*", { count: "exact", head: true })
          .gte("created_at", monthStart.toISOString())
          .lt("created_at", monthEnd.toISOString());

        // Get pins created this month
        const { count: pinsCount } = await supabase
          .from("generated_pins")
          .select("*", { count: "exact", head: true })
          .gte("created_at", monthStart.toISOString())
          .lt("created_at", monthEnd.toISOString());

        months.push({
          month: monthName,
          users: usersCount || 0,
          pins: pinsCount || 0,
          revenue: 0, // Revenue would need Stripe integration to fetch
        });
      }

      return months;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // Fetch weekly activity data
  const { data: weeklyData = [], isLoading: weeklyLoading } = useQuery({
    queryKey: ["admin-weekly"],
    queryFn: async (): Promise<WeeklyData[]> => {
      const days: WeeklyData[] = [];
      const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const now = new Date();

      for (let i = 6; i >= 0; i--) {
        const date = subDays(now, i);
        const dayStart = startOfDay(date);
        const dayEnd = endOfDay(date);

        const { count } = await supabase
          .from("generated_pins")
          .select("*", { count: "exact", head: true })
          .gte("created_at", dayStart.toISOString())
          .lte("created_at", dayEnd.toISOString());

        days.push({
          day: dayNames[date.getDay()],
          value: count || 0,
        });
      }

      return days;
    },
    staleTime: 5 * 60 * 1000,
  });

  // Fetch recent activity
  const { data: recentActivity = [], isLoading: activityLoading } = useQuery({
    queryKey: ["admin-recent-activity"],
    queryFn: async (): Promise<RecentActivity[]> => {
      const activities: RecentActivity[] = [];

      // Get recent signups
      const { data: signups } = await supabase
        .from("profiles")
        .select("id, full_name, email, created_at")
        .order("created_at", { ascending: false })
        .limit(3);

      signups?.forEach((signup) => {
        activities.push({
          id: signup.id,
          user: signup.full_name || signup.email || "New User",
          action: "New signup",
          time: formatTimeAgo(new Date(signup.created_at)),
          type: "signup",
        });
      });

      // Get recent Pinterest connections
      const { data: connections } = await supabase
        .from("pinterest_accounts")
        .select("id, username, created_at, user_id")
        .eq("is_active", true)
        .order("created_at", { ascending: false })
        .limit(2);

      connections?.forEach((conn) => {
        activities.push({
          id: conn.id,
          user: conn.username || "User",
          action: "Connected Pinterest",
          time: formatTimeAgo(new Date(conn.created_at)),
          type: "connect",
        });
      });

      // Get recent scheduled pins
      const { data: scheduled } = await supabase
        .from("scheduled_pins")
        .select("id, created_at, user_id")
        .order("created_at", { ascending: false })
        .limit(2);

      if (scheduled && scheduled.length > 0) {
        // Group by user
        const userPins: Record<string, number> = {};
        scheduled.forEach((pin) => {
          userPins[pin.user_id] = (userPins[pin.user_id] || 0) + 1;
        });

        Object.entries(userPins).forEach(([userId, count], index) => {
          activities.push({
            id: `schedule-${index}`,
            user: "User",
            action: `Scheduled ${count} pin${count > 1 ? "s" : ""}`,
            time: formatTimeAgo(new Date(scheduled[0].created_at)),
            type: "schedule",
          });
        });
      }

      // Sort by time and limit
      return activities.slice(0, 5);
    },
    staleTime: 60 * 1000, // 1 minute
  });

  // Fetch performance metrics
  const { data: performanceMetrics, isLoading: metricsLoading } = useQuery({
    queryKey: ["admin-performance"],
    queryFn: async (): Promise<PerformanceMetrics> => {
      const today = new Date();
      const todayStart = startOfDay(today);
      const todayEnd = endOfDay(today);
      const last7Days = subDays(today, 7);

      // Pins created today
      const { count: pinsToday } = await supabase
        .from("generated_pins")
        .select("*", { count: "exact", head: true })
        .gte("created_at", todayStart.toISOString())
        .lte("created_at", todayEnd.toISOString());

      // Calculate success rate from scheduled pins
      const { data: scheduledStats } = await supabase
        .from("scheduled_pins")
        .select("status")
        .gte("created_at", last7Days.toISOString());

      const total = scheduledStats?.length || 0;
      const successful = scheduledStats?.filter((s) => s.status === "posted").length || 0;
      const successRate = total > 0 ? Math.round((successful / total) * 100) : 100;

      // New signups this week
      const { count: newSignups } = await supabase
        .from("profiles")
        .select("*", { count: "exact", head: true })
        .gte("created_at", last7Days.toISOString());

      // Pending scheduled pins
      const { count: scheduledPins } = await supabase
        .from("scheduled_pins")
        .select("*", { count: "exact", head: true })
        .eq("status", "pending");

      return {
        pinsToday: pinsToday || 0,
        successRate,
        newSignups: newSignups || 0,
        scheduledPins: scheduledPins || 0,
      };
    },
    staleTime: 60 * 1000,
  });

  // Fetch top templates (based on generated pins with template_id)
  const { data: topTemplates = [], isLoading: templatesLoading } = useQuery({
    queryKey: ["admin-top-templates"],
    queryFn: async (): Promise<TopTemplate[]> => {
      const { data } = await supabase
        .from("generated_pins")
        .select("template_id")
        .not("template_id", "is", null);

      if (!data) return [];

      // Count template usage
      const templateCounts: Record<string, number> = {};
      data.forEach((pin) => {
        if (pin.template_id) {
          templateCounts[pin.template_id] = (templateCounts[pin.template_id] || 0) + 1;
        }
      });

      // Sort and get top 3
      const sorted = Object.entries(templateCounts)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 3);

      return sorted.map(([name, uses]) => ({
        name: formatTemplateName(name),
        uses,
      }));
    },
    staleTime: 5 * 60 * 1000,
  });

  const isLoading = analyticsLoading || weeklyLoading || activityLoading || metricsLoading || templatesLoading;

  return {
    analyticsData,
    weeklyData,
    recentActivity,
    performanceMetrics: performanceMetrics || {
      pinsToday: 0,
      successRate: 100,
      newSignups: 0,
      scheduledPins: 0,
    },
    topTemplates,
    isLoading,
  };
}

function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins} min ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
  return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
}

function formatTemplateName(templateId: string): string {
  // Convert template IDs like "modern-minimal" to "Modern Minimal"
  return templateId
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
