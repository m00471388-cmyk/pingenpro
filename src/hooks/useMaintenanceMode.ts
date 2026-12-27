import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export function useMaintenanceMode() {
  const { data: isMaintenanceMode = false, isLoading } = useQuery({
    queryKey: ["maintenance-mode"],
    queryFn: async () => {
      const { data } = await supabase
        .from("app_config")
        .select("value")
        .eq("key", "maintenanceMode")
        .maybeSingle();
      if (!data) return false;
      const val = data.value;
      return val === true || val === "true";
    },
    staleTime: 30 * 1000,
  });

  return { isMaintenanceMode, isLoading };
}
