import type { Theme } from "@/data/theme-registry";
import { THEME_REGISTRY } from "@/data/theme-registry";

/** Generate the DOM element ID for a style card. */
export function cardElementId(id: string): string {
  return `card-${id}`;
}

/** Type guard: checks if a string is a valid Theme. */
export function isTheme(id: string): id is Theme {
  return id in THEME_REGISTRY;
}
