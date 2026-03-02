import type { DesignStyle } from "@/data/styles";

const GEMINI_ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-pro-preview:generateContent";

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

type GeminiResponse = {
  candidates?: Array<{
    content: {
      parts: Array<{
        text: string;
      }>;
    };
  }>;
  error?: {
    code: number;
    message: string;
    status: string;
  };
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
  // Strip markdown code fences first
  const cleaned = raw.replace(/```json\s*/g, "").replace(/```\s*/g, "");

  // Find the JSON array
  const arrayMatch = cleaned.match(/\[[\s\S]*\]/);
  if (arrayMatch) {
    return arrayMatch[0];
  }

  return cleaned.trim();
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
 * Normalize a name to keywords for fuzzy dedup (e.g., "CSS Container Queries" → "container queries").
 */
function normalizeKeywords(name: string): string {
  return name
    .toLowerCase()
    .replace(/\bcss\b/g, "")
    .replace(/\bapi\b/g, "")
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Discover new frontend design styles using the Google Gemini API.
 *
 * @param existingIds - Array of existing style IDs to deduplicate against
 * @param existingNames - Array of existing style names for semantic dedup
 * @param apiKey - Gemini API key
 * @returns Array of new DesignStyle entries (without screenshots)
 */
export async function discoverNewStyles(
  existingIds: string[],
  apiKey: string,
  existingNames: string[] = [],
): Promise<DesignStyle[]> {
  if (!apiKey) {
    throw new Error("Gemini API key is required");
  }

  const existingIdSet = new Set(existingIds);
  const existingKeywords = new Set(existingNames.map(normalizeKeywords));

  // Call Gemini API
  const response = await fetch(`${GEMINI_ENDPOINT}?key=${apiKey}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: SYSTEM_PROMPT }],
      },
      contents: [
        {
          role: "user",
          parts: [{ text: USER_PROMPT }],
        },
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 8192,
        responseMimeType: "application/json",
      },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "Unknown error");
    throw new Error(
      `Gemini API returned ${response.status}: ${errorText}`,
    );
  }

  const data = (await response.json()) as GeminiResponse;

  // Check for Gemini-specific errors
  if (data.error) {
    throw new Error(
      `Gemini API error (${data.error.code}): ${data.error.message}`,
    );
  }

  const rawContent = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawContent) {
    throw new Error("Gemini API returned an empty response");
  }

  // Parse JSON from response
  const jsonString = extractJson(rawContent);
  let candidates: unknown[];
  try {
    candidates = JSON.parse(jsonString) as unknown[];
  } catch (parseError) {
    const errMsg = parseError instanceof Error ? parseError.message : String(parseError);
    throw new Error(
      `Failed to parse Gemini response as JSON (${errMsg}): ${jsonString.slice(0, 300)}...`,
    );
  }

  if (!Array.isArray(candidates)) {
    throw new Error("Gemini response is not a JSON array");
  }

  // Validate, transform, and deduplicate
  const newStyles: DesignStyle[] = [];

  for (const candidate of candidates) {
    if (!isValidCandidate(candidate)) {
      continue;
    }

    const id = nameToId(candidate.name);
    const keywords = normalizeKeywords(candidate.name);
    if (!id || existingIdSet.has(id) || existingKeywords.has(keywords)) {
      continue;
    }

    // Prevent duplicates within the same batch (both ID and keyword level)
    existingIdSet.add(id);
    existingKeywords.add(keywords);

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
