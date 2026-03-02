# Modularity Refactor Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Refactor the Design Gallery codebase to follow modular design patterns — centralized theme registry, per-theme CSS files, shared icons, extracted constants.

**Architecture:** Single theme registry derives all theme metadata (types, labels, IDs, natural modes). CSS splits from one 2,134-line file into ~600 base lines + 11 per-theme files. Shared icons module replaces 7 inline SVGs. ModeToggle extracted from Navbar.

**Tech Stack:** Next.js 16, React 19, TypeScript 5, Tailwind CSS v4

**Worktree:** `/Users/liangbojin/Desktop/MyProject/Frontend Design Guide/design-gallery/.worktrees/modularity-refactor`

---

### Task 1: Create Category Constants

**Files:**
- Create: `src/data/categories.ts`
- Modify: `src/data/styles.ts:1-9`
- Modify: `src/app/page.tsx:6-10`
- Modify: `src/components/Navbar.tsx:12`

**Step 1: Create `src/data/categories.ts`**

```typescript
export const CATEGORIES = [
  "Design Systems",
  "Visual Paradigms",
  "Modern CSS",
] as const;

export type Category = (typeof CATEGORIES)[number];
```

**Step 2: Update `src/data/styles.ts` to import Category**

Replace lines 1-9:

```typescript
import type { Category } from "./categories";

export type DesignStyle = {
  id: string;
  name: string;
  category: Category;
  tagline: string;
  image: string;
  prompt: string;
  referenceUrl: string;
};
```

**Step 3: Update `src/app/page.tsx` to import CATEGORIES**

Replace lines 1-10:

```typescript
import { styles } from "@/data/styles";
import { CATEGORIES } from "@/data/categories";
import StyleCard from "@/components/StyleCard";
import Navbar from "@/components/Navbar";
import FloatingPromptButton from "@/components/FloatingPromptButton";
```

And replace line 30 `{categories.map(` with `{CATEGORIES.map(`. Remove the local `categories` const (lines 6-10).

**Step 4: Update `src/components/Navbar.tsx` line 12**

Replace:
```typescript
const categories = ["Design Systems", "Visual Paradigms", "Modern CSS"] as const;
```

With:
```typescript
import { CATEGORIES } from "@/data/categories";
```

And update line 13: `categories.map` → `CATEGORIES.map`

**Step 5: Build to verify**

Run: `npx next build`
Expected: Build succeeds with no errors.

**Step 6: Commit**

```bash
git add src/data/categories.ts src/data/styles.ts src/app/page.tsx src/components/Navbar.tsx
git commit -m "refactor: extract category constants into shared module"
```

---

### Task 2: Create Theme Registry

**Files:**
- Create: `src/data/theme-registry.ts`
- Delete: `src/data/themes.ts`
- Modify: `src/components/ThemeProvider.tsx`

**Step 1: Create `src/data/theme-registry.ts`**

```typescript
/**
 * Single source of truth for all theme metadata.
 * To add a new theme: add one entry here + create its CSS file.
 */
export const THEME_REGISTRY = {
  default: { label: "Default", naturalMode: "dark" as const },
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
  (Object.keys(THEME_REGISTRY) as Theme[]).filter((k) => k !== "default"),
);
```

**Step 2: Rewrite `src/components/ThemeProvider.tsx`**

```typescript
"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import {
  type Theme,
  type Mode,
  DEFAULT_THEME,
  naturalMode,
} from "@/data/theme-registry";

export type { Theme, Mode };

type ThemeCtx = {
  theme: Theme;
  setTheme: (t: Theme) => void;
  mode: Mode;
  setMode: (m: Mode) => void;
  toggleMode: () => void;
};

const ThemeContext = createContext<ThemeCtx>({
  theme: DEFAULT_THEME,
  setTheme: () => {},
  mode: naturalMode[DEFAULT_THEME],
  setMode: () => {},
  toggleMode: () => {},
});

export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(DEFAULT_THEME);
  const [mode, setMode] = useState<Mode>(naturalMode[DEFAULT_THEME]);

  function setTheme(t: Theme) {
    setThemeState(t);
    setMode(naturalMode[t]);
  }

  function toggleMode() {
    setMode((prev) => (prev === "dark" ? "light" : "dark"));
  }

  useEffect(() => {
    if (theme === DEFAULT_THEME) {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", theme);
    }
    document.documentElement.setAttribute("data-mode", mode);
  }, [theme, mode]);

  return (
    <ThemeContext value={{ theme, setTheme, mode, setMode, toggleMode }}>
      {children}
    </ThemeContext>
  );
}
```

**Step 3: Delete `src/data/themes.ts`**

```bash
rm src/data/themes.ts
```

**Step 4: Update imports in consuming components**

In `src/components/Navbar.tsx`, replace:
```typescript
import { useTheme, type Theme } from "./ThemeProvider";
import { themeLabels, themeIds } from "@/data/themes";
```
With:
```typescript
import { useTheme } from "./ThemeProvider";
import { type Theme, themeLabels, themeIds, DEFAULT_THEME } from "@/data/theme-registry";
```

Replace `theme !== "default"` (lines 207, 237) with `theme !== DEFAULT_THEME`.
Replace `setTheme("default")` (line 239) with `setTheme(DEFAULT_THEME)`.
Replace `entry.id as Theme` (line 61) with `entry.id as Theme` (keep for now, fixed in Task 6).

In `src/components/StyleCard.tsx`, replace:
```typescript
import { useTheme, type Theme } from "./ThemeProvider";
import { themeIds } from "@/data/themes";
```
With:
```typescript
import { useTheme } from "./ThemeProvider";
import { type Theme, themeIds } from "@/data/theme-registry";
```

In `src/components/FloatingPromptButton.tsx`, replace:
```typescript
import { useTheme } from "./ThemeProvider";
import { styles } from "@/data/styles";
import { themeLabels } from "@/data/themes";
```
With:
```typescript
import { useTheme } from "./ThemeProvider";
import { styles } from "@/data/styles";
import { themeLabels, DEFAULT_THEME } from "@/data/theme-registry";
```

Replace `theme === "default"` (line 13) with `theme === DEFAULT_THEME`.

**Step 5: Build to verify**

Run: `npx next build`
Expected: Build succeeds with no errors.

**Step 6: Commit**

```bash
git add -A
git commit -m "refactor: create centralized theme registry, delete themes.ts

All theme metadata (types, labels, IDs, natural modes) now derives from
a single THEME_REGISTRY object. Adding a new theme requires one line here."
```

---

### Task 3: Create Shared Icons Module

**Files:**
- Create: `src/components/icons.tsx`
- Modify: `src/components/Navbar.tsx`
- Modify: `src/components/FloatingPromptButton.tsx`

**Step 1: Create `src/components/icons.tsx`**

```typescript
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

export function ChevronIcon({ size = 10, className, ...props }: IconProps) {
  return (
    <svg width={size} height={size * 0.6} viewBox="0 0 10 6" fill="none" className={className} {...props}>
      <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CheckIcon({ size = 14, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" {...props}>
      <path d="M2 7L5.5 10.5L12 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowIcon({ size = 12, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.4" {...props}>
      <path d="M7 17L17 7M17 7H7M17 7V17" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SunIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mode-toggle-icon" {...props}>
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  );
}

export function MoonIcon({ size = 18, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mode-toggle-icon" {...props}>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export function SparkleIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z" />
    </svg>
  );
}
```

**Step 2: Update Navbar.tsx to use icons**

Add import at top:
```typescript
import { ChevronIcon, CheckIcon, ArrowIcon, SunIcon, MoonIcon } from "./icons";
```

In the `Dropdown` component, replace the chevron SVG (lines 78-92) with:
```tsx
<ChevronIcon className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
```

Replace the checkmark SVG (lines 106-114) with:
```tsx
<CheckIcon />
```

Replace the arrow SVG (lines 117-119) with:
```tsx
<ArrowIcon />
```

In `ModeToggle`, replace the sun SVG (lines 140-160) with:
```tsx
<SunIcon />
```

Replace the moon SVG (lines 162-174) with:
```tsx
<MoonIcon />
```

**Step 3: Update FloatingPromptButton.tsx to use SparkleIcon**

Add import:
```typescript
import { SparkleIcon } from "./icons";
```

Replace lines 26-37 (the inline sparkle SVG) with:
```tsx
<SparkleIcon />
```

**Step 4: Build to verify**

Run: `npx next build`
Expected: Build succeeds, no visual changes.

**Step 5: Commit**

```bash
git add src/components/icons.tsx src/components/Navbar.tsx src/components/FloatingPromptButton.tsx
git commit -m "refactor: extract 7 inline SVGs into shared icons module"
```

---

### Task 4: Extract ModeToggle Component

**Files:**
- Create: `src/components/ModeToggle.tsx`
- Modify: `src/components/Navbar.tsx`

**Step 1: Create `src/components/ModeToggle.tsx`**

```typescript
"use client";

import { useTheme } from "./ThemeProvider";
import { SunIcon, MoonIcon } from "./icons";

export default function ModeToggle() {
  const { mode, toggleMode } = useTheme();

  return (
    <button
      onClick={toggleMode}
      className="mode-toggle"
      aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      {mode === "dark" ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
```

**Step 2: Update Navbar.tsx**

Remove the `ModeToggle` function definition (lines 129-178 after icon changes).

Add import at top:
```typescript
import ModeToggle from "./ModeToggle";
```

The `<ModeToggle />` usage in the JSX (line 235) stays unchanged.

Also remove `SunIcon` and `MoonIcon` from Navbar's icons import (they're now only used by ModeToggle.tsx).

**Step 3: Build to verify**

Run: `npx next build`
Expected: Build succeeds.

**Step 4: Commit**

```bash
git add src/components/ModeToggle.tsx src/components/Navbar.tsx
git commit -m "refactor: extract ModeToggle into standalone component"
```

---

### Task 5: Create Shared Utilities

**Files:**
- Create: `src/lib/utils.ts`
- Modify: `src/components/Navbar.tsx`
- Modify: `src/components/StyleCard.tsx`

**Step 1: Create `src/lib/utils.ts`**

```typescript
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
```

**Step 2: Update `src/components/Navbar.tsx`**

Add import:
```typescript
import { cardElementId, isTheme } from "@/lib/utils";
```

Replace line 63:
```typescript
const el = document.getElementById(`card-${entry.id}`);
```
With:
```typescript
const el = document.getElementById(cardElementId(entry.id));
```

Replace line 61:
```typescript
setTheme(entry.id as Theme);
```
With:
```typescript
if (isTheme(entry.id)) setTheme(entry.id);
```

**Step 3: Update `src/components/StyleCard.tsx`**

Add import:
```typescript
import { cardElementId, isTheme } from "@/lib/utils";
```

Replace line 28:
```typescript
id={`card-${style.id}`}
```
With:
```typescript
id={cardElementId(style.id)}
```

Replace line 22:
```typescript
setTheme(style.id as Theme);
```
With:
```typescript
if (isTheme(style.id)) setTheme(style.id);
```

Replace line 33 (the onKeyDown):
```typescript
onKeyDown={canSwitch ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setTheme(style.id as Theme); } } : undefined}
```
With:
```typescript
onKeyDown={canSwitch ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (isTheme(style.id)) setTheme(style.id); } } : undefined}
```

Remove the `type Theme` import from StyleCard since `isTheme` handles it now.

**Step 4: Build to verify**

Run: `npx next build`
Expected: Build succeeds.

**Step 5: Commit**

```bash
git add src/lib/utils.ts src/components/Navbar.tsx src/components/StyleCard.tsx
git commit -m "refactor: add cardElementId and isTheme utilities, remove type casts"
```

---

### Task 6: Split globals.css into Per-Theme Files

This is the largest task. The CSS section boundaries in `globals.css` are:

| Lines | Section | Destination |
|-------|---------|-------------|
| 1-7 | Tailwind + @theme | stays in globals.css |
| 9-66 | Default theme (dark + light + nav) | `_default.css` |
| 67-211 | Dark overrides for light-natural themes | each theme's own file |
| 213-291 | Light overrides for dark-natural themes | each theme's own file |
| 292-897 | Shared base (transitions, nav, cards, modal, footer) | stays in globals.css |
| 898-957 | Glassmorphism | `_glassmorphism.css` |
| 959-1026 | Neumorphism | `_neumorphism.css` |
| 1027-1136 | Neubrutalism | `_neubrutalism.css` |
| 1138-1206 | M3 Expressive | `_m3-expressive.css` |
| 1208-1271 | Liquid Glass | `_liquid-glass.css` |
| 1273-1340 | Fluent 2 | `_fluent-2.css` |
| 1342-1413 | Bento Grid | `_bento-grid.css` |
| 1415-1643 | Accessibility-First | `_accessibility-first.css` |
| 1645-1870 | Headless Components | `_headless-components.css` |
| 1872-2065 | Aurora Gradients | `_aurora-gradients.css` |
| 2067-2134 | Mode toggle + FAB | stays in globals.css |

**Step 1: Create `src/styles/themes/` directory**

```bash
mkdir -p src/styles/themes
```

**Step 2: Extract each theme file**

For each theme, create a file containing:
1. The theme's main CSS block (from the "THEME:" section)
2. The theme's dark-mode override (from lines 67-211 if it's light-natural) OR light-mode override (from lines 213-291 if it's dark-natural)

Create these 11 files under `src/styles/themes/`:

- `_default.css` — lines 9-66 (`:root` vars + `[data-mode="light"]:not([data-theme])` block)
- `_glassmorphism.css` — lines 898-957 + lines 213-242 (light override)
- `_neumorphism.css` — lines 959-1026 + lines 71-95 (dark override)
- `_neubrutalism.css` — lines 1027-1136 + lines 96-131 (dark override)
- `_m3-expressive.css` — lines 1138-1206 + lines 132-161 (dark override)
- `_liquid-glass.css` — lines 1208-1271 + lines 243-291 (light override)
- `_fluent-2.css` — lines 1273-1340 + lines 162-185 (dark override)
- `_bento-grid.css` — lines 1342-1413 + lines 186-211 (dark override)
- `_accessibility-first.css` — lines 1415-1643 (already includes both modes)
- `_headless-components.css` — lines 1645-1870 (already includes both modes)
- `_aurora-gradients.css` — lines 1872-2065 (already includes both modes)

**Step 3: Create barrel file `src/styles/themes/index.css`**

```css
@import "./_default.css";
@import "./_glassmorphism.css";
@import "./_neumorphism.css";
@import "./_neubrutalism.css";
@import "./_m3-expressive.css";
@import "./_liquid-glass.css";
@import "./_fluent-2.css";
@import "./_bento-grid.css";
@import "./_accessibility-first.css";
@import "./_headless-components.css";
@import "./_aurora-gradients.css";
```

**Step 4: Update `src/app/globals.css`**

The file should now contain only:
1. Tailwind import + @theme (lines 1-7)
2. Theme barrel import: `@import "../styles/themes/index.css";`
3. Shared base styles (lines 292-897): transitions, focus, nav, page structure, cards, modal, footer
4. Mode toggle + FAB styles (lines 2067-2134)

This should be approximately 600 lines.

**Step 5: Build to verify**

Run: `npx next build`
Expected: Build succeeds. Zero visual changes — CSS is identical, just reorganized.

**Step 6: Commit**

```bash
git add src/styles/ src/app/globals.css
git commit -m "refactor: split globals.css into per-theme CSS files

Each theme now lives in its own file under src/styles/themes/.
globals.css retains shared base styles (~600 lines).
Adding a new theme: create one CSS file + add one @import line."
```

---

### Task 7: Final Verification and Cleanup

**Step 1: Full build**

Run: `npx next build`
Expected: Clean build, no warnings or errors.

**Step 2: Verify file counts**

```bash
find src -type f | wc -l
```

Expected: ~17 files (up from 12, but themes.ts deleted, so net +4 new modules + 12 CSS theme files).

**Step 3: Verify no stale imports**

```bash
grep -r "from.*@/data/themes" src/
```

Expected: No results (all imports now use `@/data/theme-registry`).

```bash
grep -r "from.*themes.ts" src/
```

Expected: No results.

**Step 4: Verify no remaining `as Theme` casts**

```bash
grep -r "as Theme" src/
```

Expected: No results.

**Step 5: Commit any final cleanup**

```bash
git add -A
git commit -m "chore: final cleanup after modularity refactor"
```
