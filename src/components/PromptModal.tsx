"use client";

import { useEffect, useState } from "react";

type PromptModalProps = {
  styleName: string;
  prompt: string;
  onClose: () => void;
};

export default function PromptModal({
  styleName,
  prompt,
  onClose,
}: PromptModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  async function handleCopy() {
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-xl bg-white p-6 shadow-2xl dark:bg-gray-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition-colors text-xl leading-none cursor-pointer dark:text-gray-500 dark:hover:text-gray-300"
          aria-label="Close"
        >
          &times;
        </button>

        {/* Heading */}
        <h2 className="text-xl font-bold text-gray-900 mb-4 pr-8 dark:text-gray-100">
          {styleName}
        </h2>

        {/* Prompt text */}
        <pre className="max-h-80 overflow-y-auto whitespace-pre-wrap break-words rounded-lg bg-gray-100 p-4 text-sm font-mono text-gray-800 dark:bg-gray-900 dark:text-gray-200">
          {prompt}
        </pre>

        {/* Copy button */}
        <button
          onClick={handleCopy}
          className="mt-4 rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 transition-colors cursor-pointer dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-300"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
    </div>
  );
}
