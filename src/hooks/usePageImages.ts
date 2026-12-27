import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface PageImages {
  [key: string]: string; // key = image slot name, value = public URL
}

export const usePageImages = () => {
  return useQuery({
    queryKey: ["page-images"],
    queryFn: async (): Promise<PageImages> => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", "page_images")
        .maybeSingle();

      if (error) throw error;
      return (data?.value as unknown as PageImages) || {};
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
};
