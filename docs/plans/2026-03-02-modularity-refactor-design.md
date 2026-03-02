# Modularity Refactor Design

**Date:** 2026-03-02
**Branch:** feature/modularity-refactor
**Scope:** Full refactor — theme registry, CSS split, shared icons, category constants, type fixes

## Problem

Theme metadata is fragmented across 5 files with no single registration point. Adding a new theme requires synchronized manual edits across ThemeProvider.tsx, themes.ts, styles.ts, globals.css, and public/images/. Only 1 of 4 possible omissions produces a compile-time error. globals.css is 2,134 lines. Category strings are duplicated 3x. Inline SVGs are duplicated 7x across components.

## Solution

### 1. Theme Registry (src/data/theme-registry.ts)

Single source of truth replacing the Theme union in ThemeProvider, naturalMode map in ThemeProvider, themeLabels and themeIds in themes.ts.

```typescript
export const THEME_REGISTRY = {
  default: { label: "Default", naturalMode: "dark" as const },
  glassmorphism: { label: "Glassmorphism", naturalMode: "dark" as const },
  // ... all 11 themes
} as const satisfies Record<string, { label: string; naturalMode: "dark" | "light" }>;

export type Theme = keyof typeof THEME_REGISTRY;
export type Mode = "dark" | "light";
export const DEFAULT_THEME: Theme = "default";
export const themeLabels: Record<Theme, string> = /* derived */;
export const themeIds: Set<string> = /* derived, excludes "default" */;
export const naturalMode: Record<Theme, Mode> = /* derived */;
```

**Files deleted:** src/data/themes.ts (absorbed into registry).

**Files modified:** ThemeProvider.tsx (imports from registry, becomes thin wrapper), Navbar.tsx, StyleCard.tsx, FloatingPromptButton.tsx (update imports).

### 2. Category Constants (src/data/categories.ts)

```typescript
export const CATEGORIES = ["Design Systems", "Visual Paradigms", "Modern CSS"] as const;
export type Category = (typeof CATEGORIES)[number];
```

**Files modified:** styles.ts (import Category type), page.tsx (import CATEGORIES), Navbar.tsx (import CATEGORIES).

### 3. CSS Split (src/styles/themes/)

Split globals.css into per-theme files. Each file co-locates both dark and light mode CSS.

```
src/styles/themes/
  _default.css
  _glassmorphism.css
  _neumorphism.css
  _neubrutalism.css
  _m3-expressive.css
  _liquid-glass.css
  _fluent-2.css
  _bento-grid.css
  _accessibility-first.css
  _headless-components.css
  _aurora-gradients.css
  index.css  (barrel with @imports)
```

globals.css shrinks from 2,134 to ~600 lines (base + shared component styles). Imports the themes barrel.

### 4. Shared Icons (src/components/icons.tsx)

Export: ChevronIcon, CheckIcon, ArrowIcon, SunIcon, MoonIcon, SparkleIcon.

Replace 7 inline SVGs across Navbar.tsx (~50 lines) and FloatingPromptButton.tsx (~12 lines).

### 5. Extract ModeToggle (src/components/ModeToggle.tsx)

Pull ModeToggle out of Navbar.tsx into its own file. Navbar.tsx drops from 249 to ~170 lines.

### 6. Shared Utilities (src/lib/utils.ts)

- `cardElementId(id: string): string` — used by Navbar and StyleCard
- `isTheme(id: string): id is Theme` — type guard replacing `as Theme` casts

## New-Theme Checklist (After)

1. Add 1 line to THEME_REGISTRY in theme-registry.ts
2. Create src/styles/themes/_new-theme.css, add @import to index.css
3. Add data entry to styles.ts

3 files, 2 compile-time enforced (down from 5 files, 1 enforced).

## Files Changed Summary

| Action | File |
|--------|------|
| New | src/data/theme-registry.ts |
| New | src/data/categories.ts |
| New | src/styles/themes/ (11 theme files + index.css) |
| New | src/components/icons.tsx |
| New | src/components/ModeToggle.tsx |
| New | src/lib/utils.ts |
| Delete | src/data/themes.ts |
| Modify | src/components/ThemeProvider.tsx |
| Modify | src/components/Navbar.tsx |
| Modify | src/components/StyleCard.tsx |
| Modify | src/components/FloatingPromptButton.tsx |
| Modify | src/data/styles.ts |
| Modify | src/app/page.tsx |
| Modify | src/app/globals.css |

## Constraints

- Zero visual changes — refactor only
- Build must pass after each commit
- No new dependencies
