import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar as CalendarIcon, Loader2, Clock, Sparkles, Plus, X, Globe, ShieldCheck, AlertTriangle } from "lucide-react";
import { format, addMinutes, addHours, addDays, startOfWeek } from "date-fns";
import { cn } from "@/lib/utils";
import { PinData } from "./types";
import { usePinterestAccount } from "@/hooks/usePinterestAccount";
import { useScheduledPins } from "@/hooks/useScheduledPins";
import { useToast } from "@/hooks/use-toast";
import { LIMITS, autoCorrectBulkSchedule, validateBulkSchedule } from "@/lib/schedulerLimits";

interface BulkScheduleModalProps {
  pins: PinData[];
  isOpen: boolean;
  onClose: () => void;
  onScheduleComplete?: () => void;
}

const DAYS_OF_WEEK = [
  { value: 1, label: "Mon" },
  { value: 2, label: "Tue" },
  { value: 3, label: "Wed" },
  { value: 4, label: "Thu" },
  { value: 5, label: "Fri" },
  { value: 6, label: "Sat" },
  { value: 0, label: "Sun" },
];

const COMMON_TIMEZONES = [
  { value: "America/New_York", label: "Eastern Time (ET)" },
  { value: "America/Chicago", label: "Central Time (CT)" },
  { value: "America/Denver", label: "Mountain Time (MT)" },
  { value: "America/Los_Angeles", label: "Pacific Time (PT)" },
  { value: "America/Anchorage", label: "Alaska Time" },
  { value: "Pacific/Honolulu", label: "Hawaii Time" },
  { value: "Europe/London", label: "London (GMT/BST)" },
  { value: "Europe/Paris", label: "Paris (CET/CEST)" },
  { value: "Europe/Berlin", label: "Berlin (CET/CEST)" },
  { value: "Asia/Tokyo", label: "Tokyo (JST)" },
  { value: "Asia/Shanghai", label: "Shanghai (CST)" },
  { value: "Asia/Kolkata", label: "India (IST)" },
  { value: "Australia/Sydney", label: "Sydney (AEST/AEDT)" },
  { value: "Pacific/Auckland", label: "Auckland (NZST/NZDT)" },
  { value: "UTC", label: "UTC" },
];

// Safe interval options only (min 30 minutes)
const INTERVAL_OPTIONS = [
  { value: "30", label: "30 minutes" },
  { value: "60", label: "1 hour" },
  { value: "120", label: "2 hours" },
  { value: "240", label: "4 hours" },
  { value: "480", label: "8 hours" },
  { value: "1440", label: "24 hours (1 per day)" },
];

export const BulkScheduleModal = ({
  pins,
  isOpen,
  onClose,
  onScheduleComplete,
}: BulkScheduleModalProps) => {
  const { toast } = useToast();
  const { account, boards, isLoading: isLoadingAccount } = usePinterestAccount();
  const { schedulePin } = useScheduledPins();

  const [selectedBoardId, setSelectedBoardId] = useState<string>("");
  const [isScheduling, setIsScheduling] = useState(false);
  const [scheduledCount, setScheduledCount] = useState(0);
  const [scheduleMode, setScheduleMode] = useState<"simple" | "recurring">("simple");
  const [selectedTimezone, setSelectedTimezone] = useState(
    Intl.DateTimeFormat().resolvedOptions().timeZone
  );

  // Simple mode state
  const [startDate, setStartDate] = useState<Date | undefined>(addHours(new Date(), 1));
  const [intervalMinutes, setIntervalMinutes] = useState<number>(60);

  // Recurring mode state
  const [selectedDays, setSelectedDays] = useState<number[]>([1, 2, 3, 4, 5]);
  const [timeSlots, setTimeSlots] = useState<string[]>(["13:00"]);
  const [pinsPerSlot, setPinsPerSlot] = useState<number>(2);
  const [numberOfWeeks, setNumberOfWeeks] = useState<number>(1);

  const selectedBoard = boards.find((b) => b.board_id === selectedBoardId);

  // Calculate scheduled dates for recurring mode
  const calculateRecurringSchedule = () => {
    const slots: Date[] = [];
    const today = new Date();
    const startOfThisWeek = startOfWeek(today, { weekStartsOn: 1 });

    for (let week = 0; week < numberOfWeeks; week++) {
      for (const dayOfWeek of selectedDays.sort((a, b) => a - b)) {
        const daysToAdd = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
        const targetDate = addDays(startOfThisWeek, daysToAdd + (week * 7));

        if (targetDate < today && week === 0) continue;

        for (const timeSlot of timeSlots) {
          const [hours, minutes] = timeSlot.split(":").map(Number);
          const slotDate = new Date(targetDate);
          slotDate.setHours(hours, minutes, 0, 0);

          if (slotDate <= today) continue;

          // Stagger by 30 min minimum (safe gap)
          for (let p = 0; p < pinsPerSlot; p++) {
            const staggeredDate = new Date(slotDate);
            staggeredDate.setMinutes(slotDate.getMinutes() + (p * LIMITS.MIN_GAP_MINUTES));
            slots.push(staggeredDate);
          }
        }
      }
    }

    return slots.slice(0, pins.length);
  };

  // Get auto-corrected schedule for simple mode
  const getSimpleScheduleDates = (): Date[] => {
    if (!startDate) return [];
    return autoCorrectBulkSchedule(startDate, pins.length, intervalMinutes);
  };

  // Preview data
  const previewDates = scheduleMode === "simple" ? getSimpleScheduleDates() : calculateRecurringSchedule();
  const validation = validateBulkSchedule(previewDates, selectedBoardId);
  const totalDays = Object.keys(validation.dailyCounts).length;
  const maxPerDay = Math.max(...Object.values(validation.dailyCounts), 0);

  const handleScheduleAll = async () => {
    if (!account || !selectedBoard) {
      toast({
        title: "Missing Information",
        description: "Please select a board",
        variant: "destructive",
      });
      return;
    }

    setIsScheduling(true);
    setScheduledCount(0);

    try {
      let scheduleDates: Date[];

      if (scheduleMode === "simple") {
        if (!startDate) {
          toast({
            title: "Missing Information",
            description: "Please select a start time",
            variant: "destructive",
          });
          setIsScheduling(false);
          return;
        }
        scheduleDates = autoCorrectBulkSchedule(startDate, pins.length, intervalMinutes);
      } else {
        scheduleDates = calculateRecurringSchedule();
        if (scheduleDates.length < pins.length) {
          toast({
            title: "Not Enough Slots",
            description: `Only ${scheduleDates.length} time slots available for ${pins.length} pins. Adjust settings or reduce pins.`,
            variant: "destructive",
          });
          setIsScheduling(false);
          return;
        }
      }

      for (let i = 0; i < pins.length; i++) {
        const pin = pins[i];
        const scheduledFor = scheduleDates[i];

        await new Promise<void>((resolve, reject) => {
          schedulePin({
            pinterestAccountId: account.id,
            boardId: selectedBoard.board_id,
            boardName: selectedBoard.name,
            scheduledFor: new Date(scheduledFor),
            timezone: selectedTimezone,
            pinData: {
              title: pin.title,
              description: pin.description,
              imageUrl: pin.imageUrl || "",
              websiteUrl: pin.websiteUrl || "",
            },
          }, {
            onSuccess: () => {
              setScheduledCount(i + 1);
              resolve();
            },
            onError: (err) => reject(err),
          });
        });
      }

      toast({
        title: "Bulk Schedule Complete!",
        description: `Successfully scheduled ${pins.length} pins to "${selectedBoard.name}" across ${totalDays} day(s)`,
      });

      onScheduleComplete?.();
      onClose();
    } catch (error) {
      toast({
        title: "Scheduling Failed",
        description: error instanceof Error ? error.message : "Failed to schedule pins",
        variant: "destructive",
      });
    } finally {
      setIsScheduling(false);
      setScheduledCount(0);
    }
  };

  const getEndTime = () => {
    if (previewDates.length === 0) return null;
    return previewDates[previewDates.length - 1];
  };

  const endTime = getEndTime();

  const toggleDay = (day: number) => {
    setSelectedDays(prev =>
      prev.includes(day)
        ? prev.filter(d => d !== day)
        : [...prev, day]
    );
  };

  const addTimeSlot = () => {
    if (timeSlots.length < 4) {
      setTimeSlots([...timeSlots, "18:00"]);
    }
  };

  const removeTimeSlot = (index: number) => {
    if (timeSlots.length > 1) {
      setTimeSlots(timeSlots.filter((_, i) => i !== index));
    }
  };

  const updateTimeSlot = (index: number, value: string) => {
    const newSlots = [...timeSlots];
    newSlots[index] = value;
    setTimeSlots(newSlots);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-lg bg-background border-border shadow-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-foreground">
            <Sparkles className="h-5 w-5 text-primary" />
            Bulk Schedule {pins.length} Pins
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Schedule all selected pins with Pinterest-safe timing
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Board Selection */}
          <div className="space-y-2">
            <Label className="text-muted-foreground">Pinterest Board</Label>
            {isLoadingAccount ? (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                Loading boards...
              </div>
            ) : boards.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Connect a Pinterest account first to schedule pins
              </p>
            ) : (
              <Select value={selectedBoardId} onValueChange={setSelectedBoardId}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a board" />
                </SelectTrigger>
                <SelectContent>
                  {boards.map((board) => (
                    <SelectItem key={board.id} value={board.board_id}>
                      {board.name} ({board.pin_count} pins)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>

          {/* Timezone Selector */}
          <div className="space-y-2">
            <Label className="text-muted-foreground flex items-center gap-2">
              <Globe className="h-4 w-4" />
              Timezone
            </Label>
            <Select value={selectedTimezone} onValueChange={setSelectedTimezone}>
              <SelectTrigger>
                <SelectValue>
                  {COMMON_TIMEZONES.find(t => t.value === selectedTimezone)?.label || selectedTimezone}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {COMMON_TIMEZONES.map((tz) => (
                  <SelectItem key={tz.value} value={tz.value}>
                    {tz.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Schedule Mode Tabs */}
          <Tabs value={scheduleMode} onValueChange={(v) => setScheduleMode(v as "simple" | "recurring")}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="simple">
                Simple
              </TabsTrigger>
              <TabsTrigger value="recurring">
                Weekly Recurring
              </TabsTrigger>
            </TabsList>

            {/* Simple Mode */}
            <TabsContent value="simple" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label className="text-muted-foreground">Start Date & Time</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !startDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {startDate ? format(startDate, "PPP p") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={startDate}
                      onSelect={(date) => date && setStartDate(date)}
                      initialFocus
                      className="pointer-events-auto"
                    />
                    <div className="p-3 border-t">
                      <Label className="text-xs mb-2 block text-muted-foreground">Time</Label>
                      <Input
                        type="time"
                        value={startDate ? format(startDate, "HH:mm") : ""}
                        onChange={(e) => {
                          if (startDate && e.target.value) {
                            const [hours, minutes] = e.target.value.split(":").map(Number);
                            const newDate = new Date(startDate);
                            newDate.setHours(hours, minutes);
                            setStartDate(newDate);
                          }
                        }}
                      />
                    </div>
                  </PopoverContent>
                </Popover>
              </div>

              {/* Interval - safe options only */}
              <div className="space-y-2">
                <Label className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  Interval Between Posts
                </Label>
                <Select
                  value={intervalMinutes.toString()}
                  onValueChange={(val) => setIntervalMinutes(parseInt(val))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {INTERVAL_OPTIONS.map(opt => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Schedule Preview */}
              {startDate && endTime && (
                <div className="rounded-lg bg-muted/50 border p-3 space-y-1">
                  <p className="text-sm font-medium text-foreground">Schedule Preview</p>
                  <p className="text-xs text-muted-foreground">
                    First pin: {format(previewDates[0], "PPP p")}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Last pin: {format(endTime, "PPP p")}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {pins.length} pins across {totalDays} day{totalDays > 1 ? "s" : ""} (max {maxPerDay}/day)
                  </p>
                </div>
              )}
            </TabsContent>

            {/* Recurring Mode */}
            <TabsContent value="recurring" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label className="text-muted-foreground">Post on these days</Label>
                <div className="flex gap-1.5 flex-wrap">
                  {DAYS_OF_WEEK.map((day) => (
                    <Button
                      key={day.value}
                      size="sm"
                      variant={selectedDays.includes(day.value) ? "default" : "outline"}
                      className="h-9 w-12 text-xs font-medium"
                      onClick={() => toggleDay(day.value)}
                    >
                      {day.label}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-muted-foreground">Time slots</Label>
                <div className="space-y-2">
                  {timeSlots.map((slot, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Input
                        type="time"
                        value={slot}
                        onChange={(e) => updateTimeSlot(index, e.target.value)}
                        className="flex-1"
                      />
                      {timeSlots.length > 1 && (
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-9 w-9 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                          onClick={() => removeTimeSlot(index)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                  {timeSlots.length < 4 && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={addTimeSlot}
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Add Time Slot
                    </Button>
                  )}
                </div>
              </div>

              {/* Pins per Slot - max 2 to respect hourly limits */}
              <div className="space-y-2">
                <Label className="text-muted-foreground">Pins per time slot</Label>
                <Select value={pinsPerSlot.toString()} onValueChange={(v) => setPinsPerSlot(parseInt(v))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2].map(n => (
                      <SelectItem key={n} value={n.toString()}>
                        {n} pin{n > 1 ? "s" : ""} (staggered by {LIMITS.MIN_GAP_MINUTES} min)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Duration */}
              <div className="space-y-2">
                <Label className="text-muted-foreground">Duration</Label>
                <Select value={numberOfWeeks.toString()} onValueChange={(v) => setNumberOfWeeks(parseInt(v))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 week</SelectItem>
                    <SelectItem value="2">2 weeks</SelectItem>
                    <SelectItem value="3">3 weeks</SelectItem>
                    <SelectItem value="4">4 weeks</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Recurring Preview */}
              <div className="rounded-lg bg-muted/50 border p-3 space-y-1">
                <p className="text-sm font-medium text-foreground">Schedule Preview</p>
                <p className="text-xs text-muted-foreground">
                  {selectedDays.length} days × {timeSlots.length} time slots × {pinsPerSlot} pins = {selectedDays.length * timeSlots.length * pinsPerSlot} pins/week
                </p>
                <p className="text-xs text-muted-foreground">
                  {numberOfWeeks} week{numberOfWeeks > 1 ? "s" : ""} = {selectedDays.length * timeSlots.length * pinsPerSlot * numberOfWeeks} total slots available
                </p>
                {previewDates.length > 0 && (
                  <p className="text-xs text-primary mt-1">
                    {previewDates.length >= pins.length
                      ? `✓ All ${pins.length} pins can be scheduled`
                      : `⚠ Only ${previewDates.length} slots available for ${pins.length} pins`
                    }
                  </p>
                )}
              </div>
            </TabsContent>
          </Tabs>

          {/* Smart Posting Protection badge */}
          <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/30 p-3 flex items-start gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                Smart Posting Protection
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Max {LIMITS.MAX_PINS_PER_DAY} pins/day · {LIMITS.MIN_GAP_MINUTES}+ min gaps · Auto-spread across days
              </p>
              {validation.overLimitDays.length > 0 && (
                <p className="text-xs text-amber-600 dark:text-amber-400 flex items-center gap-1 mt-1">
                  <AlertTriangle className="h-3 w-3" />
                  Some days exceed limits — schedule will be auto-corrected
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="flex gap-2 border-t pt-4">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button
            onClick={handleScheduleAll}
            disabled={!selectedBoardId || isScheduling || pins.length === 0 || !account ||
              (scheduleMode === "simple" && !startDate) ||
              (scheduleMode === "recurring" && (selectedDays.length === 0 || timeSlots.length === 0))
            }
            className="flex-1 bg-gradient-to-r from-primary to-accent hover:opacity-90"
          >
            {isScheduling ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Scheduling {scheduledCount}/{pins.length}...
              </>
            ) : (
              `Schedule ${pins.length} Pins`
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
