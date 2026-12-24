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
  "w-full rounded-full border border-neutral-300 px-4 py-2.5 bg-white text-sm outline-none transition focus:border-[#ff014f] focus:ring-2 focus:ring-[#ff014f]/20";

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
    <div className="overflow-hidden rounded-[22px] border border-pink-100 bg-white shadow-[0_18px_50px_rgba(255,1,79,.10)]">
      <div className="grid lg:grid-cols-[1.25fr_.95fr]">
        <form onSubmit={onSubmit} className="relative p-5 sm:p-7">
          <span className="absolute -top-0 left-5 -translate-y-1/2 rounded-full bg-[#ff014f] px-4 py-1.5 text-sm font-black text-white shadow-lg">✨ Try Our AI Generator</span>

          <div className="mt-3 grid items-center gap-3 sm:grid-cols-[86px_1fr]">
            <span className="font-bold">Language:</span>
            <div className="flex flex-wrap gap-2.5">
              {([["bangla","বাংলা"],["english","English"],["banglish","Banglish"]] as [Language,string][]).map(([v,l])=>(
                <button type="button" key={v} onClick={()=>setLanguage(v)} className={`min-w-[104px] rounded-full border px-5 py-2 text-sm font-bold transition ${language===v?"border-[#ff014f] bg-[#ff014f] text-white shadow-[0_8px_18px_rgba(255,1,79,.3)]":"border-neutral-300 bg-white hover:border-[#ff014f] hover:text-[#ff014f]"}`}>{l}</button>
              ))}
            </div>
            <span className="font-bold">Tone:</span>
            <div className="flex flex-wrap gap-2.5">
              {([["friendly","Friendly"],["premium","Premium"],["urgent","Urgent"]] as [Tone,string][]).map(([v,l])=>(
                <button type="button" key={v} onClick={()=>setTone(v)} className={`min-w-[104px] rounded-full border px-5 py-2 text-sm font-bold transition ${tone===v?"border-[#ff014f] bg-[#ff014f] text-white shadow-[0_8px_18px_rgba(255,1,79,.3)]":"border-neutral-300 bg-white hover:border-[#ff014f] hover:text-[#ff014f]"}`}>{l}</button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <input id="productName" className={inputClass} placeholder="Product name * (e.g. Premium Cotton Three-Piece)" value={productName} onChange={(e)=>setProductName(e.target.value)} />
            <select id="category" className={inputClass} value={category} onChange={(e)=>setCategory(e.target.value as Category)}>
              {CATEGORIES.map((c)=>(<option key={c.value} value={c.value}>{c.label} · {c.labelBn}</option>))}
            </select>
            <input id="price" type="number" min={1} className={inputClass} placeholder="Price (৳) *" value={price} onChange={(e)=>setPrice(e.target.value)} />
            <input id="oldPrice" type="number" min={1} className={inputClass} placeholder="Old price (৳)" value={oldPrice} onChange={(e)=>setOldPrice(e.target.value)} />
          </div>

          <div className="relative mt-3">
            <textarea id="features" rows={3} maxLength={500} className={`${inputClass} resize-none !rounded-2xl pb-7`} placeholder="Enter product details... (e.g. ব্লুটুথ ইয়ারবাড, দাম, অফার ইত্যাদি — one feature per line)" value={featuresText} onChange={(e)=>setFeaturesText(e.target.value)} />
            <span className="absolute bottom-2.5 right-4 text-xs text-neutral-400">{featuresText.length}/500</span>
          </div>

          <details className="mt-3 text-sm">
            <summary className="cursor-pointer font-bold text-[#ff014f]">More options (shop, delivery, AI mode)</summary>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <input className={inputClass} placeholder="Shop / page name (optional)" value={shopName} onChange={(e)=>setShopName(e.target.value)} />
              <input className={inputClass} placeholder="Delivery note (optional)" value={deliveryNote} onChange={(e)=>setDeliveryNote(e.target.value)} />
              <label className="flex cursor-pointer items-center gap-2 font-semibold"><input type="checkbox" className="h-4 w-4 accent-[#ff014f]" checked={emoji} onChange={(e)=>setEmoji(e.target.checked)} /> Emoji use korun</label>
              <label className="flex cursor-pointer items-center gap-2 font-semibold"><input type="checkbox" className="h-4 w-4 accent-[#ff014f]" checked={useAi} onChange={(e)=>setUseAi(e.target.checked)} /> AI mode (server-e key thakle)</label>
            </div>
          </details>

          {error && <p className="mt-3 rounded-xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">{error}</p>}

          <button type="submit" disabled={loading} className="mt-4 w-full rounded-xl bg-gradient-to-r from-[#ff014f] to-[#ff2e7e] px-6 py-3.5 text-base font-black text-white shadow-[0_12px_28px_rgba(255,1,79,.35)] transition hover:brightness-110 disabled:opacity-60">
            {loading ? "Banano hocche…" : "⚡ Generate Caption ✨"}
          </button>
        </form>

        <aside className="border-t border-pink-100 bg-[#fff5f8] p-5 sm:p-7 lg:border-l lg:border-t-0">
          <h3 className="flex items-center gap-2 font-black">👁 Your Caption Preview
            {result && <span className="ml-auto rounded-full bg-white px-3 py-1 text-xs font-bold text-[#ff014f]">{result.source==="ai"?"AI generated":"Template engine"}</span>}
          </h3>
          {!result ? (
            <div className="flex min-h-[280px] flex-col items-center justify-center text-center">
              <div className="relative text-[76px] leading-none text-neutral-700">▤<span className="absolute -right-5 top-2 text-2xl text-[#ff014f]">✦</span></div>
              <p className="mt-4 text-sm text-neutral-600">Your caption will appear here...</p>
              <p className="mt-1 text-sm font-semibold text-[#ff014f]">Create amazing captions with CaptionBD!</p>
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              {result.captions.map((caption)=>(
                <CaptionCard key={caption.id} caption={caption} productName={productName.trim()} />
              ))}
              <div className="rounded-2xl bg-neutral-950 p-5 text-white">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-black">Price post</h4>
                  <CopyButton text={result.pricePost} label="Copy price post" className="!bg-[#ff014f] hover:!bg-[#d60042]" />
                </div>
                <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-relaxed text-neutral-200">{result.pricePost}</pre>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
