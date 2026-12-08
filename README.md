# The Isle Homes — website

Six-page marketing site for The Isle Homes Serviced Apartment, Enugu. Spec: `docs/PRD.md`; copy: `docs/CONTENT.md`; working rules: `CLAUDE.md`.

## Setup
```bash
pnpm install
cp .env.example .env.local   # fill in the keys (PRD §9)
pnpm dev
```

| Command | What it does |
| --- | --- |
| `pnpm dev` | Local dev server |
| `pnpm build && pnpm start` | Production build and server |
| `pnpm lint && pnpm typecheck` | ESLint (0 warnings) and TypeScript |
| `pnpm test:e2e` | Playwright against a production server (run `pnpm build` first) |
| `pnpm email` | React Email preview of the 4 templates on :3001 |

## Where things live
- **Copy, media, contact details:** `content/*.ts`. Empty contact values render a dashed "To be added" chip.
- **Photos/videos:** files live in `public/media`; register each in `content/media.ts` (dimensions, alt, caption), then run `pnpm og:photos` to refresh the share-card JPEGs in `assets/og`.
- **Motion:** `lib/gsap.ts` (plugin registration), `components/motion/PageMotion.tsx` (one GSAP context per page, primitives), scene components under `components/home|about|gallery|amenities`.
- **Forms:** `lib/schemas.ts` (shared zod), `app/actions/*.ts` (zod → honeypot → Turnstile → rate limit → team email → guest ack), `emails/*.tsx`.

## Behaviour without keys
- **Development:** Turnstile uses Cloudflare's always-pass test keys; emails are skipped and logged; rate limiting uses memory.
- **Production:** missing Turnstile or Resend keys fail closed (forms show an error) — set them before launch.

## Notes
- The date range picker is `react-day-picker`; its code loads on first hover/focus of the date fields.
- The contact Subject field is a custom WAI-ARIA select-only combobox (`components/ui/Select.tsx`).
- `/book` first-load JS is 185 KB gzip (budget 180); the remainder is react-hook-form.
- SEO: strategy, launch checklist and off-site playbook in `docs/SEO.md`; titles, FAQs and guides in `content/seo.ts`; logo files in `public/brand` (`docs/BRAND.md`).
