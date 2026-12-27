import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

interface GenerateRequest {
  type: "title" | "description" | "both" | "image" | "hashtags";
  content: string;
  imageUrl?: string;
  style?: string;
  maxLength?: number;
  keepSimilar?: boolean;
  seoLevel?: 'low' | 'medium' | 'high';
}

interface AIProviderConfig {
  enabled: boolean;
  api_key?: string;
  model: string;
}

interface AIProviders {
  lovable: AIProviderConfig;
  openai: AIProviderConfig;
  deepseek: AIProviderConfig;
  gemini: AIProviderConfig;
}

async function getAIConfig(): Promise<{ providers: AIProviders; defaultProvider: string }> {
  const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
  const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const supabase = createClient(supabaseUrl, supabaseServiceKey);

  const [providersResult, defaultResult] = await Promise.all([
    supabase.from("app_config").select("value").eq("key", "ai_providers").single(),
    supabase.from("app_config").select("value").eq("key", "ai_default_provider").single(),
  ]);

  const providers = (providersResult.data?.value as unknown as AIProviders) || {
    lovable: { enabled: true, model: "google/gemini-3-flash-preview" },
    openai: { enabled: false, api_key: "", model: "gpt-4" },
    deepseek: { enabled: false, api_key: "", model: "deepseek-chat" },
    gemini: { enabled: false, api_key: "", model: "gemini-pro" },
  };

  const defaultProvider = (defaultResult.data?.value as string)?.replace(/"/g, "") || "lovable";

  return { providers, defaultProvider };
}

async function callLovableAI(messages: { role: string; content: string }[], model: string): Promise<string> {
  const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
  if (!LOVABLE_API_KEY) {
    throw new Error("LOVABLE_API_KEY is not configured");
  }

  const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${LOVABLE_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ model, messages }),
  });

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error("RATE_LIMIT");
    }
    if (response.status === 402) {
      throw new Error("PAYMENT_REQUIRED");
    }
    throw new Error(`AI gateway error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || "";
}

async function callOpenAI(messages: { role: string; content: string }[], apiKey: string, model: string): Promise<string> {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ model, messages }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || "";
}

async function callDeepSeek(messages: { role: string; content: string }[], apiKey: string, model: string): Promise<string> {
  const response = await fetch("https://api.deepseek.com/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ model, messages }),
  });

  if (!response.ok) {
    throw new Error(`DeepSeek error: ${response.status}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || "";
}

async function callGemini(messages: { role: string; content: string }[], apiKey: string, model: string): Promise<string> {
  // Use Gemini's REST API
  const contents = messages.map(m => ({
    role: m.role === "system" ? "user" : m.role,
    parts: [{ text: m.content }],
  }));

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents }),
    }
  );

  if (!response.ok) {
    throw new Error(`Gemini error: ${response.status}`);
  }

  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || "";
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { type, content, imageUrl, style, maxLength = 60, keepSimilar = true, seoLevel = 'medium' } = (await req.json()) as GenerateRequest;

    // Get AI configuration from database
    const { providers, defaultProvider } = await getAIConfig();
    const selectedProvider = providers[defaultProvider as keyof AIProviders];

    const currentYear = new Date().getFullYear();
    let systemPrompt = "";
    let userPrompt = "";

    // SEO level descriptions
    const seoLevelDesc = {
      low: "Make minimal changes while adding light SEO optimization",
      medium: "Balance readability with SEO best practices",
      high: "Maximize SEO impact with keyword-rich, engaging content"
    };

    if (type === "title") {
      systemPrompt = `You are a 2026-grade Pinterest SEO expert. Current year: ${currentYear}. NEVER hardcode past years.

Generate a catchy, click-worthy Pinterest title.

CRITICAL RULES:
- MAXIMUM ${maxLength} characters (STRICT limit)
- ${keepSimilar ? "Keep core meaning and key terms similar to the original" : "You may completely rewrite for better engagement"}
- ${seoLevelDesc[seoLevel]}
- Do NOT repeat title structure patterns
- Do NOT force years unless the topic is time-sensitive
- Avoid generic words like "Ultimate", "Best Ever", "Amazing"
- Mix patterns: curiosity, outcome-based, problem-solution, visual promise, time-saving
- Front-load important keywords
- Create curiosity or offer clear value
- Must feel written by a real creator, not AI

ANTI-REPETITION: Before responding, verify this title uses a unique structure.

Return ONLY the title text, nothing else. No quotes, no explanation.`;
      userPrompt = `Generate a Pinterest-optimized title (max ${maxLength} chars) for this content:\n\n${content}`;
    } else if (type === "description") {
      systemPrompt = `You are a 2026-grade Pinterest SEO expert. Current year: ${currentYear}.

Generate an engaging Pinterest description (max 500 characters).

RULES:
- ${seoLevelDesc[seoLevel]}
- First line MUST hook curiosity — no generic openings
- Explain value clearly in a natural, creator-style tone
- End with subtle CTA
- Include 3-5 relevant hashtags at the end
- No keyword stuffing — maximize saves and clicks, not just rankings
- ${keepSimilar ? "Maintain the original topic and key points" : "Optimize freely for maximum engagement"}
- Avoid robotic phrases like "In this pin..." or "This comprehensive guide..."
- Be formatted for easy reading with short sentences

Return ONLY the description text with hashtags, nothing else.`;
      userPrompt = `Generate a Pinterest-optimized description for this content:\n\n${content}`;
    } else if (type === "both") {
      systemPrompt = `You are a 2026-grade Pinterest SEO expert. Current year: ${currentYear}. NEVER hardcode past years.

Generate both a title and description for a Pinterest pin.

For the title (max 100 characters):
- Attention-grabbing with power words — no generic "Ultimate" or "Best Ever"
- Include relevant keywords naturally
- Mix patterns: curiosity, outcome-based, problem-solution, visual promise
- Must feel human-written, not templated

For the description (max 500 characters):
- First line MUST hook curiosity
- Natural, creator-style tone — no keyword stuffing
- Include 3-5 relevant hashtags at the end
- Clear call-to-action
- Maximize saves and clicks, not just rankings

ANTI-REPETITION: Verify title and description use unique structures before responding.

Return your response as JSON with this exact format:
{"title": "your title here", "description": "your description here #hashtag1 #hashtag2"}`;
      userPrompt = `Generate Pinterest-optimized title and description for:\n\n${content}`;
    } else if (type === "hashtags") {
      systemPrompt = `You are a Pinterest hashtag expert. Generate relevant, trending hashtags for Pinterest.

RULES:
- Generate exactly 15 hashtags
- Mix of popular (high reach) and niche (targeted) hashtags
- Include 2-3 broad hashtags for maximum reach
- Include 5-7 specific niche hashtags for targeting
- Include 3-5 long-tail hashtags for less competition
- Include the primary topic/keyword
- No duplicate or repetitive hashtags
- Format: one hashtag per line, with # prefix
- No explanations, just hashtags

Return ONLY the hashtags, one per line.`;
      userPrompt = `Generate Pinterest hashtags for: ${content}`;
    } else if (type === "image") {
      systemPrompt = `You are a creative AI that generates Pinterest pin images. Create a detailed, visually appealing image prompt.`;
      userPrompt = `Create a ${style || 'modern, clean'} Pinterest pin image for: ${content}`;
      
      // For image generation, always use Lovable AI with the image model
      const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
      if (!LOVABLE_API_KEY) {
        throw new Error("LOVABLE_API_KEY is not configured");
      }

      const imageResponse = await fetch(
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
              { role: "system", content: systemPrompt },
              { role: "user", content: userPrompt },
            ],
            modalities: ["image", "text"],
          }),
        }
      );

      if (!imageResponse.ok) {
        if (imageResponse.status === 429) {
          return new Response(
            JSON.stringify({ error: "Rate limit exceeded, please try again later." }),
            { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
          );
        }
        throw new Error(`AI gateway error: ${imageResponse.status}`);
      }

      const imageData = await imageResponse.json();
      const generatedImage = imageData.choices?.[0]?.message?.images?.[0]?.image_url?.url;

      return new Response(
        JSON.stringify({ 
          success: true, 
          imageUrl: generatedImage,
          type: "image" 
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Text generation using the configured provider
    const messages = [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ];

    let generatedContent = "";

    try {
      switch (defaultProvider) {
        case "openai":
          if (selectedProvider.enabled && selectedProvider.api_key) {
            generatedContent = await callOpenAI(messages, selectedProvider.api_key, selectedProvider.model);
          } else {
            generatedContent = await callLovableAI(messages, "google/gemini-3-flash-preview");
          }
          break;
        case "deepseek":
          if (selectedProvider.enabled && selectedProvider.api_key) {
            generatedContent = await callDeepSeek(messages, selectedProvider.api_key, selectedProvider.model);
          } else {
            generatedContent = await callLovableAI(messages, "google/gemini-3-flash-preview");
          }
          break;
        case "gemini":
          if (selectedProvider.enabled && selectedProvider.api_key) {
            generatedContent = await callGemini(messages, selectedProvider.api_key, selectedProvider.model);
          } else {
            generatedContent = await callLovableAI(messages, "google/gemini-3-flash-preview");
          }
          break;
        case "lovable":
        default:
          generatedContent = await callLovableAI(messages, selectedProvider.model || "google/gemini-3-flash-preview");
          break;
      }
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : "Unknown error";
      
      if (errorMsg === "RATE_LIMIT") {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded, please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (errorMsg === "PAYMENT_REQUIRED") {
        return new Response(
          JSON.stringify({ error: "Payment required, please add credits." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      // Fallback to Lovable AI on error
      console.error(`${defaultProvider} error, falling back to Lovable AI:`, errorMsg);
      generatedContent = await callLovableAI(messages, "google/gemini-3-flash-preview");
    }

    if (type === "both") {
      // Robust JSON extraction - handle markdown code fences
      const extractJson = (text: string): { title?: string; description?: string } | null => {
        // Strip markdown code fences
        let cleaned = text.replace(/```json\s*/gi, "").replace(/```\s*/gi, "").trim();
        try { return JSON.parse(cleaned); } catch {}
        // Try to find JSON object in text
        const match = cleaned.match(/\{[\s\S]*\}/);
        if (match) { try { return JSON.parse(match[0]); } catch {} }
        return null;
      };

      const parsed = extractJson(generatedContent);
      if (parsed && (parsed.title || parsed.description)) {
        return new Response(
          JSON.stringify({ success: true, title: parsed.title || "", description: parsed.description || "", type: "both" }),
          { headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      // Fallback if JSON parsing fails completely
      const lines = generatedContent.split('\n').filter(l => l.trim());
      return new Response(
        JSON.stringify({ 
          success: true, 
          title: lines[0]?.replace(/^["']|["']$/g, '').substring(0, 100) || "",
          description: lines.slice(1).join(' ').replace(/^["']|["']$/g, '') || generatedContent,
          type: "both" 
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // For single type responses, clean up any accidental quotes/formatting
    const cleanedContent = generatedContent.replace(/^["'`]+|["'`]+$/g, '').trim();

    return new Response(
      JSON.stringify({ success: true, content: cleanedContent, type }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("AI generate error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
