"use client";

import { useState } from "react";

export default function CopyButton({
  text,
  label = "Copy",
  className = "",
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`rounded-lg px-3 py-1.5 text-sm font-bold transition ${
        copied
          ? "bg-emerald-600 text-white"
          : "bg-neutral-950 text-white hover:bg-neutral-800"
      } ${className}`}
    >
      {copied ? "Copied ✓" : label}
    </button>
  );
}
