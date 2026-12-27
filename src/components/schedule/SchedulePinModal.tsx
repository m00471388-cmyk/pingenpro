import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarIcon, Clock, AlertTriangle, Loader2, Sparkles, Send, Globe, Plus, RefreshCw, ShieldCheck } from "lucide-react";
import { usePinterestAccount } from "@/hooks/usePinterestAccount";
import { useScheduledPins } from "@/hooks/useScheduledPins";
import { PinData } from "@/components/generate/types";
import { MiniPinPreview } from "./MiniPinPreview";
import { CreateBoardDialog } from "./CreateBoardDialog";
import { useAuth } from "@/contexts/AuthContext";
import { checkSinglePinSafety, LIMITS, type SafetyCheckResult } from "@/lib/schedulerLimits";

interface SchedulePinModalProps {
  pin: PinData | null;
  isOpen: boolean;
  onClose: () => void;
}

const allTimeSlots = [
  { value: "06:00", label: "6:00 AM" },
  { value: "07:00", label: "7:00 AM" },
  { value: "08:00", label: "8:00 AM" },
  { value: "09:00", label: "9:00 AM" },
  { value: "10:00", label: "10:00 AM" },
  { value: "11:00", label: "11:00 AM" },
  { value: "12:00", label: "12:00 PM" },
  { value: "13:00", label: "1:00 PM" },
  { value: "14:00", label: "2:00 PM" },
  { value: "15:00", label: "3:00 PM" },
  { value: "16:00", label: "4:00 PM" },
  { value: "17:00", label: "5:00 PM" },
  { value: "18:00", label: "6:00 PM" },
  { value: "19:00", label: "7:00 PM" },
  { value: "20:00", label: "8:00 PM" },
  { value: "21:00", label: "9:00 PM" },
  { value: "22:00", label: "10:00 PM" },
  { value: "23:00", label: "11:00 PM" },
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

const getStartOfDay = (date: Date) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

const isToday = (date: Date) => {
  const today = getStartOfDay(new Date());
  const check = getStartOfDay(date);
  return today.getTime() === check.getTime();
};

const getAvailableTimeSlots = (selectedDate: Date | undefined) => {
  if (!selectedDate || !isToday(selectedDate)) {
    return allTimeSlots;
  }
  const now = new Date();
  const currentHour = now.getHours();
  return allTimeSlots.filter(slot => {
    const slotHour = parseInt(slot.value.split(":")[0]);
    return slotHour > currentHour;
  });
};

export function SchedulePinModal({ pin, isOpen, onClose }: SchedulePinModalProps) {
  const { user } = useAuth();
  const { account, isConnected, boards, connect, isConnecting, refetchBoards, createBoard, isCreatingBoard } = usePinterestAccount();
  const { schedulePin, isScheduling } = useScheduledPins();

  const [showCreateBoard, setShowCreateBoard] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState("12:00");
  const [selectedBoard, setSelectedBoard] = useState("");
  const [selectedTimezone, setSelectedTimezone] = useState(
    Intl.DateTimeFormat().resolvedOptions().timeZone
  );

  // Safety check state
  const [safetyResult, setSafetyResult] = useState<SafetyCheckResult | null>(null);
  const [isCheckingSafety, setIsCheckingSafety] = useState(false);

  useEffect(() => {
    if (isOpen && boards.length > 0 && !selectedBoard) {
      setSelectedBoard(boards[0].board_id);
    }
  }, [isOpen, boards, selectedBoard]);

  useEffect(() => {
    if (isOpen) {
      setSelectedDate(new Date());
      setSelectedTimezone(Intl.DateTimeFormat().resolvedOptions().timeZone);
      setSafetyResult(null);
      const now = new Date();
      const currentHour = now.getHours();
      const nextHour = currentHour + 1;
      if (nextHour < 24) {
        setSelectedTime(`${nextHour.toString().padStart(2, '0')}:00`);
      } else {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        setSelectedDate(tomorrow);
        setSelectedTime("08:00");
      }
    }
  }, [isOpen]);

  // Run safety check when date/time/board changes
  useEffect(() => {
    if (!isOpen || !user || !selectedDate || !selectedBoard) {
      setSafetyResult(null);
      return;
    }

    const timer = setTimeout(async () => {
      setIsCheckingSafety(true);
      try {
        const [hours, minutes] = selectedTime.split(":").map(Number);
        const scheduledFor = new Date(selectedDate);
        scheduledFor.setHours(hours, minutes, 0, 0);

        const result = await checkSinglePinSafety(
          user.id,
          scheduledFor,
          selectedBoard,
          pin?.websiteUrl
        );
        setSafetyResult(result);
      } catch {
        setSafetyResult(null);
      } finally {
        setIsCheckingSafety(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [isOpen, user, selectedDate, selectedTime, selectedBoard, pin?.websiteUrl]);

  const handleSchedule = () => {
    if (!pin || !selectedDate || !selectedBoard || !account) return;
    if (safetyResult && !safetyResult.allowed) return;

    const [hours, minutes] = selectedTime.split(":").map(Number);
    const scheduledFor = new Date(selectedDate);
    scheduledFor.setHours(hours, minutes, 0, 0);

    const board = boards.find(b => b.board_id === selectedBoard);

    schedulePin({
      pinterestAccountId: account.id,
      boardId: selectedBoard,
      boardName: board?.name || "Unknown Board",
      pinData: {
        title: pin.title,
        description: pin.description,
        imageUrl: pin.imageUrl,
        websiteUrl: pin.websiteUrl,
        websiteDisplay: pin.websiteDisplay,
        templateId: pin.templateId,
        palette: pin.palette,
        templateVariant: pin.templateVariant,
        brandName: pin.brandName,
        items: pin.items,
      },
      scheduledFor,
      timezone: selectedTimezone,
    });

    onClose();
  };

  const handlePostNow = () => {
    if (!pin || !selectedBoard || !account) return;

    const board = boards.find(b => b.board_id === selectedBoard);

    schedulePin({
      pinterestAccountId: account.id,
      boardId: selectedBoard,
      boardName: board?.name || "Unknown Board",
      pinData: {
        title: pin.title,
        description: pin.description,
        imageUrl: pin.imageUrl,
        websiteUrl: pin.websiteUrl,
        websiteDisplay: pin.websiteDisplay,
        templateId: pin.templateId,
        palette: pin.palette,
        templateVariant: pin.templateVariant,
        brandName: pin.brandName,
        items: pin.items,
      },
      scheduledFor: new Date(),
      timezone: selectedTimezone,
    });

    onClose();
  };

  if (!pin) return null;

  const templateDisplayName = pin.templateId?.replace("premium-", "").replace(/-/g, " ") || "Template";

  const getTimezoneLabel = (tz: string) => {
    const found = COMMON_TIMEZONES.find(t => t.value === tz);
    return found ? found.label : tz;
  };

  return (
    <>
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[500px] bg-background border-border shadow-2xl">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <DialogTitle className="text-foreground">Schedule Pin</DialogTitle>
          </div>
          <DialogDescription className="text-muted-foreground">
            Choose when to post this pin to Pinterest
          </DialogDescription>
        </DialogHeader>

        {!isConnected ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg text-foreground">Connect Pinterest Account</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Connect your Pinterest account to start scheduling pins.
              </p>
            </div>
            <Button onClick={() => connect()} disabled={isConnecting} className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
              {isConnecting ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : null}
              Connect Pinterest
            </Button>
          </div>
        ) : (
          <div className="space-y-4 py-2">
            {/* Pin Preview */}
            <div className="flex gap-4 p-3 rounded-lg bg-muted/50 border">
              <MiniPinPreview pin={pin} size="lg" />
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-sm line-clamp-2 text-foreground break-words">{pin.title}</h4>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2 break-words">{pin.description}</p>
                <Badge variant="secondary" className="mt-2 text-xs">
                  {templateDisplayName}
                </Badge>
              </div>
            </div>

            {/* Board Selection */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="text-muted-foreground">Pinterest Board</Label>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={async () => { setIsRefreshing(true); await refetchBoards(); setIsRefreshing(false); }}
                    disabled={isRefreshing}
                    className="h-7 px-2"
                  >
                    <RefreshCw className={`h-3 w-3 ${isRefreshing ? "animate-spin" : ""}`} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowCreateBoard(true)}
                    className="h-7 px-2"
                  >
                    <Plus className="h-3 w-3" />
                  </Button>
                </div>
              </div>
              <Select value={selectedBoard} onValueChange={setSelectedBoard}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a board" />
                </SelectTrigger>
                <SelectContent>
                  {boards.map((board) => (
                    <SelectItem key={board.board_id} value={board.board_id}>
                      {board.name} ({board.pin_count} pins)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-muted-foreground">Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !selectedDate && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={(date) => {
                        setSelectedDate(date);
                        if (date && isToday(date)) {
                          const availableSlots = getAvailableTimeSlots(date);
                          if (availableSlots.length > 0 && !availableSlots.find(s => s.value === selectedTime)) {
                            setSelectedTime(availableSlots[0].value);
                          }
                        }
                      }}
                      disabled={(date) => {
                        const startOfToday = getStartOfDay(new Date());
                        const startOfDate = getStartOfDay(date);
                        if (startOfDate.getTime() === startOfToday.getTime()) {
                          return getAvailableTimeSlots(date).length === 0;
                        }
                        return startOfDate < startOfToday;
                      }}
                      initialFocus
                      className="pointer-events-auto"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label className="text-muted-foreground">Time</Label>
                <Select value={selectedTime} onValueChange={setSelectedTime}>
                  <SelectTrigger>
                    <Clock className="mr-2 h-4 w-4" />
                    <SelectValue>
                      {allTimeSlots.find(t => t.value === selectedTime)?.label || selectedTime}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {getAvailableTimeSlots(selectedDate).map((time) => (
                      <SelectItem key={time.value} value={time.value}>
                        {time.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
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
                    {getTimezoneLabel(selectedTimezone)}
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

            {/* Smart Posting Protection status */}
            {safetyResult && (
              <div className={cn(
                "rounded-lg border p-3 space-y-1.5",
                safetyResult.allowed
                  ? "bg-emerald-500/10 border-emerald-500/30"
                  : "bg-destructive/10 border-destructive/30"
              )}>
                <div className="flex items-center gap-2 text-sm font-medium">
                  {safetyResult.allowed ? (
                    <>
                      <ShieldCheck className="h-4 w-4 text-emerald-500" />
                      <span className="text-emerald-700 dark:text-emerald-400">Your account is protected</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                      <span className="text-destructive">Posting limit reached</span>
                    </>
                  )}
                </div>
                {safetyResult.errors.map((err, i) => (
                  <p key={i} className="text-xs text-destructive">{err}</p>
                ))}
                {safetyResult.warnings.map((warn, i) => (
                  <p key={i} className="text-xs text-amber-600 dark:text-amber-400 flex items-start gap-1">
                    <AlertTriangle className="h-3 w-3 mt-0.5 shrink-0" />
                    {warn}
                  </p>
                ))}
              </div>
            )}
            {isCheckingSafety && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Loader2 className="h-3 w-3 animate-spin" />
                Checking posting safety...
              </div>
            )}
          </div>
        )}

        {isConnected && (
          <DialogFooter className="gap-2 sm:gap-0 border-t pt-4">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button
              variant="secondary"
              onClick={handlePostNow}
              disabled={!selectedBoard || isScheduling}
            >
              <Send className="h-4 w-4 mr-2" />
              Post Now
            </Button>
            <Button
              onClick={handleSchedule}
              disabled={!selectedDate || !selectedBoard || isScheduling || (safetyResult !== null && !safetyResult.allowed)}
              className="bg-gradient-to-r from-primary to-accent hover:opacity-90"
            >
              {isScheduling ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Clock className="h-4 w-4 mr-2" />
              )}
              Schedule
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>

    <CreateBoardDialog
      isOpen={showCreateBoard}
      onClose={() => setShowCreateBoard(false)}
      onCreateBoard={createBoard}
      isCreating={isCreatingBoard}
    />
    </>
  );
}
