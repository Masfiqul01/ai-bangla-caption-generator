import type { Metadata } from "next";
import SavedList from "@/components/SavedList";

export const metadata: Metadata = {
  title: "Saved Captions",
  description: "Apnar save kora Bangla sales caption-gulo — ek click-e copy kore abar use korun.",
  robots: { index: false, follow: true },
};

export default function SavedPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
        Saved <span className="text-[#ff014f]">Captions</span>
      </h1>
      <p className="mt-2 max-w-2xl text-neutral-600">
        Save kora caption-gulo apnar browser-ei thake. Copy kore Facebook page,
        Instagram ba WhatsApp-e post korun.
      </p>
      <div className="mt-8">
        <SavedList />
      </div>
    </div>
  );
}
