import Link from "next/link";
import { Logo } from "./Header";

export default function Footer() {
  return (
    <footer id="about" className="bg-[#070707] text-neutral-300">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_.8fr_.8fr_.9fr_1.2fr]">
        <div>
          <Logo dark />
          <p className="mt-2 text-sm font-semibold text-white">Smart Caption. Bigger Sales.</p>
          <div className="mt-5 flex gap-3">
            {["f","▶","♪","𝕏"].map((s)=>(<span key={s} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-sm font-black text-white">{s}</span>))}
          </div>
          <p className="mt-5 text-xs leading-relaxed text-neutral-400">Built by MD. Masfiqul Islam Rasib — <a className="font-bold text-[#ff014f]" href="https://masfiqul.me" target="_blank" rel="noreferrer">masfiqul.me</a></p>
        </div>
        <div>
          <h3 className="font-black text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/" className="hover:text-[#ff014f]">Home</Link></li>
            <li><Link href="/generate" className="hover:text-[#ff014f]">Caption Generator</Link></li>
            <li><Link href="/#samples" className="hover:text-[#ff014f]">Sample Captions</Link></li>
            <li><Link href="/#faq" className="hover:text-[#ff014f]">FAQ</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-black text-white">About</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/#about" className="hover:text-[#ff014f]">About CaptionBD</Link></li>
            <li><a href="https://masfiqul.me" target="_blank" rel="noreferrer" className="hover:text-[#ff014f]">Contact</a></li>
            <li><Link href="/saved" className="hover:text-[#ff014f]">Saved Captions</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-black text-white">Stay Connected</h3>
          <p className="mt-4 text-sm">Follow us for latest updates</p>
          <div className="mt-4 flex gap-3">
            {["f","▶","◎"].map((s)=>(<span key={s} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-sm font-black text-white">{s}</span>))}
          </div>
        </div>
        <div>
          <h3 className="font-black text-white">Subscribe to Newsletter</h3>
          <p className="mt-4 text-sm">Get useful tips &amp; updates.</p>
          <form action="https://masfiqul.me" className="mt-4 flex overflow-hidden rounded-full bg-white p-1">
            <input type="email" required placeholder="Your Email Address" className="min-w-0 flex-1 px-3 text-sm text-neutral-900 outline-none" />
            <button className="rounded-full bg-[#ff014f] px-4 py-2 text-sm font-bold text-white">Subscribe</button>
          </form>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-neutral-400 sm:px-6">
          <span>© {new Date().getFullYear()} CaptionBD. All rights reserved.</span>
          <span>Made with <span className="text-[#ff014f]">♥</span> in Bangladesh</span>
        </div>
      </div>
    </footer>
  );
}
