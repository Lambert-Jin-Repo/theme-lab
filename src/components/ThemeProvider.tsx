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
