import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

interface FeatureFlags {
  [key: string]: boolean;
}

export const useFeatureFlags = () => {
  const { data: flags = {}, isLoading } = useQuery<FeatureFlags>({
    queryKey: ["feature-flags"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("feature_flags")
        .select("name, enabled");
      if (error) throw error;
      const map: FeatureFlags = {};
      data?.forEach((f) => {
        map[f.name] = f.enabled;
      });
      return map;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const isEnabled = (flagName: string): boolean => {
    return flags[flagName] ?? false;
  };

  return { flags, isEnabled, isLoading };
};
