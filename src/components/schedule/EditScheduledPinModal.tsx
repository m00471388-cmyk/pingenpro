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
import { AlertTriangle, CalendarIcon, Clock, Globe, Loader2, Pin, Sparkles } from "lucide-react";
import { usePinterestAccount } from "@/hooks/usePinterestAccount";
import { useScheduledPins } from "@/hooks/useScheduledPins";

interface PinDataType {
  title: string;
  description: string;
  imageUrl: string;
  websiteUrl: string;
  websiteDisplay?: string;
  template?: string;
  palette?: {
    name: string;
    bg: string;
    text: string;
    accent: string;
  };
}

interface ScheduledPin {
  id: string;
  board_id: string;
  board_name: string;
  pin_data: PinDataType;
  scheduled_for: string;
  timezone: string;
  status: string;
}

interface EditScheduledPinModalProps {
  pin: ScheduledPin | null;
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

// Helper to get start of day for date comparison
const getStartOfDay = (date: Date) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

// Check if a date is today
const isToday = (date: Date) => {
  const today = getStartOfDay(new Date());
  const check = getStartOfDay(date);
  return today.getTime() === check.getTime();
};

// Get available time slots based on selected date
const getAvailableTimeSlots = (selectedDate: Date | undefined) => {
  if (!selectedDate || !isToday(selectedDate)) {
    return allTimeSlots;
  }
  
  // For today, only show future time slots (at least 1 hour from now)
  const now = new Date();
  const currentHour = now.getHours();
  
  return allTimeSlots.filter(slot => {
    const slotHour = parseInt(slot.value.split(":")[0]);
    return slotHour > currentHour;
  });
};

export function EditScheduledPinModal({ pin, isOpen, onClose }: EditScheduledPinModalProps) {
  const { boards, isMockMode } = usePinterestAccount();
  const { updateScheduledPin, isUpdating, postNow, isPosting } = useScheduledPins();
  
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState("12:00");
  const [selectedBoard, setSelectedBoard] = useState("");
  const [selectedTimezone, setSelectedTimezone] = useState(
    Intl.DateTimeFormat().resolvedOptions().timeZone
  );

  // Pre-fill values when modal opens with pin data
  useEffect(() => {
    if (isOpen && pin) {
      const scheduledDate = new Date(pin.scheduled_for);
      setSelectedDate(scheduledDate);
      
      // Extract time in HH:MM format
      const hours = scheduledDate.getHours().toString().padStart(2, "0");
      const minutes = scheduledDate.getMinutes().toString().padStart(2, "0");
      const timeValue = `${hours}:${minutes}`;
      
      // Find closest time slot
      const closestSlot = allTimeSlots.find(t => t.value === timeValue) 
        || allTimeSlots.reduce((prev, curr) => {
            const prevDiff = Math.abs(parseInt(prev.value) - parseInt(timeValue));
            const currDiff = Math.abs(parseInt(curr.value) - parseInt(timeValue));
            return currDiff < prevDiff ? curr : prev;
          });
      setSelectedTime(closestSlot.value);
      
      setSelectedBoard(pin.board_id);
      
      // Pre-fill timezone from saved pin data
      setSelectedTimezone(pin.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone);
    }
  }, [isOpen, pin]);

  const handleSave = () => {
    if (!pin || !selectedDate || !selectedBoard) return;

    const [hours, minutes] = selectedTime.split(":").map(Number);
    const scheduledFor = new Date(selectedDate);
    scheduledFor.setHours(hours, minutes, 0, 0);

    const board = boards.find(b => b.board_id === selectedBoard);

    updateScheduledPin({
      pinId: pin.id,
      boardId: selectedBoard,
      boardName: board?.name || pin.board_name,
      scheduledFor,
      timezone: selectedTimezone,
    });

    onClose();
  };

  const handlePostNow = () => {
    if (!pin || !selectedBoard) return;

    const board = boards.find(b => b.board_id === selectedBoard);

    postNow({
      boardId: selectedBoard,
      boardName: board?.name || pin.board_name,
      pinData: pin.pin_data,
      scheduledPinId: pin.id,
    }, {
      onSuccess: () => {
        onClose();
      },
    });
  };

  if (!pin) return null;

  // Get timezone display label
  const getTimezoneLabel = (tz: string) => {
    const found = COMMON_TIMEZONES.find(t => t.value === tz);
    return found ? found.label : tz;
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Edit Scheduled Pin</DialogTitle>
          <DialogDescription>
            Update the schedule for this pin
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          {/* Pin Preview */}
          <div className="flex gap-4 p-3 rounded-lg bg-muted/50 border">
            {pin.pin_data.imageUrl ? (
              <img
                src={pin.pin_data.imageUrl}
                alt=""
                className="w-16 h-24 object-cover rounded-lg flex-shrink-0"
              />
            ) : (
              <div 
                className="w-16 h-24 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: pin.pin_data.palette?.bg }}
              >
                <Sparkles className="h-6 w-6" style={{ color: pin.pin_data.palette?.text, opacity: 0.5 }} />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-sm line-clamp-2 break-words">{pin.pin_data.title}</h4>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2 break-words">{pin.pin_data.description}</p>
              {pin.pin_data.template && (
                <Badge variant="secondary" className="mt-2 text-xs">
                  {pin.pin_data.template}
                </Badge>
              )}
            </div>
          </div>

          {/* Board Selection */}
          <div className="space-y-2">
            <Label>Pinterest Board</Label>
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
              <Label>Date</Label>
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
                      // Reset time if selecting today and current time is past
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
                      // Allow today if there are future time slots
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
              <Label>Time</Label>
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
            <Label className="flex items-center gap-2">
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

          {/* Sandbox Mode Warning */}
          {isMockMode && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
              <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-amber-700 dark:text-amber-400">
                <strong>Sandbox Mode:</strong> Posts will be simulated.
              </p>
            </div>
          )}
        </div>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="secondary"
            onClick={handlePostNow}
            disabled={!selectedBoard || isPosting || isUpdating}
          >
            {isPosting ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : (
              <Pin className="h-4 w-4 mr-2" />
            )}
            Post Now
          </Button>
          <Button
            onClick={handleSave}
            disabled={!selectedDate || !selectedBoard || isUpdating || isPosting}
            className="bg-gradient-to-r from-primary to-accent"
          >
            {isUpdating ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : (
              <Clock className="h-4 w-4 mr-2" />
            )}
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
