# CaptionBD — AI Bangla Caption Generator

Generate **Bangla, English and Banglish sales captions, price posts and hashtags** for Bangladeshi f-commerce sellers — in seconds, with no sign-up.

Built for Facebook page sellers who post products every day and need copy that sounds natural, sells hard, and is ready to paste.

<!-- Screenshots: add landing page + generator screenshots here after first deploy -->

## Features

- **3 languages** — Bangla (Bengali script), English, and Banglish (Roman Bangla)
- **3 caption styles per generation** — hook-first, offer-first, and story style
- **Category-aware templates** — fashion, electronics, cosmetics, food, gadgets, home & living
- **Tone control** — friendly, premium, or urgent (limited-stock)
- **Price post generator** — price, discount %, delivery charges and Cash on Delivery lines included
- **Hashtag sets** per category, character counts, one-click copy
- **Saved captions** — keep your best captions in the browser and reuse them
- **Works offline** — the built-in template engine needs no API key
- **Optional AI mode** — set `OPENROUTER_API_KEY` and the `/api/generate` route produces AI-written captions, falling back to templates automatically

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- Vitest for unit tests
- GitHub Actions CI (lint, typecheck, test, build)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Optional AI mode

Copy `.env.example` to `.env.local` and set:

```bash
OPENROUTER_API_KEY=your_key_here
OPENROUTER_MODEL=nvidia/nemotron-3.5-lightning:free
```

Without a key, the app uses its template engine and works fully offline.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm test` | Vitest unit tests |
| `npm run check` | Lint + typecheck + tests |

## Project structure

```
app/            Routes: landing, /generate, /saved, /api/generate, sitemap, robots
components/     Header, Footer, GeneratorForm, CaptionCard, CopyButton, SavedList
lib/            generator.ts (template engine), types.ts, storage.ts, tests
```

## Roadmap

- [ ] Product photo → caption (vision AI)
- [ ] More categories (jewellery, kids, sports) and seasonal templates (Eid, Puja, winter)
- [ ] One-click WhatsApp share format
- [ ] Caption history with search
- [ ] Bangla voice-to-caption for sellers who prefer speaking

## Author

**MD. Masfiqul Islam Rasib** — Full-Stack Web Developer & Digital Marketer, Khulna, Bangladesh.
[masfiqul.me](https://masfiqul.me) · [GitHub](https://github.com/Masfiqul01)

## License

MIT
