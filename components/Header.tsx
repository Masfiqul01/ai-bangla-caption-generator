import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#ff014f] text-lg font-black text-white">
            ক
          </span>
          <span className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight">
              Caption<span className="text-[#ff014f]">BD</span>
            </span>
            <span className="block text-[11px] font-medium text-neutral-500">
              AI Bangla Caption Generator
            </span>
          </span>
        </Link>
        <nav className="flex items-center gap-2 text-sm font-semibold">
          <Link
            href="/#how-it-works"
            className="hidden rounded-lg px-3 py-2 text-neutral-700 transition hover:bg-neutral-100 sm:block"
          >
            How it works
          </Link>
          <Link
            href="/saved"
            className="rounded-lg px-3 py-2 text-neutral-700 transition hover:bg-neutral-100"
          >
            Saved
          </Link>
          <Link
            href="/generate"
            className="rounded-lg bg-[#ff014f] px-4 py-2 text-white shadow-sm transition hover:bg-[#d60042]"
          >
            Generate caption
          </Link>
        </nav>
      </div>
    </header>
  );
}
