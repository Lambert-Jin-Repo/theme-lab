"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export type Theme =
  | "default"
  | "glassmorphism"
  | "neumorphism"
  | "neubrutalism"
  | "m3-expressive"
  | "liquid-glass"
  | "fluent-2"
  | "bento-grid"
  | "accessibility-first"
  | "headless-components"
  | "aurora-gradients";

export type Mode = "dark" | "light";

const naturalMode: Record<Theme, Mode> = {
  default: "light",
  glassmorphism: "dark",
  "liquid-glass": "dark",
  neumorphism: "light",
  neubrutalism: "light",
  "m3-expressive": "light",
  "fluent-2": "light",
  "bento-grid": "light",
  "accessibility-first": "light",
  "headless-components": "light",
  "aurora-gradients": "dark",
};

type ThemeCtx = {
  theme: Theme;
  setTheme: (t: Theme) => void;
  mode: Mode;
  setMode: (m: Mode) => void;
  toggleMode: () => void;
};

const ThemeContext = createContext<ThemeCtx>({
  theme: "default",
  setTheme: () => {},
  mode: "light",
  setMode: () => {},
  toggleMode: () => {},
});

export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("default");
  const [mode, setMode] = useState<Mode>("light");

  function setTheme(t: Theme) {
    setThemeState(t);
    setMode(naturalMode[t]);
  }

  function toggleMode() {
    setMode((prev) => (prev === "dark" ? "light" : "dark"));
  }

  useEffect(() => {
    if (theme === "default") {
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
