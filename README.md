# Theme Lab

**An interactive gallery of modern frontend design styles with live theme switching.**

Theme Lab is a curated collection of 15 design styles spanning design systems, visual paradigms, and modern CSS features. Click any style card to instantly transform the entire interface, complete with dark and light mode variants for each theme.

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)

---

## Features

- **10 live themes** -- click a card and the entire UI transforms to that design style
- **Dark and light modes** for every theme, with intelligent defaults per style
- **15 design styles** organized across three categories
- **AI prompts** for each style -- copy a detailed prompt to recreate the look in any AI tool
- **Floating prompt button** for quick access to the active theme's prompt
- **Responsive design** that works across desktop, tablet, and mobile
- **Auto-discovery** of new design styles via Google Gemini AI
- **CSS-driven theming** using custom properties and `data-theme` / `data-mode` attributes

## Design Styles

### Design Systems

| Style | Description |
|-------|-------------|
| Material 3 Expressive | Google's emotion-driven design system with dynamic color and expressive shapes |
| Liquid Glass | Apple's depth-based translucent design language for iOS and macOS |
| Fluent 2 | Microsoft's cross-platform system with Acrylic and Mica materials |
| Accessibility-First | Inclusive design systems ensuring all components meet high accessibility standards |
| Headless Components | Unstyled, accessible UI primitives that separate logic from styling |

### Visual Paradigms

| Style | Description |
|-------|-------------|
| Glassmorphism | Frosted-glass interfaces with blur and translucency |
| Neumorphism | Soft, extruded UI using dual shadows on monochromatic surfaces |
| Neubrutalism | Bold borders, hard offset shadows, and saturated color blocks |
| Bento Grid | Asymmetric grid layouts inspired by Japanese bento boxes |
| Aurora Gradients | Soft, ethereal multi-color mesh gradients evoking natural phenomena |

### Modern CSS

| Style | Description |
|-------|-------------|
| Container Queries | Component-level responsive design without media queries |
| Scroll-Driven Animations | CSS animations tied to scroll position without JavaScript |
| View Transitions API | Smooth animated transitions between page states |
| CSS Nesting | Native nested selectors without preprocessors |
| :has() Selector | Parent selection based on child element state |

## Tech Stack

- **Framework:** Next.js 16, React 19
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4, CSS custom properties
- **Fonts:** Syne (display), Plus Jakarta Sans (body), JetBrains Mono (mono) via `next/font`
- **AI Integration:** Google Gemini API (style auto-discovery)
- **Screenshots:** Puppeteer (dev dependency for discovery workflow)

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

```bash
git clone https://github.com/Lambert-Jin-Repo/theme-lab.git
cd theme-lab
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the gallery.

### Build

```bash
npm run build
npm start
```

## Auto-Discovery

Theme Lab includes an AI-powered discovery system that finds trending design styles using Google Gemini. The CLI tool queries Gemini for emerging styles, lets you review and confirm each suggestion, captures reference screenshots with Puppeteer, and automatically adds approved styles to the data file.

### Setup

Create a `.env.local` file with your API key:

```
GEMINI_API_KEY=your_gemini_api_key
```

### Run Discovery

```bash
npx tsx scripts/discover-styles.ts
```

The script will:

1. Query Gemini for 5 trending design styles
2. Filter out styles that already exist in the gallery
3. Present each suggestion for your confirmation
4. Capture a screenshot of the reference URL
5. Append confirmed styles to `src/data/styles.ts`

## Project Structure

```
src/
  app/
    page.tsx              # Main gallery page (server component)
    globals.css           # Theme variants and base styles
  components/
    ThemeProvider.tsx      # Theme and mode context
    Navbar.tsx            # Navigation with theme switcher
    StyleCard.tsx         # Interactive style cards
    PromptModal.tsx       # AI prompt display modal
    FloatingPromptButton.tsx  # Quick-access prompt FAB
  data/
    styles.ts             # All 15 design style entries
    themes.ts             # Theme IDs and labels
  lib/
    discover.ts           # Gemini API integration
scripts/
  discover-styles.ts      # CLI discovery tool
```

## License

MIT

---

Built by Jin.
