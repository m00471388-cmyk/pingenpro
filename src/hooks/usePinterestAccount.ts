import { useState, useEffect, useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

interface PinterestBoard {
  id: string;
  board_id: string;
  name: string;
  privacy: string;
  pin_count: number;
  thumbnail_url: string | null;
}

interface PinterestAccount {
  id: string;
  user_id: string;
  pinterest_user_id: string | null;
  username: string;
  profile_image: string | null;
  is_mock: boolean;
  is_active: boolean;
  created_at: string;
  pinterest_boards: PinterestBoard[];
}

export function usePinterestAccount() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Listen for postMessage from OAuth popup
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === "pinterest_oauth_result") {
        if (event.data.success) {
          queryClient.invalidateQueries({ queryKey: ["pinterest-account"] });
          queryClient.invalidateQueries({ queryKey: ["pinterest-boards"] });
          toast({
            title: "Pinterest Connected",
            description: "Your Pinterest account is now connected.",
          });
        } else {
          toast({
            title: "Connection Failed",
            description: event.data.error || "OAuth failed",
            variant: "destructive",
          });
        }
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [queryClient, toast]);

  const {
    data: accountData,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["pinterest-account", user?.id],
    queryFn: async () => {
      if (!user) return null;

      const { data, error } = await supabase.functions.invoke("pinterest-connect", {
        body: { action: "status" },
      });

      if (error) throw error;
      return data as {
        connected: boolean;
        account: PinterestAccount | null;
        is_mock: boolean;
        sandbox_mode: boolean;
        has_credentials: boolean;
      };
    },
    enabled: !!user,
    refetchInterval: (query) => {
      // Poll every 3s when not connected, stop when connected
      const data = query.state.data;
      return data && !data.connected ? 3000 : false;
    },
  });

  const connectMutation = useMutation({
    mutationFn: async () => {
      const { data, error } = await supabase.functions.invoke("pinterest-connect", {
        body: { action: "connect" },
      });

      if (error) throw error;

      // If real OAuth, open in popup
      if (data.auth_url) {
        const width = 600;
        const height = 700;
        const left = window.screenX + (window.outerWidth - width) / 2;
        const top = window.screenY + (window.outerHeight - height) / 2;
        window.open(
          data.auth_url,
          "pinterest_oauth",
          `width=${width},height=${height},left=${left},top=${top},popup=yes`,
        );
        return data;
      }

      return data;
    },
    onSuccess: (data) => {
      if (!data.auth_url) {
        queryClient.removeQueries({ queryKey: ["pinterest-boards"] });
        queryClient.invalidateQueries({ queryKey: ["pinterest-account"] });
        queryClient.invalidateQueries({ queryKey: ["pinterest-boards"] });
        toast({
          title: "Pinterest Connected",
          description: data.is_mock
            ? "Running in Sandbox Mode - Schedule pins without a real Pinterest account!"
            : "Your Pinterest account is now connected.",
        });
      }
    },
    onError: (error: Error) => {
      toast({
        title: "Connection Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const disconnectMutation = useMutation({
    mutationFn: async () => {
      const { data, error } = await supabase.functions.invoke("pinterest-connect", {
        body: { action: "disconnect" },
      });

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: ["pinterest-account"] });
      queryClient.removeQueries({ queryKey: ["pinterest-boards"] });
      queryClient.invalidateQueries({ queryKey: ["pinterest-account"] });
      toast({
        title: "Disconnected",
        description: "Your Pinterest account has been disconnected.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Disconnection Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const {
    data: boardsData,
    isLoading: boardsLoading,
    refetch: refetchBoards,
  } = useQuery({
    queryKey: ["pinterest-boards", user?.id],
    queryFn: async () => {
      if (!user) return { boards: [], is_mock: true };

      const { data, error } = await supabase.functions.invoke("pinterest-fetch-boards");

      if (error) throw error;
      return data as { boards: PinterestBoard[]; is_mock: boolean };
    },
    enabled: !!user && !!accountData?.connected,
  });

  const createBoardMutation = useMutation({
    mutationFn: async ({
      boardName,
      boardDescription,
      boardPrivacy,
    }: {
      boardName: string;
      boardDescription?: string;
      boardPrivacy?: string;
    }) => {
      const { data, error } = await supabase.functions.invoke("pinterest-fetch-boards", {
        body: {
          action: "create_board",
          board_name: boardName,
          board_description: boardDescription || "",
          board_privacy: boardPrivacy || "PUBLIC",
        },
      });

      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pinterest-boards"] });
      toast({
        title: "Board Created",
        description: "New Pinterest board has been created.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to Create Board",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  return {
    account: accountData?.account ?? null,
    isConnected: accountData?.connected ?? false,
    isMockMode: accountData?.sandbox_mode ?? false,
    isLoading,
    boards: boardsData?.boards ?? [],
    boardsLoading,
    connect: connectMutation.mutate,
    disconnect: disconnectMutation.mutate,
    isConnecting: connectMutation.isPending,
    isDisconnecting: disconnectMutation.isPending,
    refetch,
    refetchBoards,
    createBoard: createBoardMutation.mutate,
    isCreatingBoard: createBoardMutation.isPending,
  };
}
