import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-950 text-neutral-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="text-lg font-extrabold text-white">
            Caption<span className="text-[#ff014f]">BD</span>
          </p>
          <p className="mt-2 text-sm leading-relaxed">
            Bangla, English ar Banglish sales caption — Bangladeshi f-commerce
            seller-der jonno banano. Free, fast, ar copy-paste ready.
          </p>
        </div>
        <div>
          <p className="font-bold text-white">Pages</p>
          <ul className="mt-2 space-y-1 text-sm">
            <li>
              <Link href="/generate" className="hover:text-white">
                Caption generator
              </Link>
            </li>
            <li>
              <Link href="/saved" className="hover:text-white">
                Saved captions
              </Link>
            </li>
            <li>
              <Link href="/#faq" className="hover:text-white">
                FAQ
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-white">Built by</p>
          <p className="mt-2 text-sm leading-relaxed">
            MD. Masfiqul Islam Rasib — Full-Stack Web Developer &amp; Digital
            Marketer, Khulna, Bangladesh.
          </p>
          <p className="mt-2 text-sm">
            <a
              href="https://masfiqul.me"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[#ff014f] hover:underline"
            >
              masfiqul.me
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-neutral-800 py-4 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} CaptionBD — Made for Bangladeshi online sellers.
      </div>
    </footer>
  );
}
