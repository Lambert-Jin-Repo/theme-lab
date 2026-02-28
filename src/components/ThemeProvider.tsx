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
  | "bento-grid";

type ThemeCtx = {
  theme: Theme;
  setTheme: (t: Theme) => void;
};

const ThemeContext = createContext<ThemeCtx>({
  theme: "default",
  setTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("default");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <ThemeContext value={{ theme, setTheme }}>
      {children}
    </ThemeContext>
  );
}
