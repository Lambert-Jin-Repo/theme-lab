"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useTheme } from "./ThemeProvider";
import { styles } from "@/data/styles";
import { type Theme, themeLabels, themeIds, DEFAULT_THEME } from "@/data/theme-registry";
import { CATEGORIES } from "@/data/categories";
import { ChevronIcon, CheckIcon, ArrowIcon, SunIcon, MoonIcon } from "./icons";

type NavEntry = { id: string; name: string; isTheme: boolean };
type NavGroup = { label: string; items: NavEntry[] };

/** Derive nav groups from styles data so they stay in sync automatically. */
const nav: NavGroup[] = CATEGORIES.map((cat) => ({
  label: cat,
  items: styles
    .filter((s) => s.category === cat)
    .map((s) => ({
      id: s.id,
      name: s.name,
      isTheme: themeIds.has(s.id as Theme),
    })),
}));

function Dropdown({
  item,
  isOpen,
  onToggle,
}: {
  item: NavGroup;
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

  useEffect(() => {
    if (!isOpen) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onToggle();
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, onToggle]);

  const hasActiveTheme = item.items.some(
    (i) => i.isTheme && i.id === theme,
  );

  function handleSelect(entry: NavEntry) {
    if (entry.isTheme) {
      setTheme(entry.id as Theme);
    } else {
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
        aria-expanded={isOpen}
        aria-haspopup="menu"
      >
        <span>{item.label}</span>
        <ChevronIcon className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {isOpen && (
        <div className="nav-dropdown" role="menu">
          {item.items.map((entry) => (
            <button
              key={entry.id}
              onClick={() => handleSelect(entry)}
              role="menuitem"
              className={`nav-dropdown-item ${entry.isTheme && entry.id === theme ? "active" : ""} ${!entry.isTheme ? "scroll-item" : ""}`}
            >
              <span>{entry.name}</span>
              {entry.isTheme && entry.id === theme && (
                <CheckIcon />
              )}
              {!entry.isTheme && (
                <ArrowIcon />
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
        <SunIcon />
      ) : (
        <MoonIcon />
      )}
    </button>
  );
}

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggle = useCallback(
    (i: number) => setOpenIndex((prev) => (prev === i ? null : i)),
    [],
  );

  // Close mobile menu on theme change
  const prevTheme = useRef(theme);
  useEffect(() => {
    if (prevTheme.current !== theme) {
      setMobileOpen(false);
      setOpenIndex(null);
      prevTheme.current = theme;
    }
  }, [theme]);

  return (
    <nav className="site-nav">
      <div className="nav-inner">
        {/* Logo */}
        <div className="nav-logo">
          <span className="nav-logo-mark">&#9670;</span>
          <span className="nav-logo-text">Design Gallery</span>
          {theme !== DEFAULT_THEME && (
            <span className="nav-theme-badge">{themeLabels[theme]}</span>
          )}
        </div>

        {/* Hamburger toggle (mobile) */}
        <button
          className="nav-hamburger"
          onClick={() => setMobileOpen((p) => !p)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          <span className={`hamburger-line ${mobileOpen ? "open" : ""}`} />
          <span className={`hamburger-line ${mobileOpen ? "open" : ""}`} />
          <span className={`hamburger-line ${mobileOpen ? "open" : ""}`} />
        </button>

        {/* Dropdowns */}
        <div className={`nav-links ${mobileOpen ? "mobile-open" : ""}`}>
          {nav.map((item, i) => (
            <Dropdown
              key={item.label}
              item={item}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
            />
          ))}

          <ModeToggle />

          {theme !== DEFAULT_THEME && (
            <button
              onClick={() => setTheme(DEFAULT_THEME)}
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
