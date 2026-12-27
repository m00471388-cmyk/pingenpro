import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

interface OGImageRequest {
  title: string;
  description?: string;
  type: "page" | "blog" | "pin";
  logoUrl?: string;
  bgColor?: string;
  textColor?: string;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { title, description, type, logoUrl, bgColor = "#FFF5F7", textColor = "#E11D48" } = 
      (await req.json()) as OGImageRequest;

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");

    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    // Generate OG image using AI
    let prompt = "";
    
    if (type === "blog") {
      prompt = `Create a professional blog header image for an article titled "${title}". 
Style: Modern, clean, Pinterest-inspired aesthetic with soft gradients.
Include a subtle decorative element that represents the topic.
Use a ${bgColor} background with ${textColor} accents.
The image should be 1200x630 pixels (OG image standard).
Make it elegant and professional, suitable for social media sharing.
DO NOT include any text in the image.`;
    } else if (type === "pin") {
      prompt = `Create a Pinterest pin preview image for "${title}".
Style: Eye-catching, social media optimized, with vibrant colors.
Include visual elements that represent the topic.
Pinterest aesthetic with modern design.
Make it shareable and engaging.
DO NOT include any text in the image.`;
    } else {
      prompt = `Create a professional Open Graph image for a webpage titled "${title}".
Style: Corporate, clean, with soft gradients and modern design.
Use a ${bgColor} background with ${textColor} accents.
Include subtle decorative geometric elements.
1200x630 pixels standard OG dimensions.
Professional and trustworthy appearance.
DO NOT include any text in the image.`;
    }

    const response = await fetch(
      "https://ai.gateway.lovable.dev/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-2.5-flash-image",
          messages: [
            {
              role: "user",
              content: prompt,
            },
          ],
          modalities: ["image", "text"],
        }),
      }
    );

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded, please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Payment required, please add credits." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      throw new Error(`AI gateway error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    const imageUrl = data.choices?.[0]?.message?.images?.[0]?.image_url?.url;

    if (!imageUrl) {
      throw new Error("No image generated");
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        imageUrl,
        title,
        type 
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("OG image generation error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
