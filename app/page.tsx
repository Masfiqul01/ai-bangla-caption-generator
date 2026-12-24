import Image from "next/image";
import Link from "next/link";
import GeneratorForm from "@/components/GeneratorForm";
import CopyButton from "@/components/CopyButton";

const CATEGORIES = [
  { icon: "👗", label: "Fashion" },
  { icon: "📱", label: "Electronics" },
  { icon: "🏠", label: "Home & Living" },
  { icon: "♥", label: "Health & Beauty" },
  { icon: "🎮", label: "Sports & Games" },
  { icon: "🎁", label: "Others" },
];
const SAMPLES = [
  { img: "/design/sample-fashion.jpg", tag: "Fashion", text: "“স্টাইলিশ ড্রেসে সাজুন আরও সুন্দরভাবে!”" },
  { img: "/design/sample-electronics.jpg", tag: "Electronics", text: "“Premium Earbuds এখন মাত্র ৳1,999!”" },
  { img: "/design/sample-beauty.jpg", tag: "Beauty", text: "“আপনার সৌন্দর্যের সবই সমাধান!”" },
  { img: "/design/sample-sports.jpg", tag: "Sports", text: "“দৌড়ান আরও দূর, স্বপ্ন ছুঁয়ে!”" },
];
const WHY = [
  { icon: "⚡", title: "Instant Results", sub: "(Seconds)" },
  { icon: "🌐", title: "Multi-Language", sub: "(Bangla, English, Banglish)" },
  { icon: "★", title: "SEO Friendly", sub: "Captions" },
  { icon: "📈", title: "Boost Your", sub: "Sales" },
  { icon: "🎧", title: "No Sign-Up", sub: "Required" },
];
const FAQS = [
  { q: "CaptionBD ki free?", a: "Hya, template engine diye caption banano sompurno free. Kono sign-up lagbe na — product-er info din, caption nin, copy kore post korun." },
  { q: "Kon kon language-e caption pawa jay?", a: "Bangla (Bangla font-e), English ar Banglish (Roman Bangla). Apnar page-er audience onujayi jekono ekta beche nite paren." },
  { q: "Caption ki edit kora jabe?", a: "Obosshoi. Generate korar por caption copy kore nijer moto ektu sajiye nite paren. Save kore rakhle pore abar use-o korte parben." },
  { q: "AI mode kivabe kaj kore?", a: "Server-e OpenRouter API key set thakle AI diye aro creative caption banano hoy. Key na thakle smart template engine kaj kore — dutoi ready-to-post output dey." },
];

export default function Home() {
  return (
    <div className="overflow-hidden bg-[#fff7fa]">
      <section className="relative bg-[#08080a] text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_380px_at_85%_20%,rgba(255,1,79,.45),transparent_60%),radial-gradient(500px_300px_at_10%_90%,rgba(255,1,79,.18),transparent_60%)]" />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-6 px-4 pb-10 pt-8 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:pb-0 lg:pt-10">
          <div className="relative z-10 pb-2 lg:pb-14">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#ff014f]/60 bg-black/50 px-4 py-1.5 text-[13px] font-bold">
              <span className="text-[#ff014f]">✦</span> AI Bangla Caption Generator <span className="text-amber-400">✨</span>
            </p>
            <h1 className="mt-5 text-[42px] font-bold leading-[1.18] tracking-tight sm:text-[58px] lg:text-[64px]">
              আপনার পণ্যের জন্য<br />সুন্দর বাংলা ক্যাপশন,<br />
              <span className="text-[#ff014f]">মাত্র কয়েক সেকেন্ডেই!</span>
            </h1>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-neutral-200">
              Bangla, English এবং Banglish ভাষায়<br className="hidden sm:block" />
              সেলস বাড়ানোর জন্য আকর্ষণীয় ক্যাপশন তৈরি করুন।
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link href="#generator" className="rounded-full bg-gradient-to-r from-[#ff014f] to-[#ff2e7e] px-7 py-3.5 font-bold text-white shadow-[0_14px_32px_rgba(255,1,79,.45)] transition hover:brightness-110">⚡ ফ্রি ক্যাপশন তৈরি করুন →</Link>
              <Link href="#samples" className="flex items-center gap-2.5 rounded-full border border-white/50 px-6 py-3.5 font-bold transition hover:bg-white/10">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[10px] text-black">▶</span> ভিডিও দেখুন
              </Link>
            </div>
            <div className="mt-7 flex items-center gap-3 text-sm">
              <span className="flex -space-x-2">
                {["#ff8fab", "#ffb3c6", "#ff5c8a", "#ffc2d1"].map((c) => (
                  <span key={c} className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#08080a] text-xs" style={{ background: c }}>👤</span>
                ))}
              </span>
              <span className="font-semibold">Made for Bangladeshi Sellers</span>
              <span className="tracking-[2px] text-[#ff014f]">★★★★★</span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[620px] self-end">
            <Image src="/design/hero-woman.jpg" alt="CaptionBD seller creating a caption on her phone" width={1038} height={760} priority className="h-auto w-full rounded-t-[28px] object-cover [mask-image:linear-gradient(to_bottom,black_88%,transparent)]" />
            <span className="absolute right-3 top-5 rotate-2 rounded-2xl rounded-br-sm bg-[#ff014f] px-4 py-3 text-center text-[15px] font-black leading-tight shadow-xl sm:right-6">Create ♥<br />Caption<br />Easily! ♥</span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <section className="relative z-10 -mt-2 rounded-[22px] border border-pink-100 bg-white p-5 shadow-[0_18px_45px_rgba(0,0,0,.08)] sm:p-6 lg:-mt-8">
          <div className="grid items-center gap-4 lg:grid-cols-[190px_1fr]">
            <div>
              <h2 className="text-[26px] font-black leading-tight">Popular<br />Categories</h2>
              <p className="mt-1 text-[13px] text-neutral-500">Find the right category for your business</p>
            </div>
            <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
              {CATEGORIES.map((c) => (
                <Link key={c.label} href="#generator" className="rounded-2xl bg-[#fff0f5] px-2 py-5 text-center transition hover:bg-[#ffe0ec]">
                  <span className={`block text-[38px] leading-none ${c.icon === "♥" ? "text-[#ff014f]" : ""}`}>{c.icon}</span>
                  <span className="mt-2.5 block text-[13px] font-bold">{c.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="generator" className="scroll-mt-32 pt-12"><GeneratorForm /></section>

        <section id="samples" className="scroll-mt-32 pt-14">
          <div className="relative text-center">
            <div className="mx-auto flex max-w-3xl items-center gap-5">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#ff014f]" />
              <h2 className="text-[34px] font-black tracking-tight">Sample Captions</h2>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#ff014f]" />
            </div>
            <p className="mt-1 text-[15px] text-neutral-600">Get inspired with our ready-to-use captions</p>
            <Link href="/generate" className="absolute right-0 top-2 hidden rounded-full border border-[#ff014f] px-4 py-1.5 text-sm font-bold text-[#ff014f] transition hover:bg-[#ff014f] hover:text-white md:block">View More →</Link>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {SAMPLES.map((s) => (
              <article key={s.tag} className="flex gap-3 rounded-2xl border border-pink-100 bg-white p-3 shadow-[0_10px_30px_rgba(0,0,0,.06)]">
                <Image src={s.img} alt={s.tag} width={225} height={240} className="h-[104px] w-[86px] shrink-0 rounded-xl object-cover" />
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="w-fit rounded-full bg-[#ff014f] px-2.5 py-0.5 text-[11px] font-black text-white">{s.tag}</span>
                  <p className="mt-2 flex-1 text-[15px] font-semibold leading-snug">{s.text}</p>
                  <CopyButton text={s.text.replace(/[“”]/g, "")} label="⧉ Copy" className="mt-2 w-fit !rounded-full !bg-[#ff014f] px-4 hover:!bg-[#d60042]" />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-4 pt-12 lg:grid-cols-[1.25fr_2fr]">
          <div className="relative overflow-hidden rounded-[22px] bg-[#08080a] p-6 text-white sm:p-7">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(340px_200px_at_90%_10%,rgba(255,1,79,.55),transparent_65%)]" />
            <div className="relative">
              <span className="rounded-full bg-[#ff014f] px-3 py-1 text-xs font-black">✦ Why Choose CaptionBD?</span>
              <h2 className="mt-4 text-[32px] font-bold leading-[1.25]">কেন <span className="text-[#ff014f]">CaptionBD</span><br />আপনার সেরা পছন্দ?</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-neutral-300">কারণ এটি শুধু ক্যাপশন নয়,<br />এটি আপনার ব্যবসার বৃদ্ধির সঙ্গী!</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
            {WHY.map((w) => (
              <div key={w.title} className="flex flex-col items-center justify-center rounded-[20px] border border-pink-100 bg-[#fff0f5] px-3 py-7 text-center">
                <span className="text-[34px] leading-none text-[#ff014f]">{w.icon}</span>
                <h3 className="mt-3 font-black leading-tight">{w.title}</h3>
                <p className="mt-1 text-[13px] text-neutral-600">{w.sub}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid items-stretch gap-5 pb-14 pt-12 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <h2 className="text-[26px] font-black"><span className="text-amber-500">★</span> What Our Users Say</h2>
            <p className="mt-1 text-sm text-neutral-600">হাজারো সেলারের আস্থার আরেক নাম CaptionBD</p>
            <div className="mt-5 flex items-center gap-4 rounded-[20px] border border-pink-100 bg-white p-5 shadow-[0_12px_35px_rgba(0,0,0,.06)]">
              <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-pink-200 font-black text-[#ff014f] sm:flex">‹</span>
              <Image src="/design/avatar-rifat.jpg" alt="Online seller from Khulna" width={225} height={225} className="h-[76px] w-[76px] shrink-0 rounded-full object-cover ring-4 ring-pink-100" />
              <div>
                <p className="font-black">Online Seller, Khulna</p>
                <p className="tracking-[3px] text-amber-500">★★★★★</p>
                <p className="mt-1.5 text-[15px] font-medium leading-relaxed">“CaptionBD ব্যবহার করে আমার সেলস অনেক বেড়েছে! অসাধারণ একটি টুল।”</p>
              </div>
              <span className="ml-auto hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-pink-200 font-black text-[#ff014f] sm:flex">›</span>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[24px] bg-[#08080a] p-6 text-white">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(360px_220px_at_95%_0%,rgba(255,1,79,.6),transparent_65%)]" />
            <div className="relative grid h-full grid-cols-3 items-center gap-3 text-center">
              {[["👥","3","Languages"],["▤","3","Caption Styles"],["♥","100%","Free to Use"]].map(([i,n,l]) => (
                <div key={l} className="rounded-2xl bg-white/[.07] px-2 py-5">
                  <p className="text-2xl text-[#ff014f]">{i}</p>
                  <p className="mt-1 text-[26px] font-black">{n}</p>
                  <p className="text-xs text-neutral-300">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-3xl scroll-mt-32 pb-16">
          <h2 className="text-center text-[32px] font-black">Sadharon <span className="text-[#ff014f]">Prosno</span></h2>
          <div className="mt-7 space-y-3.5">
            {FAQS.map((f) => (
              <details key={f.q} className="rounded-2xl border border-pink-100 bg-white p-5 shadow-sm">
                <summary className="cursor-pointer font-black marker:text-[#ff014f]">{f.q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
