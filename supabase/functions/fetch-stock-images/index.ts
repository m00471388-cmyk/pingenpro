import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

interface StockImage {
  id: string;
  thumbnail_url: string;
  full_url: string;
  photographer: string;
  source: string;
  width: number;
  height: number;
}

interface ProviderSettings {
  provider: string;
  api_key: string | null;
  is_enabled: boolean;
  priority: number;
}

async function searchPixabay(query: string, apiKey: string): Promise<StockImage[]> {
  const url = `https://pixabay.com/api/?key=${apiKey}&q=${encodeURIComponent(query)}&image_type=photo&orientation=vertical&per_page=20&safesearch=true`;
  
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Pixabay API error: ${response.status}`);
  }
  
  const data = await response.json();
  
  return (data.hits || []).map((hit: any) => ({
    id: `pixabay-${hit.id}`,
    thumbnail_url: hit.previewURL,
    full_url: hit.largeImageURL,
    photographer: hit.user,
    source: "pixabay",
    width: hit.imageWidth,
    height: hit.imageHeight,
  }));
}

async function searchPexels(query: string, apiKey: string): Promise<StockImage[]> {
  const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&orientation=portrait&per_page=20`;
  
  const response = await fetch(url, {
    headers: {
      Authorization: apiKey,
    },
  });
  
  if (!response.ok) {
    throw new Error(`Pexels API error: ${response.status}`);
  }
  
  const data = await response.json();
  
  return (data.photos || []).map((photo: any) => ({
    id: `pexels-${photo.id}`,
    thumbnail_url: photo.src.small,
    full_url: photo.src.large2x || photo.src.large,
    photographer: photo.photographer,
    source: "pexels",
    width: photo.width,
    height: photo.height,
  }));
}

async function searchUnsplash(query: string, apiKey: string): Promise<StockImage[]> {
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&orientation=portrait&per_page=20`;
  
  const response = await fetch(url, {
    headers: {
      Authorization: `Client-ID ${apiKey}`,
    },
  });
  
  if (!response.ok) {
    throw new Error(`Unsplash API error: ${response.status}`);
  }
  
  const data = await response.json();
  
  return (data.results || []).map((photo: any) => ({
    id: `unsplash-${photo.id}`,
    thumbnail_url: photo.urls.small,
    full_url: photo.urls.regular,
    photographer: photo.user.name,
    source: "unsplash",
    width: photo.width,
    height: photo.height,
  }));
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { query, provider: specificProvider } = await req.json();
    
    if (!query || typeof query !== "string") {
      return new Response(
        JSON.stringify({ error: "Query is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Create Supabase client to read API settings
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Get enabled providers from api_settings
    const { data: providers, error } = await supabase
      .from("api_settings")
      .select("provider, api_key, is_enabled, priority")
      .eq("is_enabled", true)
      .in("provider", ["pixabay", "pexels", "unsplash"])
      .order("priority", { ascending: true });

    if (error) {
      console.error("Error fetching API settings:", error);
      return new Response(
        JSON.stringify({ error: "Failed to fetch API settings", images: [] }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (!providers || providers.length === 0) {
      return new Response(
        JSON.stringify({ 
          error: "No stock image providers configured. Please add API keys in Admin → AI Settings.",
          images: [] 
        }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const allImages: StockImage[] = [];
    const errors: string[] = [];

    // Filter by specific provider if requested
    const providersToUse = specificProvider 
      ? providers.filter(p => p.provider === specificProvider)
      : providers;

    for (const providerConfig of providersToUse as ProviderSettings[]) {
      if (!providerConfig.api_key) {
        errors.push(`${providerConfig.provider}: No API key configured`);
        continue;
      }

      try {
        let images: StockImage[] = [];
        
        switch (providerConfig.provider) {
          case "pixabay":
            images = await searchPixabay(query, providerConfig.api_key);
            break;
          case "pexels":
            images = await searchPexels(query, providerConfig.api_key);
            break;
          case "unsplash":
            images = await searchUnsplash(query, providerConfig.api_key);
            break;
        }
        
        allImages.push(...images);
        console.log(`${providerConfig.provider}: Found ${images.length} images`);
      } catch (e) {
        const errorMsg = e instanceof Error ? e.message : "Unknown error";
        errors.push(`${providerConfig.provider}: ${errorMsg}`);
        console.error(`${providerConfig.provider} error:`, errorMsg);
      }
    }

    // Sort by aspect ratio preference (Pinterest likes 2:3 ratio)
    const sortedImages = allImages.sort((a, b) => {
      const ratioA = a.height / a.width;
      const ratioB = b.height / b.width;
      const targetRatio = 1.5; // 2:3 ratio
      return Math.abs(ratioA - targetRatio) - Math.abs(ratioB - targetRatio);
    });

    return new Response(
      JSON.stringify({
        images: sortedImages.slice(0, 40),
        total: sortedImages.length,
        providers: providersToUse.map(p => p.provider),
        errors: errors.length > 0 ? errors : undefined,
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Stock images error:", error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : "Unknown error",
        images: []
      }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
