"use client";

import { useState, useRef, useEffect } from "react";
import { useTheme, type Theme } from "./ThemeProvider";

type NavItem = {
  label: string;
  items: { id: Theme | string; name: string; isTheme: boolean }[];
};

const nav: NavItem[] = [
  {
    label: "Design Systems",
    items: [
      { id: "m3-expressive", name: "Material 3 Expressive", isTheme: true },
      { id: "liquid-glass", name: "Liquid Glass", isTheme: true },
      { id: "fluent-2", name: "Fluent 2", isTheme: true },
    ],
  },
  {
    label: "Visual Paradigms",
    items: [
      { id: "glassmorphism", name: "Glassmorphism", isTheme: true },
      { id: "neumorphism", name: "Neumorphism", isTheme: true },
      { id: "neubrutalism", name: "Neubrutalism", isTheme: true },
      { id: "bento-grid", name: "Bento Grid", isTheme: true },
    ],
  },
  {
    label: "Modern CSS",
    items: [
      { id: "container-queries", name: "Container Queries", isTheme: false },
      { id: "scroll-driven-animations", name: "Scroll-Driven Animations", isTheme: false },
      { id: "view-transitions", name: "View Transitions", isTheme: false },
      { id: "css-nesting", name: "CSS Nesting", isTheme: false },
      { id: "has-selector", name: ":has() Selector", isTheme: false },
    ],
  },
];

const themeLabels: Record<string, string> = {
  "m3-expressive": "Material 3",
  "liquid-glass": "Liquid Glass",
  "fluent-2": "Fluent 2",
  glassmorphism: "Glassmorphism",
  neumorphism: "Neumorphism",
  neubrutalism: "Neubrutalism",
  "bento-grid": "Bento Grid",
};

function Dropdown({
  item,
  isOpen,
  onToggle,
}: {
  item: NavItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const { theme, setTheme } = useTheme();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        if (isOpen) onToggle();
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isOpen, onToggle]);

  const hasActiveTheme = item.items.some(
    (i) => i.isTheme && i.id === theme,
  );

  function handleSelect(entry: (typeof item.items)[0]) {
    if (entry.isTheme) {
      setTheme(entry.id as Theme);
    } else {
      // Scroll to the card
      const el = document.getElementById(`card-${entry.id}`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    onToggle();
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={onToggle}
        className={`nav-dropdown-trigger ${hasActiveTheme ? "active" : ""}`}
      >
        <span>{item.label}</span>
        <svg
          width="10"
          height="6"
          viewBox="0 0 10 6"
          fill="none"
          className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        >
          <path
            d="M1 1L5 5L9 1"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="nav-dropdown">
          {item.items.map((entry) => (
            <button
              key={entry.id}
              onClick={() => handleSelect(entry)}
              className={`nav-dropdown-item ${entry.isTheme && entry.id === theme ? "active" : ""}`}
            >
              <span>{entry.name}</span>
              {entry.isTheme && entry.id === theme && (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M2 7L5.5 10.5L12 3.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ModeToggle() {
  const { mode, toggleMode } = useTheme();

  return (
    <button
      onClick={toggleMode}
      className="mode-toggle"
      aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      {mode === "dark" ? (
        /* Sun icon */
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="mode-toggle-icon"
        >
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
      ) : (
        /* Moon icon */
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="mode-toggle-icon"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  );
}

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggle(i: number) {
    setOpenIndex(openIndex === i ? null : i);
  }

  return (
    <nav className="site-nav">
      <div className="nav-inner">
        {/* Logo */}
        <div className="nav-logo">
          <span className="nav-logo-mark">&#9670;</span>
          <span className="nav-logo-text">Design Gallery</span>
          {theme !== "default" && (
            <span className="nav-theme-badge">{themeLabels[theme]}</span>
          )}
        </div>

        {/* Dropdowns */}
        <div className="nav-links">
          {nav.map((item, i) => (
            <Dropdown
              key={item.label}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
            />
          ))}

          <ModeToggle />

          {theme !== "default" && (
            <button
              onClick={() => setTheme("default")}
              className="nav-reset"
            >
              Reset
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
