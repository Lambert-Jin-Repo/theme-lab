"use client";

import { useState } from "react";
import Image from "next/image";
import type { DesignStyle } from "@/data/styles";
import PromptModal from "./PromptModal";

type StyleCardProps = {
  style: DesignStyle;
};

export default function StyleCard({ style }: StyleCardProps) {
  const [showPrompt, setShowPrompt] = useState(false);

  return (
    <>
      <div className="group rounded-xl border border-gray-200 bg-gray-50 shadow-sm overflow-hidden transition-all duration-200 hover:shadow-lg hover:scale-[1.02] dark:bg-gray-800 dark:border-gray-700">
        {/* Image section — 4:3 aspect ratio */}
        <div className="relative aspect-[4/3]">
          <Image
            src={style.image}
            alt={style.name}
            fill
            className="object-cover"
            unoptimized
          />
        </div>

        {/* Text section */}
        <div className="p-4">
          <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">{style.name}</h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{style.tagline}</p>

          <div className="mt-3 flex items-center gap-3">
            <button
              onClick={() => setShowPrompt(true)}
              className="rounded-lg bg-gray-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-gray-700 transition-colors cursor-pointer dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-300"
            >
              Show Prompt
            </button>

            <a
              href={style.referenceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-400 hover:text-gray-600 transition-colors dark:text-gray-500 dark:hover:text-gray-300"
            >
              Reference &rarr;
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
