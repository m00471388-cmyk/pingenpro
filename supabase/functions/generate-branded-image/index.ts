import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

interface BrandedImageRequest {
  type: "favicon" | "og" | "blog_thumbnail" | "pin";
  title?: string;
  category?: string;
  style?: "modern" | "minimal" | "bold" | "gradient";
  siteName?: string;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { type, title, category, style = "modern", siteName = "PinGenerator" } = 
      (await req.json()) as BrandedImageRequest;
    
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    let prompt = "";
    
    switch (type) {
      case "favicon":
        prompt = `Create a professional, modern favicon icon for "${siteName}". 
Design specifications:
- Square format, simple and recognizable at 32x32px
- Use a stylized "P" letter or pin icon
- Colors: Rose pink (#E11D48) as primary, clean white background
- Modern, minimal design that works at small sizes
- Professional SaaS/tech aesthetic
- No text, just the icon symbol
- Flat design style with subtle depth
The icon should represent Pinterest pin creation and look professional.`;
        break;
        
      case "og":
        prompt = `Create a professional Open Graph social sharing image for "${siteName}" - a Pinterest Pin Generator tool.
Design specifications:
- Landscape 1200x630px dimensions
- Clean, modern gradient background (rose pink to coral)
- Include the text "${siteName}" prominently in bold, modern typography
- Add subtle tagline "AI-Powered Pinterest Pin Generator"
- Include abstract pin/sparkle graphics
- Professional SaaS marketing aesthetic
- Bright, eye-catching colors that stand out in social feeds
- Clean, minimal layout with good contrast`;
        break;
        
      case "blog_thumbnail":
        prompt = `Create a professional blog featured image for an article titled "${title || 'Pinterest Marketing Tips'}".
Design specifications:
- Aspect ratio suitable for blog cards (16:9)
- ${category ? `Category: ${category}` : 'Pinterest/Marketing theme'}
- Include "${siteName}" logo/branding subtly in corner
- ${style === 'gradient' ? 'Vibrant gradient background' : style === 'bold' ? 'Bold colors with strong contrast' : style === 'minimal' ? 'Clean, minimal design' : 'Modern, professional look'}
- Typography: Include the title text in an attractive way
- Colors: Primary rose/pink tones with complementary accents
- Professional blog/marketing aesthetic
- Should look good as a thumbnail and full-size
- Add relevant visual elements (pins, charts, social icons)`;
        break;
        
      case "pin":
        prompt = `Create a Pinterest pin image about "${title || 'Pinterest Tips'}".
Design specifications:
- Vertical Pinterest format (2:3 ratio, 1000x1500px style)
- Eye-catching design optimized for Pinterest
- Include the title "${title}" as bold, readable text overlay
- ${style === 'gradient' ? 'Beautiful gradient background' : style === 'bold' ? 'Bold, contrasting colors' : style === 'minimal' ? 'Clean, minimal aesthetic' : 'Modern, clean design'}
- "${siteName}" branding subtly included
- Category: ${category || 'Pinterest Marketing'}
- Professional pin design that drives engagement
- Clear hierarchy: Image > Title > Branding
- Colors: Rose pink primary with complementary palette`;
        break;
        
      default:
        throw new Error("Invalid image type specified");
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
              role: "system", 
              content: "You are a professional graphic designer specializing in brand assets and social media graphics. Create high-quality, professional images based on the specifications provided." 
            },
            { role: "user", content: prompt },
          ],
          modalities: ["image", "text"],
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits exhausted. Please add more credits to continue." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      
      throw new Error(`AI generation failed: ${response.status}`);
    }

    const data = await response.json();
    const imageUrl = data.choices?.[0]?.message?.images?.[0]?.image_url?.url;
    const textResponse = data.choices?.[0]?.message?.content;

    if (!imageUrl) {
      // Check if there was a safety rejection
      if (textResponse?.includes("safety") || textResponse?.includes("prohibited")) {
        return new Response(
          JSON.stringify({ 
            error: "Image generation was blocked by content filters. Please try with different parameters.",
            details: textResponse 
          }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      throw new Error("No image was generated");
    }

    return new Response(
      JSON.stringify({
        success: true,
        imageUrl,
        type,
        prompt: prompt.substring(0, 200) + "...",
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Branded image generation error:", error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : "Failed to generate image",
        details: "Please try again or use different parameters"
      }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
