import { NextResponse } from "next/server";
import { buildPricePost, generateCaptions } from "@/lib/generator";
import type { CaptionInput, GeneratedCaption, GenerationResult } from "@/lib/types";

export const runtime = "nodejs";

const LANGUAGE_NAMES = {
  bangla: "Bangla (Bengali script)",
  english: "English",
  banglish: "Banglish (Roman Bangla, e.g. 'Apura, new collection eshe geche!')",
} as const;

function isValidInput(value: unknown): value is CaptionInput {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.productName === "string" &&
    v.productName.trim().length > 0 &&
    typeof v.price === "number" &&
    v.price > 0 &&
    typeof v.category === "string" &&
    typeof v.tone === "string" &&
    typeof v.language === "string" &&
    Array.isArray(v.features)
  );
}

async function generateWithAi(input: CaptionInput): Promise<GenerationResult | null> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) return null;
  const model =
    process.env.OPENROUTER_MODEL ?? "nvidia/nemotron-3.5-lightning:free";

  const prompt = [
    `Write 3 different Facebook sales captions for a Bangladeshi f-commerce seller.`,
    `Language: ${LANGUAGE_NAMES[input.language]}. Tone: ${input.tone}.`,
    `Product: ${input.productName}. Category: ${input.category}.`,
    `Price: ৳${input.price}${input.oldPrice ? ` (old price ৳${input.oldPrice})` : ""}.`,
    input.features.length ? `Features: ${input.features.join("; ")}.` : "",
    input.shopName ? `Shop name: ${input.shopName}.` : "",
    input.deliveryNote ? `Delivery note: ${input.deliveryNote}.` : "",
    `Each caption must include the price, a Cash on Delivery line, and end with 5-6 relevant hashtags.`,
    input.emoji ? "Use emojis naturally." : "Do not use emojis.",
    `Return ONLY a JSON array of 3 strings, no markdown fences.`,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [{ role: "user", content: prompt }],
        temperature: 0.8,
      }),
      signal: AbortSignal.timeout(30000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const content = data.choices?.[0]?.message?.content ?? "";
    const match = content.match(/\[[\s\S]*\]/);
    if (!match) return null;
    const parsed = JSON.parse(match[0]) as unknown;
    if (!Array.isArray(parsed) || parsed.length === 0) return null;

    const styleNames = ["AI — Variant 1", "AI — Variant 2", "AI — Variant 3"];
    const captions: GeneratedCaption[] = parsed
      .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
      .slice(0, 3)
      .map((text, index) => ({
        id: `ai-${index}-${Date.now()}`,
        style: styleNames[index] ?? `AI — Variant ${index + 1}`,
        text: text.trim(),
        hashtags: text.match(/#[^\s#]+/g) ?? [],
        charCount: text.trim().length,
      }));
    if (captions.length === 0) return null;
    return { captions, pricePost: buildPricePost(input), source: "ai" };
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  if (!isValidInput(body)) {
    return NextResponse.json(
      { error: "productName and a positive price are required" },
      { status: 400 },
    );
  }
  const aiResult = await generateWithAi(body);
  return NextResponse.json(aiResult ?? generateCaptions(body));
}
