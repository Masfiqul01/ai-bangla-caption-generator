import Link from "next/link";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span className="relative flex h-10 w-10 items-center justify-center rounded-xl rounded-bl-sm bg-[#ff014f] text-xl font-black text-white shadow-[0_8px_20px_rgba(255,1,79,.35)]">
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden><path d="M4 3h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-5 4V4a1 1 0 0 1 1-1Zm3 5v2h10V8H7Zm0 4v2h7v-2H7Z"/></svg>
      </span>
      <span className={`text-[26px] font-black tracking-tight ${dark ? "text-white" : "text-neutral-950"}`}>
        Caption<span className="text-[#ff014f]">BD</span>
      </span>
    </Link>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-[0_2px_18px_rgba(0,0,0,.06)]">
      <div className="bg-white">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-4 pt-2 text-[12px] font-semibold sm:px-6">
          <span className="rounded-full bg-[#ff014f] px-3 py-1 text-white">🔥 100% Free • No Sign-Up Required</span>
          <span className="hidden text-neutral-700 sm:block">Made for Bangladeshi Sellers <span className="text-[#ff014f]">♥</span></span>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-7 text-[15px] font-semibold text-neutral-900 lg:flex">
          <Link href="/" className="rounded-full bg-[#ff014f] px-5 py-2 text-white">Home</Link>
          <Link href="/generate" className="hover:text-[#ff014f]">Caption Generator <span className="text-xs">⌄</span></Link>
          <Link href="/#samples" className="hover:text-[#ff014f]">Sample Captions</Link>
          <Link href="/#faq" className="hover:text-[#ff014f]">FAQ</Link>
          <Link href="/#about" className="hover:text-[#ff014f]">About</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/saved" className="hidden rounded-full px-3 py-2 text-sm font-bold hover:text-[#ff014f] sm:block">Saved</Link>
          <Link href="/#generator" className="rounded-full bg-[#ff014f] px-4 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(255,1,79,.35)] transition hover:bg-[#d60042] sm:px-5">
            ⚡ Generate Caption →
          </Link>
        </div>
      </div>
    </header>
  );
}
