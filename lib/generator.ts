import type {
  CaptionInput,
  Category,
  GeneratedCaption,
  GenerationResult,
  Language,
  Tone,
} from "./types";

/** Format a BDT price with thousands separators, e.g. 1999 -> "১,৯৯৯" or "1,999". */
export function formatPrice(amount: number, language: Language): string {
  const grouped = Math.round(amount).toLocaleString("en-IN");
  if (language === "bangla") {
    return grouped.replace(/[0-9]/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)]);
  }
  return grouped;
}

export function discountPercent(price: number, oldPrice?: number): number | null {
  if (!oldPrice || oldPrice <= price) return null;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

const CATEGORY_HOOKS: Record<Category, Record<Language, string[]>> = {
  fashion: {
    bangla: [
      "নতুন কালেকশন এসে গেছে, আপুরা! এই সিজনে স্টাইল আর আরাম দুটোই একসাথে।",
      "যারা সুন্দর আর আরামদায়ক পোশাক খুঁজছেন, তাদের জন্য দারুণ খবর!",
      "ঈদ হোক বা প্রতিদিনের আউটিং — এই পিসটা সব জায়গায় মানিয়ে যাবে।",
    ],
    english: [
      "New drop alert! Style and comfort finally in one piece.",
      "Looking for something pretty AND comfortable? This is it.",
      "From Eid mornings to everyday outings — this one just works.",
    ],
    banglish: [
      "Apura, new collection eshe geche! Style ar comfort ekshathe.",
      "Sundor ar aramdayok dress khujchen? Tahole eta apnar jonnoi!",
      "Eid hok ba daily outing — ei piece ta sob jaygay manabe.",
    ],
  },
  electronics: {
    bangla: [
      "টেকনোলজি এখন আরও স্মার্ট, আরও সাশ্রয়ী!",
      "বাজেটের মধ্যে সেরা পারফরম্যান্স খুঁজছেন? দেখুন এই ডিলটা।",
      "অফিস, পড়াশোনা কিংবা এন্টারটেইনমেন্ট — সব কাজের জন্য পারফেক্ট।",
    ],
    english: [
      "Smart tech, smarter price. This deal is hard to beat.",
      "Top performance without breaking the bank? Check this out.",
      "Work, study or entertainment — built for all of it.",
    ],
    banglish: [
      "Budget er moddhe best performance khujchen? Ei deal ta dekhun!",
      "Smart technology ekhon aro shashroyi!",
      "Office, porashona ba entertainment — sob kajer jonno perfect.",
    ],
  },
  cosmetics: {
    bangla: [
      "ত্বকের যত্নে এবার আসল গ্লো! অরিজিনাল প্রোডাক্ট, গ্যারান্টি সহ।",
      "আপুরা, স্কিন কেয়ার রুটিনে এই একটা জিনিসই বদলে দেবে সব!",
      "নকল প্রোডাক্টে ত্বক নষ্ট করবেন না — ১০০% অরিজিনাল পণ্য নিন।",
    ],
    english: [
      "Real glow starts with original products. No fakes, ever.",
      "One product can change your whole skincare routine.",
      "Don't ruin your skin with copies — get the 100% original.",
    ],
    banglish: [
      "Apura, skin care routine e ei ekta jinish e bodle debe sob!",
      "100% original product, guarantee shoho. Nokole skin nosto korben na!",
      "Asol glow pete chai original product — eta shetai!",
    ],
  },
  food: {
    bangla: [
      "খাঁটি স্বাদ, ঘরের মতো যত্ন! একবার খেলেই বুঝবেন পার্থক্য।",
      "পরিবারের জন্য সেরাটাই তো চাই — তাই এই আয়োজন।",
      "তাজা আর খাঁটি — সরাসরি আপনার দরজায় পৌঁছে যাবে।",
    ],
    english: [
      "Pure taste, homemade care. One bite and you'll know the difference.",
      "Only the best for your family — that's the promise.",
      "Fresh and pure, delivered straight to your door.",
    ],
    banglish: [
      "Khati swad, ghorer moto jotno! Ekbar khele bujhben parthokko.",
      "Poribarer jonno seratai chai — tai ei ayojon.",
      "Taja ar khati — sorasori apnar dorjay pouche jabe.",
    ],
  },
  gadgets: {
    bangla: [
      "ছোট্ট গ্যাজেট, বড় সুবিধা! দৈনন্দিন জীবন হবে আরও সহজ।",
      "যারা স্মার্ট লাইফস্টাইল ভালোবাসেন, তাদের জন্য মাস্ট-হ্যাভ!",
      "একবার ব্যবহার করলেই বুঝবেন কেন সবাই এটা কিনছে।",
    ],
    english: [
      "Small gadget, big convenience. Daily life just got easier.",
      "A must-have for every smart lifestyle lover.",
      "Use it once and you'll see why everyone is buying it.",
    ],
    banglish: [
      "Chhoto gadget, boro subidha! Daily life hobe aro sohoj.",
      "Smart lifestyle jara valobashen, tader jonno must-have!",
      "Ekbar use korlei bujhben keno sobai eta kinche.",
    ],
  },
  home: {
    bangla: [
      "ঘর সাজানো এখন আরও সহজ আর সুন্দর!",
      "আপনার ঘরের প্রতিটি কোণ হোক আরাম আর স্টাইলে ভরা।",
      "ছোট্ট পরিবর্তনেই ঘরের লুক বদলে যাবে পুরোপুরি।",
    ],
    english: [
      "Make your home beautiful, effortlessly.",
      "Every corner of your home deserves comfort and style.",
      "One small change, a completely new look for your space.",
    ],
    banglish: [
      "Ghor sajano ekhon aro sohoj ar sundor!",
      "Apnar ghorer protiti kon hok aram ar style e vora.",
      "Chhoto poribortonei ghorer look bodle jabe purapuri.",
    ],
  },
};

const TONE_LINES: Record<Tone, Record<Language, string[]>> = {
  friendly: {
    bangla: [
      "আপনাদের ভালোবাসাই আমাদের অনুপ্রেরণা। যেকোনো প্রশ্নে ইনবক্স করুন, আমরা আছি পাশে।",
      "বন্ধুর মতোই বলছি — এই দামে এমন কোয়ালিটি পাওয়া কঠিন!",
    ],
    english: [
      "Your love keeps us going. Questions? Just inbox us — we reply fast.",
      "Honestly, quality like this at this price is rare. Grab yours!",
    ],
    banglish: [
      "Apnader valobashai amader onuprerona. Jekono prosne inbox korun!",
      "Bondhur motoi bolchi — ei dame emon quality paowa kothin!",
    ],
  },
  premium: {
    bangla: [
      "যারা কোয়ালিটিতে আপস করেন না, তাদের জন্যই এই এক্সক্লুসিভ কালেকশন।",
      "প্রিমিয়াম ফিনিশিং, যত্নে বাছাই করা — সেরাদের জন্য সেরা।",
    ],
    english: [
      "For those who never compromise on quality — an exclusive pick.",
      "Premium finish, carefully selected. Only the best, for the best.",
    ],
    banglish: [
      "Jara quality te apos koren na, tader jonnoi ei exclusive collection.",
      "Premium finishing, jotne bachai kora — serader jonno sera.",
    ],
  },
  urgent: {
    bangla: [
      "স্টক খুবই সীমিত! শেষ হয়ে যাওয়ার আগেই অর্ডার করুন।",
      "আজকের অফার আজই শেষ — দেরি করলে মিস করবেন!",
    ],
    english: [
      "Stock is very limited! Order before it's gone.",
      "Today's offer ends today — don't miss out!",
    ],
    banglish: [
      "Stock khubi shimito! Sesh hoye jawar agei order korun.",
      "Ajker offer aji sesh — deri korle miss korben!",
    ],
  },
};

const CTA: Record<Language, string[]> = {
  bangla: [
    "অর্ডার করতে ইনবক্স করুন অথবা কমেন্টে \"অর্ডার\" লিখুন। ক্যাশ অন ডেলিভারি সারা দেশে।",
    "অর্ডারের জন্য মেসেজ করুন এখনই। সারা দেশে হোম ডেলিভারি, ক্যাশ অন ডেলিভারি।",
  ],
  english: [
    "To order, inbox us or comment \"ORDER\". Cash on Delivery available nationwide.",
    "Message us now to order. Home delivery across Bangladesh, Cash on Delivery.",
  ],
  banglish: [
    "Order korte inbox korun othoba comment e \"ORDER\" likhun. Cash on Delivery sara deshe.",
    "Order er jonno message korun ekhoni. Sara deshe home delivery, Cash on Delivery.",
  ],
};

const HASHTAGS: Record<Category, string[]> = {
  fashion: ["#ThreePiece", "#BangladeshFashion", "#FCommerce", "#OnlineShoppingBD", "#DressCollection", "#BDOnlineShop"],
  electronics: ["#TechBD", "#ElectronicsBD", "#GadgetLovers", "#OnlineShoppingBD", "#BestDealBD", "#BangladeshTech"],
  cosmetics: ["#SkinCareBD", "#BeautyBD", "#OriginalProduct", "#GlowSkin", "#OnlineShoppingBD", "#BeautyCare"],
  food: ["#FoodBD", "#PureFood", "#OrganicBD", "#HomeMade", "#OnlineShoppingBD", "#HealthyFood"],
  gadgets: ["#GadgetBD", "#SmartGadget", "#TechLovers", "#OnlineShoppingBD", "#MustHave", "#BangladeshTech"],
  home: ["#HomeDecorBD", "#HomeLiving", "#InteriorBD", "#OnlineShoppingBD", "#HomeEssentials", "#BangladeshHome"],
};

const EMOJI_SETS = {
  hook: ["✨", "🔥", "💥", "🌸"],
  price: ["💰", "🏷️", "💸"],
  cta: ["📩", "🛒", "📦"],
  feature: ["✔️", "✅", "⭐"],
};

function pick<T>(arr: T[], seed: number): T {
  return arr[Math.abs(seed) % arr.length];
}

function priceLine(input: CaptionInput): string {
  const price = formatPrice(input.price, input.language);
  const discount = discountPercent(input.price, input.oldPrice);
  const e = input.emoji ? `${pick(EMOJI_SETS.price, input.price)} ` : "";
  if (input.language === "bangla") {
    return discount
      ? `${e}আগের দাম ৳${formatPrice(input.oldPrice!, "bangla")}, এখন মাত্র ৳${price} (${formatPrice(discount, "bangla")}% ছাড়!)`
      : `${e}দাম মাত্র ৳${price}`;
  }
  if (input.language === "banglish") {
    return discount
      ? `${e}Ager dam ৳${formatPrice(input.oldPrice!, "banglish")}, ekhon matro ৳${price} (${discount}% off!)`
      : `${e}Dam matro ৳${price}`;
  }
  return discount
    ? `${e}Was ৳${formatPrice(input.oldPrice!, "english")}, now only ৳${price} (${discount}% OFF!)`
    : `${e}Price: only ৳${price}`;
}

function featureLines(input: CaptionInput): string {
  const clean = input.features.map((f) => f.trim()).filter(Boolean);
  if (clean.length === 0) return "";
  const mark = input.emoji ? pick(EMOJI_SETS.feature, clean.length) : "•";
  return clean.map((f) => `${mark} ${f}`).join("\n");
}

function buildCaption(input: CaptionInput, variant: number): string {
  const { language, category, tone } = input;
  const hook = pick(CATEGORY_HOOKS[category][language], variant + input.productName.length);
  const toneLine = pick(TONE_LINES[tone][language], variant);
  const cta = pick(CTA[language], variant);
  const hookEmoji = input.emoji ? `${pick(EMOJI_SETS.hook, variant)} ` : "";
  const ctaEmoji = input.emoji ? `${pick(EMOJI_SETS.cta, variant)} ` : "";
  const features = featureLines(input);
  const delivery = input.deliveryNote?.trim();
  const shop = input.shopName?.trim();

  const nameLine =
    language === "bangla"
      ? `${hookEmoji}${input.productName}`
      : `${hookEmoji}${input.productName}`;

  const parts: string[] = [];
  if (variant === 0) {
    // Hook-first style
    parts.push(hook, "", nameLine);
    if (features) parts.push("", features);
    parts.push("", priceLine(input));
    if (delivery) parts.push(delivery);
    parts.push("", toneLine, "", `${ctaEmoji}${cta}`);
  } else if (variant === 1) {
    // Offer-first style
    parts.push(nameLine, "", priceLine(input));
    if (features) parts.push("", features);
    parts.push("", hook, "", toneLine);
    if (delivery) parts.push("", delivery);
    parts.push("", `${ctaEmoji}${cta}`);
  } else {
    // Story style
    parts.push(hook, "", toneLine, "", nameLine);
    if (features) parts.push("", features);
    parts.push("", priceLine(input));
    if (delivery) parts.push(delivery);
    parts.push("", `${ctaEmoji}${cta}`);
  }
  if (shop) parts.push("", `— ${shop}`);
  return parts.join("\n");
}

export function buildPricePost(input: CaptionInput): string {
  const price = formatPrice(input.price, input.language);
  const discount = discountPercent(input.price, input.oldPrice);
  const lines: string[] = [input.productName, ""];
  if (input.language === "bangla") {
    lines.push(`💰 দাম: ৳${price}`);
    if (discount) lines.push(`🏷️ আগের দাম: ৳${formatPrice(input.oldPrice!, "bangla")} (${formatPrice(discount, "bangla")}% ছাড়)`);
    lines.push("🚚 ডেলিভারি: ঢাকার ভিতরে ৳৭০, ঢাকার বাইরে ৳১৩০");
    lines.push("💵 ক্যাশ অন ডেলিভারি সারা দেশে");
    lines.push("📩 অর্ডার: ইনবক্স করুন");
  } else if (input.language === "banglish") {
    lines.push(`💰 Dam: ৳${price}`);
    if (discount) lines.push(`🏷️ Ager dam: ৳${formatPrice(input.oldPrice!, "banglish")} (${discount}% off)`);
    lines.push("🚚 Delivery: Dhakar vitore ৳70, Dhakar baire ৳130");
    lines.push("💵 Cash on Delivery sara deshe");
    lines.push("📩 Order: Inbox korun");
  } else {
    lines.push(`💰 Price: ৳${price}`);
    if (discount) lines.push(`🏷️ Was: ৳${formatPrice(input.oldPrice!, "english")} (${discount}% OFF)`);
    lines.push("🚚 Delivery: Inside Dhaka ৳70, Outside Dhaka ৳130");
    lines.push("💵 Cash on Delivery nationwide");
    lines.push("📩 Order: Inbox us");
  }
  if (input.deliveryNote?.trim()) lines.push(input.deliveryNote.trim());
  return lines.join("\n");
}

const STYLE_NAMES: Record<Language, string[]> = {
  bangla: ["হুক-ফার্স্ট", "অফার-ফার্স্ট", "গল্প-স্টাইল"],
  english: ["Hook-first", "Offer-first", "Story style"],
  banglish: ["Hook-first", "Offer-first", "Story style"],
};

export function generateCaptions(input: CaptionInput): GenerationResult {
  const hashtags = [...HASHTAGS[input.category]];
  const captions: GeneratedCaption[] = [0, 1, 2].map((variant) => {
    const text = buildCaption(input, variant);
    const full = `${text}\n\n${hashtags.join(" ")}`;
    return {
      id: `cap-${variant}-${Date.now()}`,
      style: STYLE_NAMES[input.language][variant],
      text: full,
      hashtags,
      charCount: full.length,
    };
  });
  return { captions, pricePost: buildPricePost(input), source: "template" };
}
