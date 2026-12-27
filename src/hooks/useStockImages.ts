import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface StockImage {
  id: string;
  thumbnail_url: string;
  full_url: string;
  photographer: string;
  source: string;
  width: number;
  height: number;
}

interface SearchResult {
  images: StockImage[];
  total: number;
  providers: string[];
  errors?: string[];
}

export const useStockImages = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const searchMutation = useMutation({
    mutationFn: async ({ query, provider }: { query: string; provider?: string }): Promise<SearchResult> => {
      const { data, error } = await supabase.functions.invoke("fetch-stock-images", {
        body: { query, provider },
      });

      if (error) throw error;
      return data;
    },
  });

  const search = (query: string, provider?: string) => {
    setSearchQuery(query);
    return searchMutation.mutateAsync({ query, provider });
  };

  return {
    search,
    searchQuery,
    setSearchQuery,
    images: searchMutation.data?.images || [],
    providers: searchMutation.data?.providers || [],
    total: searchMutation.data?.total || 0,
    errors: searchMutation.data?.errors,
    isLoading: searchMutation.isPending,
    error: searchMutation.error,
  };
};
