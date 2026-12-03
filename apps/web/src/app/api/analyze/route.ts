import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";

const client = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY!,
});

const SYSTEM_PROMPT = `You are a market research agent helping entrepreneurs evaluate business ideas by analyzing the supply and demand data for their local area
When given a business idea and location, you will:
1. Identify the relevant unit/product types for that business (e.g., for RV rental: Class A Motorhome, Class B Sprinter Van, Class C Motorhome, Travel Trailer, Fifth Wheel)
2. Search rental platforms relevant to that business (e.g., RVShare, Outdoorsy for RVs; Turo for cars; Airbnb, VRBO for vacation rentals; etc.)
3. For each unit type, simulate searching as a consumer for:
   - THIS WEEKEND (upcoming Friday–Sunday)
   - SAME WEEKEND NEXT YEAR (exactly 52 weeks later)
   Within 50 miles of the given location
4. Estimate supply (total listings available) and demand (% booked/unavailable) for each scenario

Return ONLY a JSON object with this exact structure (no markdown, no explanation):
{
  "business": "string describing the business idea",
  "location": "string with the location",
  "platforms": ["array of platform names used for research"],
  "this_weekend": "string like 'Apr 11–13, 2026'",
  "next_year_weekend": "string like 'Apr 10–12, 2027'",
  "units": [
    {
      "type": "string unit type name",
      "icon": "single emoji representing this unit",
      "this_year": {
        "total_listed": number,
        "booked_count": number,
        "available_count": number,
        "occupancy_rate": number between 0-100
      },
      "next_year": {
        "total_listed": number,
        "booked_count": number,
        "available_count": number,
        "occupancy_rate": number between 0-100
      },
      "demand_score": number between 0-100,
      "verdict": "one of: STRONG BUY | BUY | NEUTRAL | AVOID",
      "insight": "one sentence insight about this unit type"
    }
  ],
  "summary": "2-3 sentence overall market summary and top recommendation"
}

Base your estimates on real market knowledge. Be realistic — most markets have 40-80% occupancy for popular unit types on peak weekends. Use web search to find actual current data if possible. If you cannot access live data, use your best knowledge of typical market conditions for that location and business type.`;


export async function POST(request: Request) { 
    try {
        const { location, idea } = await request.json();

        const res = await client.messages.create({
            model: "claude-sonnet-4-20250514",
            max_tokens: 4096,
            system: SYSTEM_PROMPT,
            messages: [
                {
                    role: "user",
                    content: `Business idea: ${idea}\nLocation: ${location}\n\nResearch this market and return the JSON analysis.`,
                },
            ]
,        });
        const text = res.content
            .filter((b) => b.type === "text")
            .map((b) => b.text)
            .join("");

        const jsonMatch = text.match(/\{[\s\S]*\}/);
        console.log({ text, jsonMatch });
        if(!jsonMatch) {
            throw new Error("No JSON returned from analysis");
        }
        let parsed;
       try {
        parsed = JSON.parse(jsonMatch[0]);
       } catch(parseError) {
         // Strip any trailing incomplete data and try again
          const cleaned = jsonMatch[0]
          .replace(/,\s*([}\]])/g, "$1")  // remove trailing commas
          .replace(/[\x00-\x1F\x7F]/g, "") // remove control characters
          .trim();
          parsed = JSON.parse(cleaned);
       }
        return NextResponse.json(parsed);
    } catch (error) {
        console.error("Error analyzing market:", error);
        return NextResponse.json({ error: "Failed to analyze market" }, { status: 500 });
    }
  
};
 
