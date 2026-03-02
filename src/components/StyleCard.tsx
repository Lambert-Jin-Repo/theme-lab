"use client";

import { useState } from "react";
import Image from "next/image";
import type { DesignStyle } from "@/data/styles";
import { useTheme } from "./ThemeProvider";
import { type Theme, themeIds } from "@/data/theme-registry";
import PromptModal from "./PromptModal";

export default function StyleCard({ style }: { style: DesignStyle }) {
  const [showPrompt, setShowPrompt] = useState(false);
  const { theme, setTheme } = useTheme();

  const isActive = theme === style.id;
  const canSwitch = themeIds.has(style.id as Theme);

  function handleCardClick(e: React.MouseEvent) {
    if (!canSwitch) return;
    // Don't switch if clicking a button or link
    const target = e.target as HTMLElement;
    if (target.closest("button") || target.closest("a")) return;
    setTheme(style.id as Theme);
  }

  return (
    <>
      <div
        id={`card-${style.id}`}
        className={`style-card ${isActive ? "is-active-theme" : ""} ${canSwitch ? "style-card-clickable" : ""}`}
        onClick={handleCardClick}
        role={canSwitch ? "button" : undefined}
        tabIndex={canSwitch ? 0 : undefined}
        onKeyDown={canSwitch ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setTheme(style.id as Theme); } } : undefined}
      >
        <div className="card-image">
          <Image
            src={style.image}
            alt={style.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>

        <div className="card-body">
          <h3 className="card-name">{style.name}</h3>
          <p className="card-tagline">{style.tagline}</p>

          <div className="card-actions">
            <button
              onClick={() => setShowPrompt(true)}
              className="btn-prompt"
            >
              Show Prompt
            </button>

            <a
              href={style.referenceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card-ref-link"
            >
              Reference →
            </a>
          </div>
        </div>
      </div>

      {showPrompt && (
        <PromptModal
          styleName={style.name}
          prompt={style.prompt}
          onClose={() => setShowPrompt(false)}
        />
      )}
    </>
  );
}
