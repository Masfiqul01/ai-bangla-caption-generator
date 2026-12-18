import Link from "next/link";
import { generateCaptions } from "@/lib/generator";

const samples = [
  generateCaptions({
    productName: "Premium Cotton Three-Piece — Light Pink",
    category: "fashion",
    price: 1999,
    oldPrice: 2800,
    features: ["100% cotton fabric", "Comfortable fit, all sizes", "Color guarantee"],
    tone: "friendly",
    language: "bangla",
    emoji: true,
  }).captions[0],
  generateCaptions({
    productName: "Wireless Earbuds Pro — 36h Battery",
    category: "gadgets",
    price: 1450,
    oldPrice: 2200,
    features: ["Bluetooth 5.3", "36 hours total playtime", "Fast charging case"],
    tone: "urgent",
    language: "banglish",
    emoji: true,
  }).captions[1],
  generateCaptions({
    productName: "Organic Honey 500g — Sundarbans",
    category: "food",
    price: 650,
    features: ["100% pure, no added sugar", "Lab tested", "Sealed glass jar"],
    tone: "premium",
    language: "english",
    emoji: true,
  }).captions[2],
];

const FEATURES = [
  {
    title: "3 language, 1 click",
    body: "Bangla, English ar Banglish — apnar customer jeta bujhe, sei bhashay caption. Facebook page-er jonno perfect.",
  },
  {
    title: "3 style variants",
    body: "Hook-first, offer-first ar story style — protibar 3-ta alada caption, jeta valo lage setai post korun.",
  },
  {
    title: "Price post ready",
    body: "Dam, discount, delivery charge ar Cash on Delivery line shoho full price post auto baniye dey.",
  },
  {
    title: "Hashtags included",
    body: "Category onujayi ready hashtag set — reach barate sahajjo kore, alada kore vabte hoy na.",
  },
  {
    title: "Save & reuse",
    body: "Valo caption save kore rakhun, pore ek click-e copy kore abar use korun.",
  },
  {
    title: "Works offline too",
    body: "Built-in template engine diye internet charao caption banano jay. AI mode chaile aro creative output paben.",
  },
];

const FAQS = [
  {
    q: "CaptionBD ki free?",
    a: "Hya, template engine diye caption banano sompurno free. Kono sign-up lagbe na — product-er info din, caption nin, copy kore post korun.",
  },
  {
    q: "Kon kon language-e caption pawa jay?",
    a: "Bangla (Bangla font-e), English ar Banglish (Roman Bangla). Apnar page-er audience onujayi jekono ekta beche nite paren.",
  },
  {
    q: "Caption ki edit kora jabe?",
    a: "Obosshoi. Generate korar por caption copy kore nijer moto ektu sajiye nite paren. Save kore rakhle pore abar use-o korte parben.",
  },
  {
    q: "Price post-e delivery charge ki change kora jay?",
    a: "Default hishebe Dhaka-r vitore ৳70 ar baire ৳130 deya thake. Generator-e nijer delivery note likhe dile seta caption-e jog hoye jabe.",
  },
  {
    q: "AI mode kivabe kaj kore?",
    a: "Server-e OpenRouter API key set thakle AI diye aro creative caption banano hoy. Key na thakle smart template engine kaj kore — dutoi ready-to-post output dey.",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-neutral-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1 text-xs font-semibold tracking-wide text-neutral-300">
            <span className="h-2 w-2 rounded-full bg-[#ff014f]" />
            BANGLADESHI F-COMMERCE SELLERS-ER JONNO
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-6xl">
            Sales caption ekhon{" "}
            <span className="text-[#ff014f]">10 second-e</span>, Bangla-tei.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-300">
            Product-er naam, dam ar kichu feature din — CaptionBD apnake Bangla,
            English ar Banglish-e ready-to-post sales caption, price post ar
            hashtag baniye dibe. Facebook page-e copy-paste korlei holo.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/generate"
              className="rounded-xl bg-[#ff014f] px-6 py-3 text-base font-bold text-white shadow-lg transition hover:bg-[#d60042]"
            >
              Free caption banan →
            </Link>
            <Link
              href="#samples"
              className="rounded-xl border border-white/25 px-6 py-3 text-base font-bold text-white transition hover:bg-white/10"
            >
              Sample dekhun
            </Link>
          </div>
          <p className="mt-4 text-sm text-neutral-400">
            Sign-up lagbe na · Template mode-e offline-o chole · Cash on Delivery line shoho
          </p>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-black tracking-tight">Kivabe kaj kore?</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {[
            {
              step: "1",
              title: "Product info din",
              body: "Naam, category, dam, offer ar feature — 30 second-e form fill korun.",
            },
            {
              step: "2",
              title: "Style beche nin",
              body: "Tone (friendly / premium / urgent) ar language (Bangla / English / Banglish) select korun.",
            },
            {
              step: "3",
              title: "Copy kore post korun",
              body: "3-ta caption variant + price post paben. Ek click-e copy, page-e paste — sesh!",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-neutral-200 p-6 shadow-sm"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ff014f] text-lg font-black text-white">
                {item.step}
              </span>
              <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-neutral-600">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Samples */}
      <section id="samples" className="bg-neutral-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-black tracking-tight">Sample caption</h2>
          <p className="mt-2 max-w-2xl text-neutral-600">
            Niche 3-ta real output dekhun — Bangla, Banglish ar English-e. Eigulo
            generator-er template engine diyei banano.
          </p>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {samples.map((sample) => (
              <article
                key={sample.id}
                className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm"
              >
                <span className="w-fit rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-[#ff014f]">
                  {sample.style}
                </span>
                <pre className="mt-3 flex-1 whitespace-pre-wrap font-sans text-sm leading-relaxed text-neutral-800">
                  {sample.text}
                </pre>
                <p className="mt-3 text-xs text-neutral-400">
                  {sample.charCount} characters
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-black tracking-tight">Ki ki paben?</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="rounded-2xl border border-neutral-200 p-6">
              <h3 className="font-bold">{feature.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-neutral-600">{feature.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-neutral-50 py-16">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-3xl font-black tracking-tight">Sadharon prosno</h2>
          <div className="mt-8 space-y-4">
            {FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-neutral-200 bg-white p-5"
              >
                <summary className="cursor-pointer font-bold marker:text-[#ff014f]">
                  {faq.q}
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{faq.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-10 rounded-2xl bg-neutral-950 p-8 text-center text-white">
            <h3 className="text-2xl font-black">Ajkei prothom caption banan</h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-neutral-300">
              30 second lagbe. Valo lagle save kore rakhun, porer post-e abar use korun.
            </p>
            <Link
              href="/generate"
              className="mt-5 inline-block rounded-xl bg-[#ff014f] px-6 py-3 font-bold text-white transition hover:bg-[#d60042]"
            >
              Generator khulun →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
