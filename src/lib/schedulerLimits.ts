import { supabase } from "@/integrations/supabase/client";

// Default Smart Posting Protection constants
export const DEFAULT_LIMITS = {
  MAX_PINS_PER_DAY: 10,
  MAX_PINS_PER_HOUR: 2,
  MIN_GAP_MINUTES: 30,
  MAX_PINS_PER_URL_PER_DAY: 2,
  MAX_PINS_PER_BOARD_PER_DAY: 3,
} as const;

export interface SchedulerLimits {
  enabled: boolean;
  MAX_PINS_PER_DAY: number;
  MAX_PINS_PER_HOUR: number;
  MIN_GAP_MINUTES: number;
  MAX_PINS_PER_URL_PER_DAY: number;
  MAX_PINS_PER_BOARD_PER_DAY: number;
}

// Mutable LIMITS that get populated from DB
export let LIMITS: SchedulerLimits = { enabled: false, ...DEFAULT_LIMITS };

/**
 * Fetch scheduler limits from app_config (admin-configurable).
 * Falls back to defaults if not set.
 */
export async function fetchSchedulerLimits(): Promise<SchedulerLimits> {
  try {
    const { data } = await supabase
      .from("app_config")
      .select("value")
      .eq("key", "scheduler_limits")
      .maybeSingle();

    if (data?.value && typeof data.value === "object") {
      const v = data.value as Record<string, unknown>;
      LIMITS = {
        enabled: v.rate_limits_enabled === true,
        MAX_PINS_PER_DAY: (v.max_pins_per_day as number) ?? DEFAULT_LIMITS.MAX_PINS_PER_DAY,
        MAX_PINS_PER_HOUR: (v.max_pins_per_hour as number) ?? DEFAULT_LIMITS.MAX_PINS_PER_HOUR,
        MIN_GAP_MINUTES: (v.min_gap_minutes as number) ?? DEFAULT_LIMITS.MIN_GAP_MINUTES,
        MAX_PINS_PER_URL_PER_DAY: (v.max_pins_per_url_per_day as number) ?? DEFAULT_LIMITS.MAX_PINS_PER_URL_PER_DAY,
        MAX_PINS_PER_BOARD_PER_DAY: (v.max_pins_per_board_per_day as number) ?? DEFAULT_LIMITS.MAX_PINS_PER_BOARD_PER_DAY,
      };
    }
  } catch (e) {
    console.error("Failed to fetch scheduler limits:", e);
  }
  return LIMITS;
}

export interface SafetyCheckResult {
  allowed: boolean;
  warnings: string[];
  errors: string[];
}

/**
 * Get the start and end of a given day in UTC
 */
function getDayBounds(date: Date) {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  const end = new Date(date);
  end.setHours(23, 59, 59, 999);
  return { start: start.toISOString(), end: end.toISOString() };
}

/**
 * Fetch existing scheduled/posted pins for a user on a specific day
 */
async function getPinsForDay(userId: string, date: Date) {
  const { start, end } = getDayBounds(date);

  const { data, error } = await supabase
    .from("scheduled_pins")
    .select("id, board_id, scheduled_for, pin_data, status")
    .eq("user_id", userId)
    .in("status", ["pending", "posted", "processing"])
    .gte("scheduled_for", start)
    .lte("scheduled_for", end);

  if (error) {
    console.error("Error fetching day pins:", error);
    return [];
  }
  return data || [];
}

/**
 * Check safety limits before scheduling a single pin
 */
export async function checkSinglePinSafety(
  userId: string,
  scheduledFor: Date,
  boardId: string,
  websiteUrl?: string
): Promise<SafetyCheckResult> {
  const warnings: string[] = [];
  const errors: string[] = [];

  // If rate limiting is disabled, allow everything
  if (!LIMITS.enabled) {
    return { allowed: true, warnings: [], errors: [] };
  }

  const existingPins = await getPinsForDay(userId, scheduledFor);

  // 1. Daily limit
  if (existingPins.length >= LIMITS.MAX_PINS_PER_DAY) {
    errors.push(
      `You've reached your daily posting limit (${existingPins.length}/${LIMITS.MAX_PINS_PER_DAY}). Try scheduling for tomorrow.`
    );
  }

  // 2. Per-hour limit
  const pinHour = scheduledFor.getHours();
  const sameHourPins = existingPins.filter((p) => {
    const h = new Date(p.scheduled_for).getHours();
    return h === pinHour;
  });
  if (sameHourPins.length >= LIMITS.MAX_PINS_PER_HOUR) {
    errors.push(
      `Max ${LIMITS.MAX_PINS_PER_HOUR} pins per hour. This hour already has ${sameHourPins.length}.`
    );
  }

  // 3. Min gap
  const scheduledTime = scheduledFor.getTime();
  const tooClose = existingPins.some((p) => {
    const diff = Math.abs(new Date(p.scheduled_for).getTime() - scheduledTime);
    return diff > 0 && diff < LIMITS.MIN_GAP_MINUTES * 60 * 1000;
  });
  if (tooClose) {
    warnings.push(
      `Another pin is scheduled within ${LIMITS.MIN_GAP_MINUTES} minutes. Pinterest recommends spacing pins apart.`
    );
  }

  // 4. Per-board limit
  const boardPins = existingPins.filter((p) => p.board_id === boardId);
  if (boardPins.length >= LIMITS.MAX_PINS_PER_BOARD_PER_DAY) {
    errors.push(
      `Board limit reached (${boardPins.length}/${LIMITS.MAX_PINS_PER_BOARD_PER_DAY} pins/day). Use a different board.`
    );
  }

  // 5. Per-URL limit
  if (websiteUrl) {
    const urlPins = existingPins.filter((p) => {
      const pd = p.pin_data as Record<string, unknown> | null;
      return pd?.websiteUrl === websiteUrl;
    });
    if (urlPins.length >= LIMITS.MAX_PINS_PER_URL_PER_DAY) {
      warnings.push(
        `You've already scheduled ${urlPins.length} pin(s) with this URL today. Pinterest may flag repeated URLs.`
      );
    }
  }

  return {
    allowed: errors.length === 0,
    warnings,
    errors,
  };
}

/**
 * Validate a bulk schedule set of dates against safety limits.
 * Returns per-pin results + overall summary.
 */
export function validateBulkSchedule(
  dates: Date[],
  boardId: string
): { dailyCounts: Record<string, number>; overLimitDays: string[] } {
  const dailyCounts: Record<string, number> = {};

  for (const d of dates) {
    const key = d.toISOString().split("T")[0];
    dailyCounts[key] = (dailyCounts[key] || 0) + 1;
  }

  const overLimitDays = Object.entries(dailyCounts)
    .filter(([, count]) => count > LIMITS.MAX_PINS_PER_DAY)
    .map(([day]) => day);

  return { dailyCounts, overLimitDays };
}

/**
 * Auto-correct a bulk schedule to respect safety limits.
 * Takes raw dates and redistributes overflows to subsequent days.
 */
export function autoCorrectBulkSchedule(
  startDate: Date,
  pinCount: number,
  intervalMinutes: number
): Date[] {
  const safeInterval = Math.max(intervalMinutes, LIMITS.MIN_GAP_MINUTES);
  const dates: Date[] = [];
  let currentTime = new Date(startDate);

  for (let i = 0; i < pinCount; i++) {
    // Check how many pins are already on this day
    const dayKey = currentTime.toISOString().split("T")[0];
    const pinsOnDay = dates.filter(
      (d) => d.toISOString().split("T")[0] === dayKey
    ).length;

    if (pinsOnDay >= LIMITS.MAX_PINS_PER_DAY) {
      // Move to next day at 8 AM
      const nextDay = new Date(currentTime);
      nextDay.setDate(nextDay.getDate() + 1);
      nextDay.setHours(8, 0, 0, 0);
      currentTime = nextDay;
    }

    // Add random offset of +/- 5-15 minutes to make posting look natural
    const randomOffset = Math.floor(Math.random() * 11) - 5; // -5 to +5 minutes
    const pinTime = new Date(currentTime.getTime() + randomOffset * 60 * 1000);
    dates.push(pinTime);

    // Advance by interval
    currentTime = new Date(currentTime.getTime() + safeInterval * 60 * 1000);

    // If we've gone past 11 PM, move to next day
    if (currentTime.getHours() >= 23) {
      const nextDay = new Date(currentTime);
      nextDay.setDate(nextDay.getDate() + 1);
      nextDay.setHours(8, 0, 0, 0);
      currentTime = nextDay;
    }
  }

  return dates;
}
