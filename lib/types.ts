export type Category =
  | "fashion"
  | "electronics"
  | "cosmetics"
  | "food"
  | "gadgets"
  | "home";

export type Tone = "friendly" | "premium" | "urgent";
export type Language = "bangla" | "english" | "banglish";

export interface CaptionInput {
  productName: string;
  category: Category;
  price: number;
  oldPrice?: number;
  features: string[];
  tone: Tone;
  language: Language;
  emoji: boolean;
  shopName?: string;
  deliveryNote?: string;
}

export interface GeneratedCaption {
  id: string;
  style: string;
  text: string;
  hashtags: string[];
  charCount: number;
}

export interface GenerationResult {
  captions: GeneratedCaption[];
  pricePost: string;
  source: "template" | "ai";
}

export const CATEGORIES: { value: Category; label: string; labelBn: string }[] = [
  { value: "fashion", label: "Fashion & Clothing", labelBn: "ফ্যাশন ও পোশাক" },
  { value: "electronics", label: "Electronics", labelBn: "ইলেকট্রনিক্স" },
  { value: "cosmetics", label: "Cosmetics & Beauty", labelBn: "কসমেটিকস ও বিউটি" },
  { value: "food", label: "Food & Grocery", labelBn: "খাবার ও গ্রোসারি" },
  { value: "gadgets", label: "Gadgets & Accessories", labelBn: "গ্যাজেট ও এক্সেসরিজ" },
  { value: "home", label: "Home & Living", labelBn: "হোম ও লিভিং" },
];
