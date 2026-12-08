# CLAUDE.md — Isle Homes website

Instructions for Claude Code working in this repo. Read `docs/PRD.md` first. All copy is in `docs/CONTENT.md`.

## What we're building
A six-page marketing site for The Isle Homes Serviced Apartment in Enugu: Home, About us, Our Gallery, Amenities, Contact us and Book now. It has GSAP ScrollTrigger 3D scroll scenes and Lenis smooth scrolling. The Contact and Book now forms send email through Resend.
Visual reference: https://claude.ai/artifact/9H17mFLhqo1v3YCYQKEJpk. Match its layout, tokens, copy and motion.

## Stack (don't swap without asking)
Next.js 15 App Router · React 19 · TypeScript strict · Tailwind v4 · gsap + ScrollTrigger + @gsap/react · lenis · react-hook-form + zod · resend + @react-email/components · Cloudflare Turnstile · Upstash ratelimit · Vercel.

## Commands
```bash
pnpm dev            # local dev
pnpm build && pnpm start
pnpm lint && pnpm typecheck
pnpm test:e2e       # Playwright
pnpm email          # React Email preview (email dev --dir emails)
```

## Rules
1. **Content lives in `content/*.ts`.** Never hard-code copy, image paths or contact details in components. Missing values render `<Tbd/>`.
2. **Use the client's copy as written** (see CONTENT.md). Only fix obvious typos ("En-Suit" → "En-Suite"). Don't invent prices, reviews, testimonials or facts.
3. **Motion:**
   - Use `useGSAP` with `scope` in every animated client component.
   - Register plugins only in `lib/gsap.ts`.
   - Use `gsap.matchMedia()` for desktop, mobile and reduced-motion variants.
   - Animate only transform, opacity and clip-path.
   - Start states are set in JS, so content stays visible without JS.
   - Under reduced motion there are no pins and no Lenis.
4. **Server Actions** do all form handling, in this order: zod → honeypot → Turnstile → rate limit → Resend (team email first, then the guest acknowledgement). Return `{ ok, ref } | { ok:false, fieldErrors | error }`. Never expose `RESEND_API_KEY` to the client.
5. **Dates:** plain `YYYY-MM-DD` strings in the Africa/Lagos timezone through `lib/dates.ts`. Never use `toISOString()` for "today".
6. **Accessibility:**
   - Every input has a label; errors use `aria-describedby`.
   - The lightbox and menu trap focus and close on Esc.
   - Split headings keep their accessible text.
   - Touch targets are at least 44 px; inputs use 16 px text.
7. **Performance:**
   - `next/image` with width and height everywhere; the hero poster loads with `priority`.
   - Videos are muted, `playsInline`, preload metadata only, and pause when off-screen.
   - First-load JS ≤ 180 KB gzip.
8. Every milestone ends green on `pnpm lint`, `pnpm typecheck`, `pnpm build` and the Playwright smoke test.

## Build order (one PR per milestone)
M1 Foundation → M2 Motion core → M3 Home → M4 About + Amenities → M5 Gallery → M6 Forms + Resend → M7 Polish, SEO, tests, launch. The PRD (§10) has what each milestone covers.

## Kick-off prompts
- **M1:** "Scaffold the Next.js 15 project from docs/PRD.md §3. Add design tokens from §4 as CSS variables and in the Tailwind theme, Fraunces + Manrope through next/font, Nav (with MobileMenu), Footer, and the six routes. All copy comes from content/*.ts, filled from docs/CONTENT.md."
- **M2:** "Build lib/gsap.ts, SmoothScroll (Lenis + ScrollTrigger sync), PageTransition (lagoon curtain), Preloader, and the motion primitives in PRD §6. Add reduced-motion handling."
- **M3:** "Build the Home page sections in PRD §5.1 with the 3D scenes in §6: hero porthole, pinned room deck, horizontal services scroller with containerAnimation, tour tilt, counters, CTA."
- **M4:** "Build About (§5.2) including the depth trio, and Amenities (§5.4) with the pinned 3D AmenityRing (cylinder radius recomputed on refreshInit) and the full AmenityList with line icons."
- **M5:** "Build the Gallery (§5.3): the pinned 3D tunnel, filters synced to ?filter=, a masonry grid with no CLS, and an accessible Lightbox with keyboard and swipe."
- **M6:** "Implement the forms (§5.5, §5.6, §7): shared zod schemas, Server Actions, Turnstile, Upstash rate limiting, 4 React Email templates, reference IDs, and success states. Add .env.example."
- **M7:** "Add SEO from §8 (metadata, OG images, JSON-LD LodgingBusiness, sitemap, robots), Lighthouse CI and Playwright tests, then work through the QA checklist in §9."

## Environment
Copy `.env.example` → `.env.local`. The keys are listed in PRD §9.
