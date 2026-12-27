import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { keyword, niche, action } = await req.json();

    if (!keyword) {
      return new Response(
        JSON.stringify({ error: "Keyword is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      return new Response(
        JSON.stringify({ error: "AI service not configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Generate pins for a specific keyword
    if (action === "generate_pins") {
      return await generatePins(keyword, niche, LOVABLE_API_KEY);
    }

    // Default: keyword research with volume estimates
    return await keywordResearch(keyword, niche, LOVABLE_API_KEY);
  } catch (error) {
    console.error("Keyword research error:", error);
    return new Response(
      JSON.stringify({ error: error.message || "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});

async function keywordResearch(keyword: string, niche: string | undefined, apiKey: string) {
  const currentYear = new Date().getFullYear();
  const systemPrompt = `You are a 2026-grade Pinterest keyword research AI. The current year is ${currentYear}. NEVER hardcode past years.

Given a seed keyword and optional niche, generate keyword research data optimized for Pinterest SEO.

Return a JSON response using the tool provided with:
- 30-50 keyword variations grouped by search intent
- Each keyword should have: keyword text, intent type, estimated competition level, AI-estimated monthly search volume range, trend signal, and Pinterest suitability
- Intent types: "informational", "how-to", "listicle", "product", "inspirational"
- Competition levels: "low", "medium", "high"
- Estimated volume: provide a range like "1K-5K", "5K-10K", "10K-50K", "50K-100K", "100K+"
- Trend: "rising", "evergreen", "seasonal", "declining"

CRITICAL RULES:
- Do NOT repeat similar keyword phrasing across results
- Avoid outdated modifiers or generic filler words
- Prefer keywords that visually perform well on Pinterest
- Focus on long-tail, problem-solving keywords
- Include Pinterest suitability rating (High / Medium / Low) based on visual search potential
- Suggest content format for each: Pin, Blog, Carousel, Video Pin
- Before final output, check for repetitive patterns and regenerate if found`;

  const userPrompt = `Seed keyword: "${keyword}"${niche ? `\nNiche: "${niche}"` : ""}

Generate Pinterest-optimized keyword research data with volume estimates and trend signals.`;

  const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "google/gemini-3-flash-preview",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      tools: [
        {
          type: "function",
          function: {
            name: "return_keyword_research",
            description: "Return structured keyword research results",
            parameters: {
              type: "object",
              properties: {
                keywords: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      keyword: { type: "string" },
                      intent: { type: "string", enum: ["informational", "how-to", "listicle", "product", "inspirational"] },
                      competition: { type: "string", enum: ["low", "medium", "high"] },
                      pin_idea: { type: "string" },
                      estimated_volume: { type: "string", description: "Estimated monthly search volume range like '1K-5K'" },
                      trend: { type: "string", enum: ["rising", "evergreen", "seasonal", "declining"] },
                    },
                    required: ["keyword", "intent", "competition", "pin_idea", "estimated_volume", "trend"],
                    additionalProperties: false,
                  },
                },
                summary: { type: "string" },
                recommended_pins_per_week: { type: "number" },
                best_pin_types: { type: "array", items: { type: "string" } },
              },
              required: ["keywords", "summary", "recommended_pins_per_week", "best_pin_types"],
              additionalProperties: false,
            },
          },
        },
      ],
      tool_choice: { type: "function", function: { name: "return_keyword_research" } },
    }),
  });

  if (!response.ok) {
    return handleAIError(response);
  }

  const data = await response.json();
  const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];

  if (!toolCall?.function?.arguments) {
    return new Response(
      JSON.stringify({ error: "No results generated" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }

  const result = JSON.parse(toolCall.function.arguments);
  return new Response(JSON.stringify(result), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
}

async function generatePins(keyword: string, niche: string | undefined, apiKey: string) {
  const currentYear = new Date().getFullYear();
  const systemPrompt = `You are a 2026-grade Pinterest content strategist. The current year is ${currentYear}.

Generate pin ideas optimized for Pinterest saves, clicks, and engagement.

Return up to 10 pin ideas using the tool provided. Each pin should have:
- SEO-optimized title (max 100 chars) — attention-grabbing, visual-first language
- Engaging description (max 200 chars) — first line must hook curiosity, natural creator tone
- Relevant hashtags (5-8, non-spammy)
- Suggested pin type (tutorial, checklist, listicle, infographic, quote, tips, comparison, recipe, how-to, product)
- 3 overlay text variations (short, punchy text for the pin image)

CRITICAL TITLE RULES:
- Do NOT repeat title structure across outputs
- Do NOT force years unless the topic is time-sensitive
- Avoid generic words like "Ultimate", "Best Ever", "Amazing"
- Mix these patterns: curiosity, outcome-based, problem-solution, visual promise, time-saving
- Each title must feel written by a real creator, not AI-generated

ANTI-REPETITION: Before final output, check if titles or descriptions look similar. If yes, regenerate internally.`;

  const userPrompt = `Keyword: "${keyword}"${niche ? `\nNiche: "${niche}"` : ""}

Generate Pinterest pin ideas for this keyword.`;

  const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "google/gemini-3-flash-preview",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      tools: [
        {
          type: "function",
          function: {
            name: "return_pin_ideas",
            description: "Return generated pin ideas",
            parameters: {
              type: "object",
              properties: {
                pins: {
                  type: "array",
                  items: {
                    type: "object",
                    properties: {
                      title: { type: "string" },
                      description: { type: "string" },
                      hashtags: { type: "array", items: { type: "string" } },
                      pin_type: { type: "string" },
                    },
                    required: ["title", "description", "hashtags", "pin_type"],
                    additionalProperties: false,
                  },
                },
              },
              required: ["pins"],
              additionalProperties: false,
            },
          },
        },
      ],
      tool_choice: { type: "function", function: { name: "return_pin_ideas" } },
    }),
  });

  if (!response.ok) {
    return handleAIError(response);
  }

  const data = await response.json();
  const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];

  if (!toolCall?.function?.arguments) {
    return new Response(
      JSON.stringify({ error: "No pins generated" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }

  const result = JSON.parse(toolCall.function.arguments);
  return new Response(JSON.stringify(result), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
}

async function handleAIError(response: Response) {
  if (response.status === 429) {
    return new Response(
      JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }),
      { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
  if (response.status === 402) {
    return new Response(
      JSON.stringify({ error: "AI credits exhausted. Please add credits to continue." }),
      { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
  const errorText = await response.text();
  console.error("AI error:", response.status, errorText);
  return new Response(
    JSON.stringify({ error: "AI generation failed" }),
    { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
  );
}
