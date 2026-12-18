"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import CopyButton from "./CopyButton";
import { loadSaved, removeSaved, type SavedCaption } from "@/lib/storage";

const emptySubscribe = () => () => {};

export default function SavedList() {
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [items, setItems] = useState<SavedCaption[] | null>(null);
  const visibleItems = items ?? (hydrated ? loadSaved() : null);

  if (visibleItems === null) {
    return <p className="text-neutral-500">Loading…</p>;
  }

  if (visibleItems.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-neutral-300 p-10 text-center">
        <p className="text-lg font-bold">Ekhono kono caption save kora hoy ni</p>
        <p className="mx-auto mt-2 max-w-md text-sm text-neutral-600">
          Generator theke caption baniye &ldquo;Save&rdquo; button-e click korle
          ekhane theke jabe — pore ek click-e copy kore use korte parben.
        </p>
        <Link
          href="/generate"
          className="mt-5 inline-block rounded-xl bg-[#ff014f] px-5 py-2.5 font-bold text-white transition hover:bg-[#d60042]"
        >
          Caption banan →
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {visibleItems.map((item) => (
        <article
          key={item.id}
          className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-bold">{item.productName || "Untitled product"}</h3>
              <p className="text-xs text-neutral-400">
                {item.style} ·{" "}
                {new Date(item.savedAt).toLocaleString("en-GB", {
                  day: "numeric",
                  month: "short",
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </p>
            </div>
            <span className="text-xs text-neutral-400">{item.text.length} chars</span>
          </div>
          <pre className="mt-3 flex-1 whitespace-pre-wrap font-sans text-sm leading-relaxed text-neutral-800">
            {item.text}
          </pre>
          <div className="mt-4 flex gap-2">
            <CopyButton text={item.text} label="Copy" />
            <button
              type="button"
              onClick={() => setItems(removeSaved(item.id))}
              className="rounded-lg border border-rose-200 px-3 py-1.5 text-sm font-bold text-rose-600 transition hover:bg-rose-50"
            >
              Delete
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
