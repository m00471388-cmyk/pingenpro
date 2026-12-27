import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export type AssetType = "favicon" | "og" | "blog_thumbnail" | "pin";
export type AssetStyle = "modern" | "minimal" | "bold" | "gradient";

interface GenerateAssetOptions {
  type: AssetType;
  title?: string;
  category?: string;
  style?: AssetStyle;
  siteName?: string;
}

interface GeneratedAsset {
  imageUrl: string;
  type: AssetType;
}

export const useBrandAssets = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const generateAsset = async (options: GenerateAssetOptions): Promise<GeneratedAsset | null> => {
    setIsGenerating(true);
    
    try {
      const { data, error } = await supabase.functions.invoke("generate-branded-image", {
        body: {
          type: options.type,
          title: options.title,
          category: options.category,
          style: options.style || "modern",
          siteName: options.siteName || "PinGenerator",
        },
      });

      if (error) throw error;

      if (data?.imageUrl) {
        return {
          imageUrl: data.imageUrl,
          type: options.type,
        };
      }

      throw new Error(data?.error || "Failed to generate image");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to generate image";
      toast({
        title: "Generation Failed",
        description: message,
        variant: "destructive",
      });
      return null;
    } finally {
      setIsGenerating(false);
    }
  };

  const generateFavicon = () => generateAsset({ type: "favicon" });
  
  const generateOGImage = (title?: string) => 
    generateAsset({ type: "og", title });
  
  const generateBlogThumbnail = (title: string, category?: string, style?: AssetStyle) =>
    generateAsset({ type: "blog_thumbnail", title, category, style });
  
  const generatePin = (title: string, category?: string, style?: AssetStyle) =>
    generateAsset({ type: "pin", title, category, style });

  return {
    isGenerating,
    generateAsset,
    generateFavicon,
    generateOGImage,
    generateBlogThumbnail,
    generatePin,
  };
};
