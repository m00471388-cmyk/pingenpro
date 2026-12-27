import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import type { Json } from "@/integrations/supabase/types";
import { captureFullSizePin } from "@/lib/pinCapture";

interface PinDataType {
  title: string;
  description: string;
  imageUrl: string;
  websiteUrl: string;
  websiteDisplay?: string;
  template?: string;
  templateId?: string;
  templateVariant?: number;
  brandName?: string;
  items?: string[];
  palette?: {
    name: string;
    bg: string;
    text: string;
    accent: string;
  };
}

interface ScheduledPin {
  id: string;
  user_id: string;
  pinterest_account_id: string | null;
  board_id: string;
  board_name: string;
  pin_data: PinDataType;
  scheduled_for: string;
  timezone: string;
  status: "pending" | "processing" | "posted" | "failed";
  posted_at: string | null;
  pinterest_pin_id: string | null;
  error_message: string | null;
  retry_count: number;
  created_at: string;
  updated_at: string;
}

interface SchedulerLog {
  id: string;
  scheduled_pin_id: string | null;
  user_id: string;
  event_type: string;
  message: string;
  metadata: Record<string, unknown>;
  created_at: string;
}

export interface PostNowResult {
  success?: boolean;
  pinterest_pin_id?: string;
  is_mock?: boolean;
  is_duplicate?: boolean;
  duplicate_posted_at?: string;
  rate_info?: { count: number; limit: number };
  message?: string;
  error?: string;
  needs_reconnect?: boolean;
  rate_limited?: boolean;
}

export function useScheduledPins(statusFilter?: string) {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: scheduledPins, isLoading, refetch } = useQuery({
    queryKey: ["scheduled-pins", user?.id, statusFilter],
    queryFn: async () => {
      if (!user) return [];

      let query = supabase
        .from("scheduled_pins")
        .select("*")
        .eq("user_id", user.id)
        .order("scheduled_for", { ascending: true });

      if (statusFilter && statusFilter !== "all") {
        query = query.eq("status", statusFilter);
      }

      const { data, error } = await query;

      if (error) throw error;
      
      return (data || []).map(item => ({
        ...item,
        pin_data: item.pin_data as unknown as PinDataType,
      })) as ScheduledPin[];
    },
    enabled: !!user,
    refetchInterval: 30000,
  });

  const { data: logs } = useQuery({
    queryKey: ["scheduler-logs", user?.id],
    queryFn: async () => {
      if (!user) return [];

      const { data, error } = await supabase
        .from("scheduler_logs")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(50);

      if (error) throw error;
      return (data || []) as SchedulerLog[];
    },
    enabled: !!user,
  });

  const schedulePinMutation = useMutation({
    mutationFn: async ({
      pinterestAccountId,
      boardId,
      boardName,
      pinData,
      scheduledFor,
      timezone = Intl.DateTimeFormat().resolvedOptions().timeZone,
    }: {
      pinterestAccountId: string;
      boardId: string;
      boardName: string;
      pinData: ScheduledPin["pin_data"];
      scheduledFor: Date;
      timezone?: string;
    }) => {
      if (!user) throw new Error("Not authenticated");

      const insertData = {
        user_id: user.id,
        pinterest_account_id: pinterestAccountId,
        board_id: String(boardId),
        board_name: boardName,
        pin_data: pinData as unknown as Json,
        scheduled_for: scheduledFor.toISOString(),
        timezone,
        status: "pending" as const,
      };

      const { data, error } = await supabase
        .from("scheduled_pins")
        .insert([insertData])
        .select()
        .single();

      if (error) throw error;

      await supabase.from("scheduler_logs").insert({
        user_id: user.id,
        scheduled_pin_id: data.id,
        event_type: "scheduled",
        message: `Pin "${pinData.title}" scheduled for ${scheduledFor.toLocaleString()} to board "${boardName}"`,
        metadata: {
          board_id: String(boardId),
          scheduled_for: scheduledFor.toISOString(),
          timezone,
        },
      });

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["scheduled-pins"] });
      queryClient.invalidateQueries({ queryKey: ["scheduler-logs"] });
      toast({
        title: "Pin Scheduled!",
        description: "Your pin has been added to the schedule queue.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Scheduling Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const cancelScheduledPinMutation = useMutation({
    mutationFn: async (pinId: string) => {
      if (!user) throw new Error("Not authenticated");

      const { error } = await supabase
        .from("scheduled_pins")
        .delete()
        .eq("id", pinId)
        .eq("user_id", user.id);

      if (error) throw error;

      await supabase.from("scheduler_logs").insert({
        user_id: user.id,
        scheduled_pin_id: pinId,
        event_type: "cancelled",
        message: "Scheduled pin cancelled",
        metadata: {},
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["scheduled-pins"] });
      queryClient.invalidateQueries({ queryKey: ["scheduler-logs"] });
      toast({
        title: "Pin Cancelled",
        description: "The scheduled pin has been removed.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Cancellation Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const updateScheduledPinMutation = useMutation({
    mutationFn: async ({
      pinId,
      boardId,
      boardName,
      scheduledFor,
      timezone = Intl.DateTimeFormat().resolvedOptions().timeZone,
    }: {
      pinId: string;
      boardId: string;
      boardName: string;
      scheduledFor: Date;
      timezone?: string;
    }) => {
      if (!user) throw new Error("Not authenticated");

      const { data, error } = await supabase
        .from("scheduled_pins")
        .update({
          board_id: String(boardId),
          board_name: boardName,
          scheduled_for: scheduledFor.toISOString(),
          timezone,
          status: "pending",
        })
        .eq("id", pinId)
        .eq("user_id", user.id)
        .eq("status", "pending")
        .select()
        .single();

      if (error) throw error;

      await supabase.from("scheduler_logs").insert({
        user_id: user.id,
        scheduled_pin_id: pinId,
        event_type: "rescheduled",
        message: `Pin rescheduled to ${scheduledFor.toLocaleString()} on board "${boardName}"`,
        metadata: {
          board_id: String(boardId),
          scheduled_for: scheduledFor.toISOString(),
          timezone,
        },
      });

      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["scheduled-pins"] });
      queryClient.invalidateQueries({ queryKey: ["scheduler-logs"] });
      toast({
        title: "Pin Rescheduled!",
        description: "Your scheduled pin has been updated.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Update Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const postNowMutation = useMutation({
    mutationFn: async ({
      boardId,
      boardName,
      pinData,
      scheduledPinId,
      pinterestAccountId,
      pinElementId,
    }: {
      boardId: string;
      boardName: string;
      pinData: PinDataType;
      scheduledPinId?: string;
      pinterestAccountId?: string;
      pinElementId?: string;
    }): Promise<PostNowResult> => {
      if (!user) throw new Error("Not authenticated");

      // Try to render the pin design using captureFullSizePin for proper sizing
      let imageUrl = pinData.imageUrl;
      
      if (pinData.templateVariant) {
        try {
          const blob = await captureFullSizePin({
            templateVariant: pinData.templateVariant,
            title: pinData.title,
            siteName: pinData.brandName || pinData.websiteDisplay || "",
            siteUrl: pinData.websiteUrl || "",
            imageUrl: pinData.imageUrl || "",
            ctaText: "Read More",
            items: pinData.items,
          });

          const fileName = `${user.id}/${Date.now()}-${pinElementId || 'pin'}.png`;
          const { data: uploadData, error: uploadError } = await supabase.storage
            .from('pin-images')
            .upload(fileName, blob, { 
              contentType: 'image/png',
              upsert: false
            });
          
          if (!uploadError && uploadData) {
            const { data: urlData } = supabase.storage
              .from('pin-images')
              .getPublicUrl(uploadData.path);
            
            if (urlData?.publicUrl) {
              imageUrl = urlData.publicUrl;
            }
          } else {
            console.warn("Failed to upload pin image, using original:", uploadError);
          }
        } catch (renderError) {
          console.warn("Failed to render pin design, using original image:", renderError);
        }
      }

      const { data, error } = await supabase.functions.invoke("pinterest-create-pin", {
        body: {
          board_id: String(boardId),
          pin_data: {
            title: pinData.title,
            description: pinData.description,
            image_url: imageUrl,
            link: pinData.websiteUrl,
          },
          scheduled_pin_id: scheduledPinId,
        },
      });

      if (error) throw error;
      if (data?.error) {
        const err = new Error(data.error) as Error & { needs_reconnect?: boolean; rate_limited?: boolean };
        err.needs_reconnect = data.needs_reconnect;
        err.rate_limited = data.rate_limited;
        throw err;
      }

      const now = new Date().toISOString();

      if (scheduledPinId) {
        await supabase
          .from("scheduled_pins")
          .update({
            status: "posted",
            posted_at: now,
            pinterest_pin_id: data.pinterest_pin_id,
          })
          .eq("id", scheduledPinId)
          .eq("user_id", user.id);
      } else {
        await supabase.from("scheduled_pins").insert({
          user_id: user.id,
          pinterest_account_id: pinterestAccountId || null,
          board_id: String(boardId),
          board_name: boardName,
          pin_data: { ...pinData, imageUrl } as unknown as Json,
          scheduled_for: now,
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          status: "posted",
          posted_at: now,
          pinterest_pin_id: data.pinterest_pin_id,
        });
      }

      return data as PostNowResult;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["scheduled-pins"] });
      queryClient.invalidateQueries({ queryKey: ["scheduler-logs"] });
      queryClient.invalidateQueries({ queryKey: ["pinterest-boards"] });
      queryClient.invalidateQueries({ queryKey: ["pinterest-account"] });
      
      const description = data?.is_mock
        ? "Pin created in Sandbox Mode"
        : "Your pin is now live on Pinterest";
      
      toast({
        title: data?.is_duplicate ? "Pin Posted (Duplicate Warning)" : "Pin Posted!",
        description: data?.is_duplicate 
          ? `${description}. Note: This pin was already posted to this board recently.`
          : description,
      });
    },
    onError: (error: Error & { needs_reconnect?: boolean; rate_limited?: boolean }) => {
      let title = "Posting Failed";
      let description = error.message;

      if (error.needs_reconnect) {
        title = "Pinterest Reconnection Needed";
        description = "Your Pinterest session has expired. Please disconnect and reconnect your account in your Profile page.";
      } else if (error.rate_limited) {
        title = "Rate Limit Reached";
      }

      toast({
        title,
        description,
        variant: "destructive",
      });
    },
  });

  const pendingCount = scheduledPins?.filter(p => p.status === "pending").length ?? 0;
  const postedCount = scheduledPins?.filter(p => p.status === "posted").length ?? 0;
  const failedCount = scheduledPins?.filter(p => p.status === "failed").length ?? 0;

  return {
    scheduledPins: scheduledPins ?? [],
    logs: logs ?? [],
    isLoading,
    pendingCount,
    postedCount,
    failedCount,
    schedulePin: schedulePinMutation.mutate,
    cancelScheduledPin: cancelScheduledPinMutation.mutate,
    updateScheduledPin: updateScheduledPinMutation.mutate,
    postNow: postNowMutation.mutateAsync,
    isScheduling: schedulePinMutation.isPending,
    isCancelling: cancelScheduledPinMutation.isPending,
    isUpdating: updateScheduledPinMutation.isPending,
    isPosting: postNowMutation.isPending,
    refetch,
  };
}
