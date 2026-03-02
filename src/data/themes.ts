import type { Theme } from "@/components/ThemeProvider";

/**
 * Maps theme IDs to display labels. Shared between Navbar and FloatingPromptButton.
 */
export const themeLabels: Record<Theme, string> = {
  default: "Default",
  "m3-expressive": "Material 3",
  "liquid-glass": "Liquid Glass",
  "fluent-2": "Fluent 2",
  glassmorphism: "Glassmorphism",
  neumorphism: "Neumorphism",
  neubrutalism: "Neubrutalism",
  "bento-grid": "Bento Grid",
  "accessibility-first": "Accessibility",
  "headless-components": "Headless",
  "aurora-gradients": "Aurora",
};

/** Set of style IDs that have a live CSS theme (switchable from nav). */
export const themeIds = new Set<string>([
  "m3-expressive",
  "liquid-glass",
  "fluent-2",
  "glassmorphism",
  "neumorphism",
  "neubrutalism",
  "bento-grid",
  "accessibility-first",
  "headless-components",
  "aurora-gradients",
]);
