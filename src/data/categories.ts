export const CATEGORIES = [
  "Design Systems",
  "Visual Paradigms",
  "Modern CSS",
] as const;

export type Category = (typeof CATEGORIES)[number];
