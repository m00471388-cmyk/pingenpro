import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { keyword, volume, competition, niche } = await req.json();
    if (!keyword) throw new Error("keyword is required");

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY not configured");

    const volumeContext = volume
      ? `Search volume is approximately ${volume}. ${
          parseInt(volume) > 20000
            ? "Since volume is HIGH, focus on long-tail variations and competitive differentiation."
            : parseInt(volume) > 5000
            ? "Medium volume — balance between specificity and reach."
            : "Low volume — use broader related subtopics to capture wider audience."
        }`
      : "Volume data not available — assume medium volume strategy.";

    const competitionContext = competition
      ? `Competition level: ${competition}. ${
          competition === "high"
            ? "Focus on unique angles and underserved subtopics."
            : competition === "low"
            ? "Great opportunity — cover comprehensively."
            : "Moderate competition — mix broad and niche angles."
        }`
      : "";

    const nicheContext = niche ? `Niche/industry: ${niche}. Tailor all content to this niche.` : "";

    const systemPrompt = `You are a Pinterest content strategist. Generate a 30-day Pinterest growth plan. Return structured data via the provided tool.`;

    const userPrompt = `Create a 30-day Pinterest content strategy for the keyword: "${keyword}"

${volumeContext}
${competitionContext}
${nicheContext}

Rules:
- Create 7 content clusters: Informational, Listicle, Problem-Solution, How-To, Comparison, Seasonal, FAQ
- Generate 4-5 related sub-keywords per cluster
- Create 30 unique daily topics rotating across clusters
- Apply 4-week phasing: Week 1 (Awareness/educational), Week 2 (Engagement/interactive), Week 3 (Authority/expert), Week 4 (Conversion/action)
- Each topic needs: title (Pinterest-optimized, high CTR), description, content_type, cta, hashtags (5), engagement_score (1-10), items (3-6 short text strings relevant to content type)
- For "items": checklist → actionable task labels, tips → tip headlines, comparison → feature names, infographic → stat/fact labels, faq → question strings, listicle → list items
- Diversify content — avoid repetition
- Include strong Pinterest-style hooks
- Optimize for Pinterest click-through
- Estimate growth metrics based on keyword data

Content type must be one of: listicle, infographic, quote, comparison, tutorial, product, checklist, how-to, tips, story`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        tools: [
          {
            type: "function",
            function: {
              name: "generate_30day_plan",
              description: "Generate a complete 30-day Pinterest content strategy",
              parameters: {
                type: "object",
                properties: {
                  clusters: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        name: { type: "string" },
                        type: { type: "string", enum: ["informational", "listicle", "problem-solution", "how-to", "comparison", "seasonal", "faq"] },
                        sub_keywords: { type: "array", items: { type: "string" } },
                      },
                      required: ["name", "type", "sub_keywords"],
                    },
                  },
                  daily_plan: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        day: { type: "number" },
                        title: { type: "string" },
                        description: { type: "string" },
                        content_type: { type: "string" },
                        cta: { type: "string" },
                        hashtags: { type: "array", items: { type: "string" } },
                        engagement_score: { type: "number" },
                        week: { type: "number" },
                        phase: { type: "string", enum: ["awareness", "engagement", "authority", "conversion"] },
                        items: { type: "array", items: { type: "string" }, description: "3-6 short content items relevant to the content_type (checklist items, tip headlines, comparison features, stat labels, FAQ questions)" },
                      },
                      required: ["day", "title", "description", "content_type", "cta", "hashtags", "engagement_score", "week", "phase", "items"],
                    },
                  },
                  metrics: {
                    type: "object",
                    properties: {
                      estimated_monthly_reach: { type: "number" },
                      engagement_score: { type: "number" },
                      content_diversity_score: { type: "number" },
                      consistency_score: { type: "number" },
                    },
                    required: ["estimated_monthly_reach", "engagement_score", "content_diversity_score", "consistency_score"],
                  },
                },
                required: ["clusters", "daily_plan", "metrics"],
              },
            },
          },
        ],
        tool_choice: { type: "function", function: { name: "generate_30day_plan" } },
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please add credits." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const text = await response.text();
      console.error("AI error:", response.status, text);
      throw new Error("AI generation failed");
    }

    const aiData = await response.json();
    const toolCall = aiData.choices?.[0]?.message?.tool_calls?.[0];
    if (!toolCall?.function?.arguments) throw new Error("No tool call response");

    const plan = JSON.parse(toolCall.function.arguments);

    return new Response(JSON.stringify(plan), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("generate-30day-plan error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
