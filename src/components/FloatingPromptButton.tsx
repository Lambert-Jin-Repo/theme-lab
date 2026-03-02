"use client";

import { useState } from "react";
import { useTheme } from "./ThemeProvider";
import { styles } from "@/data/styles";
import { themeLabels, DEFAULT_THEME } from "@/data/theme-registry";
import PromptModal from "./PromptModal";
import { SparkleIcon } from "./icons";

export default function FloatingPromptButton() {
  const { theme } = useTheme();
  const [showPrompt, setShowPrompt] = useState(false);

  if (theme === DEFAULT_THEME) return null;

  const activeStyle = styles.find((s) => s.id === theme);
  if (!activeStyle) return null;

  return (
    <>
      <button
        className="fab-prompt"
        onClick={() => setShowPrompt(true)}
        aria-label={`Get prompt for ${themeLabels[theme] ?? theme}`}
      >
        <SparkleIcon />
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
