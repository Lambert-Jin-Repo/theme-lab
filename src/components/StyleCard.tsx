"use client";

import { useState } from "react";
import Image from "next/image";
import type { DesignStyle } from "@/data/styles";
import { useTheme } from "./ThemeProvider";
import PromptModal from "./PromptModal";

export default function StyleCard({ style }: { style: DesignStyle }) {
  const [showPrompt, setShowPrompt] = useState(false);
  const { theme } = useTheme();

  const isActive = theme === style.id;

  return (
    <>
      <div
        id={`card-${style.id}`}
        className={`style-card ${isActive ? "is-active-theme" : ""}`}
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
