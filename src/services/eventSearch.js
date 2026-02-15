import { buildSearchPrompt, getDateRange } from "../utils/prompts";

const API_URL = "https://api.anthropic.com/v1/messages";

/**
 * Search for events in a given county.
 *
 * In production, this should call YOUR backend which holds the API key.
 * For now, the API key is passed from the client (env var or user input).
 */
export async function searchEvents(county, apiKey, onProgress) {
  const dateRange = getDateRange();
  const startDate = dateRange[0].toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const endDate = dateRange[6].toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const prompt = buildSearchPrompt(county, startDate, endDate);

  onProgress?.("Querying AI with web search for " + county.name + " events...");

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 8000,
      tools: [{ type: "web_search_20250305", name: "web_search" }],
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!response.ok) {
    const errBody = await response.text().catch(() => "");
    throw new Error(`API request failed (${response.status}): ${errBody}`);
  }

  const data = await response.json();
  onProgress?.("Processing results...");

  // Extract text blocks from the response
  const fullText = data.content
    .map((item) => (item.type === "text" ? item.text : ""))
    .filter(Boolean)
    .join("\n");

  // Try to parse structured JSON
  let parsed = null;
  try {
    const cleaned = fullText
      .replace(/```json\s*/g, "")
      .replace(/```\s*/g, "")
      .trim();
    parsed = JSON.parse(cleaned);
  } catch {
    const jsonMatch = fullText.match(/\{[\s\S]*"events"[\s\S]*\}/);
    if (jsonMatch) {
      try {
        parsed = JSON.parse(jsonMatch[0]);
      } catch {
        // Fall through to raw text
      }
    }
  }

  return {
    parsed,
    rawText: fullText,
  };
}
