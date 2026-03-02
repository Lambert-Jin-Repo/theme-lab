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

export const styles: DesignStyle[] = [
  // ── Design Systems ────────────────────────────────────────────────────

  {
    id: "m3-expressive",
    name: "Material 3 Expressive (M3E)",
    category: "Design Systems",
    tagline:
      "Google's emotion-driven design system — users spot key elements 4× faster",
    image: "/images/m3-expressive.png",
    prompt:
      "Generate a Material 3 Expressive landing page. Use Google's M3E design tokens: dynamic color with primary/secondary/tertiary roles, expressive shapes (squircle FABs, softer secondary buttons), size-based hierarchy with large/medium/small component variants, spring-physics motion (300ms standard, 500ms emphasized). Include: top app bar with M3 typography, hero with expressive color scheme, feature cards with elevated surface tones, rounded FAB, M3 text fields with supporting text. Use Roboto font, 16px base, Material color system with tonal surfaces.",
    referenceUrl: "https://m3.material.io",
  },
  {
    id: "liquid-glass",
    name: "Liquid Glass",
    category: "Design Systems",
    tagline:
      "Apple's depth-based translucent design language for iOS/macOS",
    image: "/images/liquid-glass.png",
    prompt:
      "Generate an Apple Liquid Glass interface. Use translucent glass panels with real-time backdrop blur (20px+), concentric design where elements nest inside rounded containers, functional layering (background/content/foreground), and lensing effects where glass distorts content beneath it. Colors should adapt to background. Include: glass navigation bar, glass cards with translucent fills, glass tab bar, glass buttons with specular highlights, glass input fields. Use SF Pro/Inter font, neutral palette with vibrancy, 16px rounded corners, subtle shadows.",
    referenceUrl: "https://developer.apple.com/design/",
  },
  {
    id: "fluent-2",
    name: "Fluent 2 Design System",
    category: "Design Systems",
    tagline:
      "Microsoft's cross-platform design system with Acrylic and Mica materials",
    image: "/images/fluent-2.png",
    prompt:
      "Generate a Microsoft Fluent 2 interface. Use Acrylic material (translucent layers with noise texture and blur) for surfaces, Mica material (subtle desktop wallpaper tint) for base layers. Include: Fluent navigation bar with subtle reveal highlight on hover, content cards with Acrylic backgrounds, Fluent button variants (primary/secondary/subtle/transparent), Fluent text inputs with bottom-border focus indicator, dialog with Mica backdrop. Use Segoe UI/Inter font, 4px base radius, 2px borders, focus indicators on all interactive elements.",
    referenceUrl: "https://fluent2.microsoft.design",
  },

  // ── Visual Paradigms ──────────────────────────────────────────────────

  {
    id: "glassmorphism",
    name: "Glassmorphism",
    category: "Visual Paradigms",
    tagline:
      "Frosted-glass interfaces that reveal layered depth through blur and translucency",
    image: "/images/glassmorphism.png",
    prompt:
      "Generate a glassmorphism landing page with a vibrant linear-gradient(135deg, #667eea, #764ba2) background. All panels use: background rgba(255,255,255,0.25), backdrop-filter blur(16px), border 1px solid rgba(255,255,255,0.35), border-radius 16px, box-shadow 0 8px 32px rgba(31,38,135,0.37). Include: a fixed glass nav bar, hero glass card, feature cards grid, glass input form, and a glass modal dialog. White text, Inter font.",
    referenceUrl: "https://glassmorphism.com",
  },
  {
    id: "neumorphism",
    name: "Neumorphism",
    category: "Visual Paradigms",
    tagline:
      "Soft, extruded UI using dual shadows on monochromatic surfaces",
    image: "/images/neumorphism.png",
    prompt:
      "Generate a neumorphism interface on #e0e0e0 background. All elements use dual box-shadows: light shadow (-5px -5px 10px rgba(255,255,255,0.8)) and dark shadow (5px 5px 10px rgba(0,0,0,0.15)). Pressed/active states use inset shadows. Include: neumorphic nav bar, hero card with soft extrusion, feature cards, toggle switches with inset active states, circular icon buttons, neumorphic input fields with inset styling. Monochromatic palette, Inter font, 16px border-radius, no hard borders.",
    referenceUrl: "https://neumorphism.io",
  },
  {
    id: "neubrutalism",
    name: "Neubrutalism",
    category: "Visual Paradigms",
    tagline: "Bold borders, hard offset shadows, saturated color blocks",
    image: "/images/neubrutalism.png",
    prompt:
      "Generate a neubrutalist landing page. All elements use: 3px solid black borders, hard offset box-shadow (4px 4px 0 #000), no border-radius or max 4px. Use saturated background colors: hot pink (#FF6B9D), electric yellow (#FFE66D), bright cyan (#4ECDC4), coral (#FF6B6B). Include: bold nav bar with black border bottom, hero with large monospace headline, feature cards with different colored backgrounds, chunky buttons with hover that shifts shadow, input fields with thick borders. Use Space Mono or monospace font, 900 weight headings.",
    referenceUrl: "https://www.gumroad.com",
  },
  {
    id: "bento-grid",
    name: "Bento Grid",
    category: "Visual Paradigms",
    tagline:
      "Asymmetric grid layouts inspired by Japanese bento boxes",
    image: "/images/bento-grid.png",
    prompt:
      "Generate a bento grid layout dashboard. Use CSS Grid with asymmetric cells: some cards span 2 columns, some span 2 rows, creating visual rhythm. Each cell is a self-contained content block with generous padding (24px+), rounded corners (16px), and subtle borders. Include: large hero card (2x2), stat cards (1x1), feature card (2x1), image card (1x2), CTA card. Use soft neutral backgrounds (#f5f5f5 cards on #fafafa base), Inter font, 12px-16px gaps, subtle shadows. Mobile: stack to single column.",
    referenceUrl: "https://bentogrids.com",
  },

  // ── Modern CSS ────────────────────────────────────────────────────────

  {
    id: "container-queries",
    name: "Container Queries",
    category: "Modern CSS",
    tagline:
      "Component-level responsive design without media queries",
    image: "/images/container-queries.png",
    prompt:
      "Generate a layout demonstrating CSS Container Queries. Use @container rules so components adapt based on their container width, not viewport. Show a card component that switches from vertical (narrow) to horizontal (wide) layout using @container (min-width: 400px). Include container-type: inline-size on parent wrappers, and demonstrate container query units (cqi, cqw). Show the same card in different sized containers to illustrate the responsive behavior.",
    referenceUrl:
      "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries",
  },
  {
    id: "scroll-driven-animations",
    name: "Scroll-Driven Animations",
    category: "Modern CSS",
    tagline:
      "CSS animations tied to scroll position without JavaScript",
    image: "/images/scroll-driven-animations.png",
    prompt:
      "Generate a page demonstrating CSS Scroll-Driven Animations. Use animation-timeline: scroll() for scroll-linked progress bar at top. Use animation-timeline: view() for elements that fade/slide in as they enter the viewport. Include: a scroll progress indicator, cards that animate on scroll entry using ViewTimeline, parallax-style background movement, and a reveal animation triggered by scroll position. Pure CSS, no JavaScript.",
    referenceUrl:
      "https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline",
  },
  {
    id: "view-transitions",
    name: "View Transitions API",
    category: "Modern CSS",
    tagline: "Smooth animated transitions between page states",
    image: "/images/view-transitions.png",
    prompt:
      "Generate a page demonstrating the View Transitions API. Use document.startViewTransition() for smooth state changes. Include: a list-to-detail transition where clicking a card expands it with cross-fade, a theme toggle with morph transition, and navigation between views with slide animation. Use view-transition-name on elements that should animate between states. Show ::view-transition-old and ::view-transition-new pseudo-element styling.",
    referenceUrl:
      "https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API",
  },
  {
    id: "css-nesting",
    name: "CSS Nesting",
    category: "Modern CSS",
    tagline: "Native nested selectors without preprocessors",
    image: "/images/css-nesting.png",
    prompt:
      "Generate a styled component page demonstrating native CSS Nesting. Show nested selectors using & syntax: .card { & .title { }, &:hover { }, &.active { }, @media (width > 768px) { & { } } }. Include examples of: basic nesting, pseudo-class nesting, media query nesting, and complex selector nesting. Compare with flat CSS equivalent to show the readability improvement.",
    referenceUrl:
      "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_nesting",
  },
  {
    id: "has-selector",
    name: ":has() Selector",
    category: "Modern CSS",
    tagline: "Parent selection based on child element state",
    image: "/images/has-selector.png",
    prompt:
      "Generate a page demonstrating the CSS :has() selector. Show parent elements that style themselves based on their children's state. Include: a form where label styles change when input is :focus-within using :has(), a card that changes layout when it :has(img), a nav that highlights when it :has(.active), and a container that adapts grid when it :has(> :nth-child(4)). Pure CSS, showing the 'parent selector' capability.",
    referenceUrl:
      "https://developer.mozilla.org/en-US/docs/Web/CSS/:has",
  },
  {
    id: "aurora-gradients",
    name: "Aurora Gradients / Mesh Gradients",
    category: "Visual Paradigms",
    tagline:
      "Soft, ethereal, multi-color gradients that evoke natural phenomena like the aurora borealis",
    image: "/images/aurora-gradients-mesh-gradients.png",
    prompt:
      "Design a hero section for a creative agency website featuring a dynamic, multi-point mesh gradient background. The gradient should use soft, harmonious, and slightly desaturated colors (e.g., muted purples, teals, and soft oranges) that blend seamlessly, creating a gentle, luminous, and organic 'aurora' effect, avoiding sharp color stops.",
    referenceUrl: "https://www.framer.com/blog/posts/mesh-gradients/",
  },
  {
    id: "accessibility-first",
    name: "Accessibility-First Design",
    category: "Design Systems",
    tagline:
      "Design systems built with inclusive principles, ensuring all components meet high accessibility standards",
    image: "/images/accessibility-first-design-systems.png",
    prompt:
      "Develop a UI kit for a robust e-commerce platform, adhering strictly to an accessibility-first design system. Each component (buttons, forms, navigation, modals) must include clear focus states, high contrast ratios, semantic HTML, ARIA attributes where necessary, and keyboard navigability. Ensure all text inputs have visible labels and error messages are clearly associated. The overall aesthetic should be clean and functional, prioritizing usability for diverse user needs.",
    referenceUrl: "https://www.uxpin.com/studio/blog/design-system-accessibility/",
  },
  {
    id: "headless-components",
    name: "Headless Component Systems",
    category: "Design Systems",
    tagline:
      "Unstyled, accessible UI components that provide logic and behavior while leaving styling to the developer",
    image: "/images/headless-component-systems.png",
    prompt:
      "A minimalist, highly accessible settings modal UI utilizing a headless component structure, styled with a clean monochrome aesthetic, precise typography, and high-contrast focus rings.",
    referenceUrl: "https://ui.shadcn.com/",
  },
];
