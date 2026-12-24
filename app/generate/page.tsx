import type { Metadata } from "next";
import GeneratorForm from "@/components/GeneratorForm";

export const metadata: Metadata = {
  title: "Caption Generator",
  description:
    "Product info diye Bangla, English ar Banglish sales caption, price post ar hashtag banan — free, sign-up chara.",
};

export default function GeneratePage() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
        Caption <span className="text-[#ff014f]">Generator</span>
      </h1>
      <p className="mt-2 max-w-2xl text-neutral-600">
        Product-er info din, 3-ta ready-to-post caption pan. Valo lagle save
        kore rakhun — pore abar use korte parben.
      </p>
      <div className="mt-8">
        <GeneratorForm />
      </div>
    </div>
  );
}
