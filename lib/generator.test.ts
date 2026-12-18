import { describe, expect, it } from "vitest";
import {
  buildPricePost,
  discountPercent,
  formatPrice,
  generateCaptions,
} from "./generator";
import type { CaptionInput } from "./types";

const base: CaptionInput = {
  productName: "Premium Cotton Three-Piece",
  category: "fashion",
  price: 1999,
  oldPrice: 2800,
  features: ["100% cotton fabric", "Comfortable fit", "Color guarantee"],
  tone: "friendly",
  language: "banglish",
  emoji: true,
};

describe("formatPrice", () => {
  it("groups thousands for english", () => {
    expect(formatPrice(1999, "english")).toBe("1,999");
    expect(formatPrice(12500, "english")).toBe("12,500");
  });

  it("renders Bangla digits for bangla", () => {
    expect(formatPrice(1999, "bangla")).toBe("১,৯৯৯");
  });
});

describe("discountPercent", () => {
  it("computes a rounded discount", () => {
    expect(discountPercent(1999, 2800)).toBe(29);
  });

  it("returns null without a higher old price", () => {
    expect(discountPercent(1999)).toBeNull();
    expect(discountPercent(1999, 1500)).toBeNull();
  });
});

describe("generateCaptions", () => {
  it("produces three distinct variants with hashtags", () => {
    const result = generateCaptions(base);
    expect(result.captions).toHaveLength(3);
    const texts = new Set(result.captions.map((c) => c.text));
    expect(texts.size).toBe(3);
    for (const caption of result.captions) {
      expect(caption.text).toContain("Premium Cotton Three-Piece");
      expect(caption.text).toContain("1,999");
      expect(caption.hashtags.length).toBeGreaterThan(3);
      expect(caption.charCount).toBe(caption.text.length);
    }
    expect(result.source).toBe("template");
  });

  it("includes every feature line", () => {
    const result = generateCaptions(base);
    expect(result.captions[0].text).toContain("100% cotton fabric");
    expect(result.captions[0].text).toContain("Color guarantee");
  });

  it("writes Bangla captions with Bangla digits", () => {
    const result = generateCaptions({ ...base, language: "bangla" });
    expect(result.captions[0].text).toContain("১,৯৯৯");
    expect(result.captions[0].text).toContain("ক্যাশ অন ডেলিভারি");
  });

  it("omits emojis when disabled", () => {
    const result = generateCaptions({ ...base, emoji: false });
    expect(result.captions[0].text).not.toContain("✨");
    expect(result.captions[0].text).not.toContain("💰");
  });

  it("works without features, old price or shop name", () => {
    const result = generateCaptions({
      ...base,
      oldPrice: undefined,
      features: [],
      shopName: undefined,
    });
    expect(result.captions[0].text).toContain("1,999");
    expect(result.captions[0].text).not.toContain("off");
  });

  it("signs captions with the shop name when given", () => {
    const result = generateCaptions({ ...base, shopName: "Runa Fashion" });
    expect(result.captions[0].text).toContain("Runa Fashion");
  });
});

describe("buildPricePost", () => {
  it("includes price, delivery and COD lines", () => {
    const post = buildPricePost(base);
    expect(post).toContain("1,999");
    expect(post).toContain("Cash on Delivery");
    expect(post).toContain("29%");
  });
});
