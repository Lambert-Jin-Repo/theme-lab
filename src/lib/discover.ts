import type { DesignStyle } from "@/data/styles";

const MINIMAX_ENDPOINT =
  "https://api.minimax.io/v1/text/chatcompletion_v2";

const SYSTEM_PROMPT = `You are a frontend design expert who stays on top of the latest UI/UX trends, design systems, CSS features, and visual paradigms used in modern web development. You provide accurate, well-researched information about design styles and always return valid JSON when asked.`;

const USER_PROMPT = `List 5 trending or newly emerging frontend design styles, paradigms, or CSS features that are gaining popularity in web development. For each, provide: name, category (one of: Design Systems, Visual Paradigms, Modern CSS), a one-sentence tagline, an AI prompt that could generate a UI in this style, and a reference URL to learn more. Return as JSON array with this exact shape:
[
  {
    "name": "Style Name",
    "category": "Design Systems" | "Visual Paradigms" | "Modern CSS",
    "tagline": "One-sentence description",
    "prompt": "Detailed AI prompt to generate a UI in this style",
    "referenceUrl": "https://example.com"
  }
]
Return ONLY the JSON array, no additional text.`;

type MiniMaxResponse = {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
};

type RawStyleCandidate = {
  name: string;
  category: "Design Systems" | "Visual Paradigms" | "Modern CSS";
  tagline: string;
  prompt: string;
  referenceUrl: string;
};

const VALID_CATEGORIES = new Set([
  "Design Systems",
  "Visual Paradigms",
  "Modern CSS",
]);

/**
 * Convert a style name to a URL-friendly ID (lowercase, hyphenated).
 */
function nameToId(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Extract a JSON array from a string that may contain markdown code blocks.
 */
function extractJson(raw: string): string {
  // Try to extract from markdown code block first
  const codeBlockMatch = raw.match(/```(?:json)?\s*\n?([\s\S]*?)\n?```/);
  if (codeBlockMatch) {
    return codeBlockMatch[1].trim();
  }

  // Try to find a JSON array directly
  const arrayMatch = raw.match(/\[[\s\S]*\]/);
  if (arrayMatch) {
    return arrayMatch[0];
  }

  return raw.trim();
}

/**
 * Validate that a candidate has the required fields and correct types.
 */
function isValidCandidate(obj: unknown): obj is RawStyleCandidate {
  if (typeof obj !== "object" || obj === null) return false;
  const o = obj as Record<string, unknown>;
  return (
    typeof o.name === "string" &&
    o.name.length > 0 &&
    typeof o.category === "string" &&
    VALID_CATEGORIES.has(o.category) &&
    typeof o.tagline === "string" &&
    o.tagline.length > 0 &&
    typeof o.prompt === "string" &&
    o.prompt.length > 0 &&
    typeof o.referenceUrl === "string" &&
    o.referenceUrl.length > 0
  );
}

/**
 * Discover new frontend design styles using the MiniMax AI API.
 *
 * @param existingIds - Array of existing style IDs to deduplicate against
 * @param apiKey - MiniMax API key
 * @returns Array of new DesignStyle entries (without screenshots)
 */
export async function discoverNewStyles(
  existingIds: string[],
  apiKey: string,
): Promise<DesignStyle[]> {
  if (!apiKey) {
    throw new Error("MiniMax API key is required");
  }

  const existingIdSet = new Set(existingIds);

  // Call MiniMax API
  const response = await fetch(MINIMAX_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "M2-her",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: USER_PROMPT },
      ],
      max_completion_tokens: 2048,
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "Unknown error");
    throw new Error(
      `MiniMax API returned ${response.status}: ${errorText}`,
    );
  }

  const data = (await response.json()) as MiniMaxResponse & {
    base_resp?: { status_code: number; status_msg: string };
  };

  // Check for MiniMax-specific error codes (e.g., insufficient balance)
  if (data.base_resp && data.base_resp.status_code !== 0) {
    throw new Error(
      `MiniMax API error (${data.base_resp.status_code}): ${data.base_resp.status_msg}`,
    );
  }

  const rawContent = data?.choices?.[0]?.message?.content;
  if (!rawContent) {
    throw new Error("MiniMax API returned an empty response");
  }

  // Parse JSON from response (handle markdown code blocks)
  const jsonString = extractJson(rawContent);
  let candidates: unknown[];
  try {
    candidates = JSON.parse(jsonString) as unknown[];
  } catch {
    throw new Error(
      `Failed to parse MiniMax response as JSON: ${jsonString.slice(0, 200)}...`,
    );
  }

  if (!Array.isArray(candidates)) {
    throw new Error("MiniMax response is not a JSON array");
  }

  // Validate, transform, and deduplicate
  const newStyles: DesignStyle[] = [];

  for (const candidate of candidates) {
    if (!isValidCandidate(candidate)) {
      continue;
    }

    const id = nameToId(candidate.name);
    if (!id || existingIdSet.has(id)) {
      continue;
    }

    // Prevent duplicates within the same batch
    existingIdSet.add(id);

    newStyles.push({
      id,
      name: candidate.name,
      category: candidate.category,
      tagline: candidate.tagline,
      image: `/images/${id}.png`,
      prompt: candidate.prompt,
      referenceUrl: candidate.referenceUrl,
    });
  }

  return newStyles;
}
