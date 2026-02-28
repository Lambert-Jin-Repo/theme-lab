"use client";

import { useState } from "react";
import { useTheme } from "./ThemeProvider";
import { styles } from "@/data/styles";
import PromptModal from "./PromptModal";

const themeLabels: Record<string, string> = {
  glassmorphism: "Glassmorphism",
  neumorphism: "Neumorphism",
  neubrutalism: "Neubrutalism",
  "m3-expressive": "Material 3",
  "liquid-glass": "Liquid Glass",
  "fluent-2": "Fluent 2",
  "bento-grid": "Bento Grid",
};

export default function FloatingPromptButton() {
  const { theme } = useTheme();
  const [showPrompt, setShowPrompt] = useState(false);

  if (theme === "default") return null;

  const activeStyle = styles.find((s) => s.id === theme);
  if (!activeStyle) return null;

  return (
    <>
      <button
        className="fab-prompt"
        onClick={() => setShowPrompt(true)}
        aria-label={`Get prompt for ${themeLabels[theme] ?? theme}`}
      >
        {/* Sparkle icon */}
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z" />
        </svg>
        <span>Get {themeLabels[theme] ?? theme} Prompt</span>
      </button>

      {showPrompt && (
        <PromptModal
          styleName={activeStyle.name}
          prompt={activeStyle.prompt}
          onClose={() => setShowPrompt(false)}
        />
      )}
    </>
  );
}
