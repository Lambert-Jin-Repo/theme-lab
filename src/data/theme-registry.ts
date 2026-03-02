/**
 * Single source of truth for all theme metadata.
 * To add a new theme: add one entry here + create its CSS file.
 */
export const THEME_REGISTRY = {
  default: { label: "Default", naturalMode: "light" as const },
  glassmorphism: { label: "Glassmorphism", naturalMode: "dark" as const },
  neumorphism: { label: "Neumorphism", naturalMode: "light" as const },
  neubrutalism: { label: "Neubrutalism", naturalMode: "light" as const },
  "m3-expressive": { label: "Material 3", naturalMode: "light" as const },
  "liquid-glass": { label: "Liquid Glass", naturalMode: "dark" as const },
  "fluent-2": { label: "Fluent 2", naturalMode: "light" as const },
  "bento-grid": { label: "Bento Grid", naturalMode: "light" as const },
  "accessibility-first": { label: "Accessibility", naturalMode: "light" as const },
  "headless-components": { label: "Headless", naturalMode: "light" as const },
  "aurora-gradients": { label: "Aurora", naturalMode: "dark" as const },
} as const satisfies Record<string, { label: string; naturalMode: "dark" | "light" }>;

/** Union of all valid theme IDs. */
export type Theme = keyof typeof THEME_REGISTRY;

/** Dark or light mode. */
export type Mode = "dark" | "light";

/** The fallback theme used on initial load. */
export const DEFAULT_THEME: Theme = "default";

/** Maps every theme ID to its human-readable display label. */
export const themeLabels: Record<Theme, string> = Object.fromEntries(
  Object.entries(THEME_REGISTRY).map(([id, meta]) => [id, meta.label]),
) as Record<Theme, string>;

/** Maps every theme ID to its natural (default) mode. */
export const naturalMode: Record<Theme, Mode> = Object.fromEntries(
  Object.entries(THEME_REGISTRY).map(([id, meta]) => [id, meta.naturalMode]),
) as Record<Theme, Mode>;

/** Set of style IDs that have a live CSS theme (all except "default"). */
export const themeIds = new Set<Theme>(
  (Object.keys(THEME_REGISTRY) as Theme[]).filter((k) => k !== DEFAULT_THEME),
);
