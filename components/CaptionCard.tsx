"use client";

import { useState } from "react";
import CopyButton from "./CopyButton";
import { saveCaption } from "@/lib/storage";
import type { GeneratedCaption } from "@/lib/types";

export default function CaptionCard({
  caption,
  productName,
}: {
  caption: GeneratedCaption;
  productName: string;
}) {
  const [saved, setSaved] = useState(false);

  function save() {
    saveCaption({ productName, style: caption.style, text: caption.text });
    setSaved(true);
  }

  return (
    <article className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-[#ff014f]">
          {caption.style}
        </span>
        <span className="text-xs text-neutral-400">{caption.charCount} chars</span>
      </div>
      <pre className="mt-3 flex-1 whitespace-pre-wrap font-sans text-sm leading-relaxed text-neutral-800">
        {caption.text}
      </pre>
      <div className="mt-4 flex flex-wrap gap-2">
        <CopyButton text={caption.text} label="Copy caption" />
        <button
          type="button"
          onClick={save}
          disabled={saved}
          className="rounded-lg border border-neutral-300 px-3 py-1.5 text-sm font-bold text-neutral-800 transition hover:bg-neutral-100 disabled:cursor-default disabled:opacity-60"
        >
          {saved ? "Saved ✓" : "Save"}
        </button>
      </div>
    </article>
  );
}
