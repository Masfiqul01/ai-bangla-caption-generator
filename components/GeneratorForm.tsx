"use client";

import { useState } from "react";
import CaptionCard from "./CaptionCard";
import CopyButton from "./CopyButton";
import { generateCaptions } from "@/lib/generator";
import {
  CATEGORIES,
  type CaptionInput,
  type Category,
  type GenerationResult,
  type Language,
  type Tone,
} from "@/lib/types";

const inputClass =
  "w-full rounded-xl border border-neutral-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#ff014f] focus:ring-2 focus:ring-[#ff014f]/20";
const labelClass = "block text-sm font-bold text-neutral-800";

export default function GeneratorForm() {
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState<Category>("fashion");
  const [price, setPrice] = useState("");
  const [oldPrice, setOldPrice] = useState("");
  const [featuresText, setFeaturesText] = useState("");
  const [tone, setTone] = useState<Tone>("friendly");
  const [language, setLanguage] = useState<Language>("banglish");
  const [emoji, setEmoji] = useState(true);
  const [shopName, setShopName] = useState("");
  const [deliveryNote, setDeliveryNote] = useState("");
  const [useAi, setUseAi] = useState(false);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function buildInput(): CaptionInput | null {
    const priceNum = Number(price);
    if (!productName.trim()) {
      setError("Product-er naam likhun.");
      return null;
    }
    if (!Number.isFinite(priceNum) || priceNum <= 0) {
      setError("Sothik dam (price) likhun — 0-er beshi hote hobe.");
      return null;
    }
    setError("");
    return {
      productName: productName.trim(),
      category,
      price: priceNum,
      oldPrice: oldPrice ? Number(oldPrice) : undefined,
      features: featuresText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .slice(0, 6),
      tone,
      language,
      emoji,
      shopName: shopName.trim() || undefined,
      deliveryNote: deliveryNote.trim() || undefined,
    };
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const input = buildInput();
    if (!input) return;
    if (!useAi) {
      setResult(generateCaptions(input));
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      if (!res.ok) throw new Error("request failed");
      const data = (await res.json()) as GenerationResult;
      setResult(data);
    } catch {
      setResult(generateCaptions(input));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <form
        onSubmit={onSubmit}
        className="grid gap-5 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:grid-cols-2"
      >
        <div className="sm:col-span-2">
          <label htmlFor="productName" className={labelClass}>
            Product name *
          </label>
          <input
            id="productName"
            className={inputClass}
            placeholder="e.g. Premium Cotton Three-Piece — Light Pink"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="category" className={labelClass}>
            Category
          </label>
          <select
            id="category"
            className={inputClass}
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label} · {c.labelBn}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="price" className={labelClass}>
              Price (৳) *
            </label>
            <input
              id="price"
              type="number"
              min={1}
              className={inputClass}
              placeholder="1999"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="oldPrice" className={labelClass}>
              Old price (৳)
            </label>
            <input
              id="oldPrice"
              type="number"
              min={1}
              className={inputClass}
              placeholder="2800"
              value={oldPrice}
              onChange={(e) => setOldPrice(e.target.value)}
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="features" className={labelClass}>
            Key features (one per line)
          </label>
          <textarea
            id="features"
            rows={3}
            className={inputClass}
            placeholder={"100% cotton fabric\nComfortable fit, all sizes\nColor guarantee"}
            value={featuresText}
            onChange={(e) => setFeaturesText(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="language" className={labelClass}>
            Language
          </label>
          <select
            id="language"
            className={inputClass}
            value={language}
            onChange={(e) => setLanguage(e.target.value as Language)}
          >
            <option value="bangla">বাংলা (Bangla)</option>
            <option value="banglish">Banglish (Roman Bangla)</option>
            <option value="english">English</option>
          </select>
        </div>

        <div>
          <label htmlFor="tone" className={labelClass}>
            Tone
          </label>
          <select
            id="tone"
            className={inputClass}
            value={tone}
            onChange={(e) => setTone(e.target.value as Tone)}
          >
            <option value="friendly">Friendly — bondhur moto</option>
            <option value="premium">Premium — exclusive feel</option>
            <option value="urgent">Urgent — limited stock</option>
          </select>
        </div>

        <div>
          <label htmlFor="shopName" className={labelClass}>
            Shop / page name (optional)
          </label>
          <input
            id="shopName"
            className={inputClass}
            placeholder="e.g. Runa Fashion House"
            value={shopName}
            onChange={(e) => setShopName(e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="deliveryNote" className={labelClass}>
            Delivery note (optional)
          </label>
          <input
            id="deliveryNote"
            className={inputClass}
            placeholder="e.g. Dhaka-r vitore delivery ৳60"
            value={deliveryNote}
            onChange={(e) => setDeliveryNote(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
          <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold">
            <input
              type="checkbox"
              className="h-4 w-4 accent-[#ff014f]"
              checked={emoji}
              onChange={(e) => setEmoji(e.target.checked)}
            />
            Emoji use korun
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold">
            <input
              type="checkbox"
              className="h-4 w-4 accent-[#ff014f]"
              checked={useAi}
              onChange={(e) => setUseAi(e.target.checked)}
            />
            AI mode (server-e key thakle)
          </label>
        </div>

        {error && (
          <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700 sm:col-span-2">
            {error}
          </p>
        )}

        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#ff014f] px-6 py-3.5 text-base font-black text-white shadow-md transition hover:bg-[#d60042] disabled:opacity-60 sm:w-auto"
          >
            {loading ? "Banano hocche…" : "Caption banan ✨"}
          </button>
        </div>
      </form>

      {result && (
        <section className="mt-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-black tracking-tight">Apnar caption ready!</h2>
            <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-bold text-neutral-600">
              {result.source === "ai" ? "AI generated" : "Template engine"}
            </span>
          </div>
          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            {result.captions.map((caption) => (
              <CaptionCard
                key={caption.id}
                caption={caption}
                productName={productName.trim()}
              />
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-neutral-200 bg-neutral-950 p-5 text-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-black">Price post (comment / pinned post-er jonno)</h3>
              <CopyButton
                text={result.pricePost}
                label="Copy price post"
                className="!bg-[#ff014f] hover:!bg-[#d60042]"
              />
            </div>
            <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-relaxed text-neutral-200">
              {result.pricePost}
            </pre>
          </div>
        </section>
      )}
    </div>
  );
}
