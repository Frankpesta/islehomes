# Isle Homes Website — Product Requirements Document

**Version:** 1.0 · **Date:** 7 Dec 2026 · **Owner:** Franklin (Pesta Tech)
**Build tool:** Claude Code · **Design reference:** [Isle Homes design prototype](https://claude.ai/artifact/9H17mFLhqo1v3YCYQKEJpk)

The goal is a six-page marketing site for The Isle Homes Serviced Apartment in Enugu. It has scroll-driven 3D motion and two forms (Contact and Book now) that email the team through Resend. The design prototype is the source of truth for layout, copy, colour and motion. This document says how to build it for production.

---

## 1. Summary

Isle Homes is a serviced 3-bedroom shortlet apartment in Enugu. It is 4 minutes from Akanu Ibiam International Airport and 10 minutes from the city centre. The site has to present a premium stay to executives, business travellers and leisure guests, and turn visits into booking requests and enquiries.

### Goals
1. Turn visits into booking requests and enquiries that reach the team's inbox within 60 seconds.
2. Look like a premium boutique property, with motion that feels crafted, not gimmicky.
3. Load fast on Nigerian mobile networks: LCP under 2.5 s on 4G and a smooth experience on mid- and low-end Android.

### Success metrics (first 90 days)
| Metric | Target |
| --- | --- |
| Book now page: visits → submitted requests | ≥ 8% |
| Form emails delivered to the team inbox | 100%, under 60 s |
| Lighthouse mobile (Perf / A11y / Best Practices / SEO) | ≥ 90 / 95 / 95 / 95 |
| Core Web Vitals (field) | LCP < 2.5 s · INP < 200 ms · CLS < 0.1 |

### In scope (v1)
- Six routes: Home, About us, Our Gallery, Amenities, Contact us, Book now
- GSAP ScrollTrigger 3D scenes, Lenis smooth scroll, preloader and page transitions
- Contact form and booking-request form, both sent with Resend (a team notification and a guest acknowledgement)
- Gallery of photos and videos with filters and a lightbox
- Google Maps embed, SEO metadata, Open Graph images, sitemap, robots, analytics events

### Out of scope (v1)
- Online payment, live availability calendar, channel-manager sync (Airbnb / Booking.com)
- User accounts, admin dashboard, CMS (content lives in typed `content/*.ts` files; a Sanity CMS is a v2 candidate)
- Multi-language

---

## 2. Users and key journeys

| Audience | What they look for | Primary journey |
| --- | --- | --- |
| Executives and business travellers | Distance to the airport, Wi-Fi, 24/7 power, meeting facilities, security | Home → Amenities → Book now (purpose = Business, airport pickup on) |
| Leisure guests, couples, urban singles | Photos, video, the look of the space, garden, views | Home → Our Gallery → Book now |
| Corporate bookers and long stays | Kitchen and living space, extended stays, a person to talk to | About us → Contact us (subject = Business / corporate stay) |

Every page has two ways into **Book now**: the persistent button in the navigation bar and the closing call to action on the page.

---

## 3. Tech stack

| Layer | Choice | Notes |
| --- | --- | --- |
| Framework | Next.js 15 (App Router), React 19, TypeScript strict | Every page statically generated; forms posted through Server Actions |
| Styling | Tailwind CSS v4 + CSS variables for tokens | shadcn/ui only for Dialog, Select, Popover, Calendar |
| Motion | `gsap` 3.12+ with ScrollTrigger, `@gsap/react` (`useGSAP`), `lenis` | Motion lives in client components; one GSAP context per page |
| Forms | `react-hook-form` + `zod` | The same zod schema validates on the client and the server |
| Email | `resend` + `@react-email/components` | Four templates: two per form |
| Anti-spam | Cloudflare Turnstile + honeypot field + Upstash rate limit | 5 submits per IP per 10 minutes |
| Media | `next/image` (AVIF/WebP); video on Vercel Blob or Cloudinary | MP4 (H.264) + WebM, each with a poster |
| Maps | Google Maps Embed API iframe, loaded lazily | Static placeholder until it scrolls into view |
| Analytics | Vercel Analytics + GA4 | Events: `cta_book_click`, `book_submit`, `contact_submit`, `gallery_open`, `gallery_filter`, `video_play` |
| Quality | ESLint, Prettier, Playwright smoke tests, Lighthouse CI | Run in GitHub Actions on every PR |
| Hosting | Vercel | Preview deploys on PRs; production on `main` |

### Folder structure
```
isle-homes/
  app/
    layout.tsx               # fonts, <Nav/>, <Footer/>, <SmoothScroll/>, <PageTransition/>, <Preloader/>
    page.tsx                 # Home
    about/page.tsx
    gallery/page.tsx
    amenities/page.tsx
    contact/page.tsx
    book/page.tsx
    actions/contact.ts       # 'use server' → zod → turnstile → rate limit → Resend
    actions/booking.ts
    sitemap.ts  robots.ts  opengraph-image.tsx  not-found.tsx
  components/
    motion/     SplitHeading.tsx  WordReveal.tsx  Reveal.tsx  Counter.tsx  Parallax.tsx  MaskReveal.tsx
    home/       Hero.tsx  RoomDeck.tsx  ServicesScroller.tsx  TourVideo.tsx  LocationStats.tsx  BookCta.tsx
    about/      AboutHero.tsx  Story.tsx  DepthTrio.tsx  StayTypes.tsx  ClosingQuote.tsx
    gallery/    Tunnel.tsx  GalleryGrid.tsx  GalleryFilters.tsx  Lightbox.tsx
    amenities/  AmenityRing.tsx  AmenityList.tsx  icons.tsx
    contact/    ContactInfo.tsx  ContactForm.tsx  MapEmbed.tsx
    book/       BookingForm.tsx  BookingSummary.tsx  GuestStepper.tsx
    layout/     Nav.tsx  MobileMenu.tsx  Footer.tsx  Preloader.tsx  PageTransition.tsx  SmoothScroll.tsx
    ui/         Button.tsx  Label.tsx  Field.tsx  Tbd.tsx
  content/      site.ts  home.ts  about.ts  amenities.ts  gallery.ts  contact.ts
  emails/       ContactNotification.tsx  ContactAck.tsx  BookingNotification.tsx  BookingAck.tsx
  lib/          gsap.ts  schemas.ts  rate-limit.ts  turnstile.ts  dates.ts  analytics.ts
  public/media/ (photos, posters, og image)
  tests/        smoke.spec.ts  forms.spec.ts
```

All copy and media lists live in `content/*.ts`. Swapping in real photos, videos and contact details never touches components.

---

## 4. Design system

**Concept:** an arrival. You come in from a deep lagoon green to warm, lit living spaces. Lagoon is the dominant colour, warm stone white is the ground, and coral is the one accent. Sections are full-width bands that alternate light and lagoon.

### Colour tokens
| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--bg` | `#F5F3EF` | `#0B1416` | Page ground |
| `--ink` | `#10201F` | `#ECE8E1` | Body text |
| `--muted` | `#566463` | `#9EAAA8` | Secondary text |
| `--line` | `#DCD7CE` | `#22302F` | Rules, input borders |
| `--card` | `#FFFFFF` | `#122022` | Cards, forms |
| `--lagoon` | `#0E2C30` | same | Dark bands, nav pill, preloader, page curtain |
| `--lagoon-2` | `#123A3F` | same | Raised surfaces on lagoon |
| `--sand` | `#D9CCB7` | same | Labels on dark, map details |
| `--coral` | `#FF6A3D` | same | Buttons, labels, active states. Never body text on light. |
| `--footer` | `#0A2124` | same | Footer band |

The site follows `prefers-color-scheme`. Dark mode swaps only the light tokens; lagoon bands stay as they are.

### Typography
- **Display:** Fraunces (variable, opsz 9–144), weight 300. Italic is allowed for one word per heading at most.
- **Text:** Manrope 400 / 500 / 600 / 700.
- Load both with `next/font/google` (`display: swap`, subset latin).
- **Scale:**
  - Hero: `clamp(48px, 8.4vw, 128px)`, line-height 0.98
  - Page titles: `clamp(46px, 8vw, 120px)`
  - h2: `clamp(34px, 5vw, 60px)`
  - Card titles: 22–42 px
  - Body: 16–18 px, line-height 1.6
  - Labels: 14 px / 600 with a 22 px leading rule
  - Minimum text size: 13 px
- Headings use `text-wrap: balance`, and body lines stay under 70 characters.

### Shape and spacing
- Radius: 28 px for large media, 22–24 px for cards and forms, 12 px for inputs, pills for buttons and the nav.
- Content max width is 1240 px with side padding of `max(5vw, 18px)`. Band padding is `clamp(64px, 9vw, 140px)`.
- Touch targets are at least 44 px. Inputs are 50 px high with 16 px text, so iOS doesn't zoom.
- Focus: a 2 px coral outline with a 3 px offset on every interactive element.

### Core components
- **Nav pill:** fixed with a 14 px inset, lagoon at 72% opacity plus a 14 px backdrop blur. It holds the logo, five links with an active state and a coral "Book now" button. Below 980 px, a burger opens a full-screen lagoon menu with a circular clip-path reveal and staggered 3D link entrance. Esc closes the menu, focus is trapped inside it, and body scroll is locked while it is open.
- **Buttons:** primary (coral fill, dark text) and ghost (1 px inset outline). Hover lifts the button 2 px.
- **Section label:** coral 14 / 600 with a leading rule.
- **Stat:** a large Fraunces numeral, counted up on enter, with a caption.
- **`<Tbd/>` chip:** a dashed outline that marks content still to be supplied (phone, email, address). It renders only in non-production builds, or wherever a value is missing.
- **Form controls:** Field (label, input, inline error), guest stepper, segmented control, toggle card.

### Logo
For now the mark is a placeholder: a circle with a house outline over a wave, set beside "Isle Homes" in Fraunces. Swap in the real logo SVG when the client supplies it.

---

## 5. Page requirements

> The copy below is the client's. Use it as written; only light fixes (spelling, "En-Suite") are allowed. The full text is in `CONTENT.md`.

### 5.1 Home `/`
| # | Section | Content | Behaviour |
| --- | --- | --- | --- |
| 1 | Hero | Full-bleed looping video (muted, `playsInline`, poster). Label "Serviced apartment · Enugu". H1 "Experience *Luxury* Living". Sub: "Unparalleled City Villa experience…" Chips: 3 bedrooms · 24/7 power · Concierge. CTA "Book now". | Clip-path "porthole" opens to full screen; headline words rise in 3D; on scroll the video tilts back (rotateX) and scales down |
| 2 | Intro | Label "Welcome to The Isle Homes". H2 "Comfort and luxury, above the skyline". Paragraph from the client's Home description. Ghost CTA "Our story" → About | The paragraph lights up word by word as you scroll |
| 3 | Room deck | Three cards: Spacious bedrooms with elegant interiors · Fully equipped kitchen with modern appliances · Sophisticated living areas with premium furnishings. Each has an image, a number, a title, one line and a CTA | Pinned 3D card stack: each new card rises while the one before tips back and darkens |
| 4 | Services | Dark band. H2 "Relish the finer things in life". Panels: Complimentary Wi-Fi & 24/7 support · Security · Concierge services · Stunning skyline views | Desktop: pinned horizontal scroll, with each panel's image turning on rotateY as it crosses the screen. Mobile: native scroll-snap carousel |
| 5 | Tour | H2 "Step inside before you arrive". Walkthrough video. Stats: 4 min to airport · 10 min to city centre · 24 hour power, support and security | The video frame swings up from rotateX 28° to flat; numbers count up |
| 6 | Book CTA | Dark band. "Book now and indulge in a truly unforgettable experience!" Button "Check availability" → /book | Concentric rings scale with scroll |

### 5.2 About us `/about`
| # | Section | Content | Behaviour |
| --- | --- | --- | --- |
| 1 | Header | Label "About us". H1 "The ultimate retreat at The Isle Homes". Short sub + CTA | Split heading reveal |
| 2 | Wide image | Main living room photo | Clip-path mask opens on scroll, image parallax inside |
| 3 | Story | Paragraph 1 as a large lead (word reveal); paragraph 2 split into two body paragraphs. Stats: 3 bedrooms · 4 min airport · 10 min city | Counters |
| 4 | Depth trio | Three photos (bedroom, dining, kitchen) | The outer images rotate in from ±35° on Y and the centre one comes forward on Z |
| 5 | Stay types | Dark band. H2 "Unwind in a spacious, well-equipped apartment". Two cards: *For extended stays* (living room and full kitchen), *For business travelers* (meeting facilities, support services) | Fade-up |
| 6 | Closing | Quote: "At The Isle Homes, style meets comfort…" plus the final paragraph and a CTA "Book with us today" | Word reveal |

### 5.3 Our Gallery `/gallery`
| # | Section | Behaviour |
| --- | --- | --- |
| 1 | 3D tunnel intro | Pinned for about 320% of the viewport. Twelve photos fly from z −3200 towards the camera at fixed x/y offsets while the title "Our Gallery" fades back. On mobile, use 6 images and a shorter pin (200%). |
| 2 | Filters | Pill buttons: All · Living · Bedrooms · Kitchen · Outdoor · Video (`aria-pressed`). The filter re-animates the grid. The active filter is stored in `?filter=` so it can be shared. |
| 3 | Masonry grid | CSS columns (3 → 2 → 1). Video tiles show a play badge and preview on hover (desktop only). Items batch in with rotateX −35° → 0. |
| 4 | Lightbox | Full-screen dialog with prev/next buttons, ← → Esc keys, swipe on touch, focus trap and caption. Videos play with controls. Smooth scroll is paused while it's open. |

The gallery data is `content/gallery.ts`: `{ id, type: 'image'|'video', src, poster?, alt, category, width, height }[]`. Supply `width` and `height` so the grid never shifts layout.

### 5.4 Amenities `/amenities`
| # | Section | Behaviour |
| --- | --- | --- |
| 1 | Header | H1 "Everything you need, thoughtfully included". Sub mentions the nine amenities. |
| 2 | 3D amenity ring | Dark band, pinned for about 9 × 55% of the viewport. Nine image cards sit on a cylinder (`rotateY(i·40°) translateZ(R)`, with `R = (w/2)/tan(π/9) + 28`). Scroll turns the ring. The left column shows the active number, title and description, with a progress dot row. On mobile the ring is smaller (150 px cards) and the copy sits above it. |
| 3 | List | A 3 → 2 → 1 grid of all nine amenities, each with a line icon, title and the full description. Airport pickup carries an "Extra fee" badge. |

The nine amenities, in order: Smart TVs · Fully Equipped Kitchen · Complimentary Wireless Broadband Internet Access · 24/7 Power Supply · En-Suite Bathrooms · Security · Airport Pickup on Demand (extra fee) · Outdoor Garden · Intercom Telephone.

### 5.5 Contact us `/contact`
| # | Section | Content |
| --- | --- | --- |
| 1 | Header | H1 "Connect with Us" |
| 2 | Copy + info | The client's two paragraphs. Info cards: Phone (`tel:` link), Email (`mailto:` link), Address. Values come from `content/site.ts` and show as `<Tbd/>` until supplied. Add a WhatsApp link once the number is confirmed. |
| 3 | Form | Full name*, Email*, Phone, Subject (Booking enquiry / Business or corporate stay / Airport pickup / Something else), Message* (10–1200 characters), hidden honeypot, Turnstile. Button "Send message". |
| 4 | Map | Google Maps embed of the exact address (it falls back to a search for "Akanu Ibiam International Airport" until the address is set). Lazy-loaded, rounded 28 px, with an "Open in Google Maps" button. |

### 5.6 Book now `/book`
Two columns: the form on the left and a sticky summary card on the right. On mobile the summary goes on top and stops being sticky.

**Form fields**
| Field | Type | Rules |
| --- | --- | --- |
| Check-in* | Date | Today or later (Africa/Lagos) |
| Check-out* | Date | After check-in; at most 90 nights |
| Guests* | Stepper | 1–6, default 2 (confirm the maximum occupancy with the client) |
| Purpose of stay | Segmented | Leisure / Business |
| Airport pickup | Toggle | Shows "Flight number and arrival time" when on. Labelled "extra fee". |
| Full name* | Text | 2–80 characters |
| Email* | Email | Valid format |
| Phone* | Tel | 7–15 digits; `+234` hint |
| Special requests | Textarea | Up to 800 characters |
| Honeypot + Turnstile | Hidden | Spam protection |

**Summary card:** apartment photo, "The Isle Homes · 3-bedroom apartment", check-in, check-out, nights, guests and airport pickup. Note: "Rate and availability are confirmed by our team. No payment is taken on this form."

**On success:** the form is replaced in place by a confirmation ("Booking request received", a recap of nights, dates and guests, and the line "We'll confirm availability and your rate by email"), a "Start a new request" button, and a scroll to the top. The page also reads `?checkin=&checkout=&guests=` so other CTAs can prefill the form later.

### 5.7 Global
- **Preloader** (first visit per session only): lagoon panel, "Isle Homes" rises, then the panel slides up. Total time is 1.6 s or less. It is skipped under reduced motion.
- **Page transition:** a lagoon curtain covers the screen (scaleY from the bottom), the route changes, then the curtain uncovers from the top. Build it with a client `TransitionLink` that intercepts internal links, or with the View Transitions API in a GSAP fallback. Scroll position resets to the top on each new page.
- **Footer:** a giant "Isle Homes" wordmark, a one-line description with "Book now", Explore links, Reach us (phone, email, Enugu) and © year.
- **404 page** in the same style, with links to Home and Book now.

---

## 6. Motion specification

### Setup
- `lib/gsap.ts` registers `ScrollTrigger` once on the client and exports `gsap`.
- `<SmoothScroll/>` creates one Lenis instance (`lerp: 0.09`), runs `lenis.on('scroll', ScrollTrigger.update)` and `gsap.ticker.add(t => lenis.raf(t*1000))`, and sets `gsap.ticker.lagSmoothing(0)`. It exposes `stop/start` through context (for the lightbox and mobile menu) and calls `scrollTo(0, {immediate:true})` on route change.
- Every animated component uses `useGSAP(() => {...}, { scope: ref })` so its timelines and triggers are reverted on unmount.
- Responsive variants use `gsap.matchMedia()`. Reduced motion is handled once: `(prefers-reduced-motion: reduce)` gives static, fully visible content with no pins and no Lenis.
- After fonts and images load, call `ScrollTrigger.refresh()`. Heavy media gets width and height up front so trigger positions are correct.

### Reusable primitives
| Primitive | Spec |
| --- | --- |
| `SplitHeading` | Splits words (or uses GSAP SplitText if licensed). Each word sits in an `overflow:hidden` wrapper and goes `yPercent 115 → 0`, `rotateX -80 → 0`, stagger 0.05, 1.1 s `expo.out`, starting at `top 88%`. Keeps the real text for screen readers (`aria-label` on the heading, `aria-hidden` on the spans). |
| `WordReveal` | Word opacity goes 0.14 → 1, scrubbed from `top 80%` to `bottom 45%`. |
| `Reveal` | `ScrollTrigger.batch`: y 50 → 0, opacity, rotateX −12 → 0, stagger 0.08, once. |
| `Counter` | 0 → value over 1.6 s `power2.out` on enter. |
| `MaskReveal` | Clip-path `inset(30% 8% 0 8% round 28px)` → `inset(0 round 28px)`, scrubbed. |
| `Parallax` | Inner image `yPercent -12 → 0`, scrubbed; the image is 120% of its frame. |

### Signature 3D scenes
| Scene | Trigger and pin | Animation |
| --- | --- | --- |
| Hero porthole | Plays on load | Clip-path `inset(22% 34% round 400px)` → full screen, 1.7 s `expo.inOut`. Scroll: `scale .88, rotateX 16°, radius 32, yPercent 6`, scrubbed over the hero. The copy fades and rises. |
| Room deck | Pin `top top`, end `+= cards × 90%`, scrub 1 | Card i+1: `yPercent 115 → 0, rotateX -30 → 0`. Card i at the same time: `scale .86, rotateX 18, z -200, brightness .55`. Perspective 1600 px. |
| Services scroller | Desktop only. Pin, scroll distance = track width − viewport | The track moves on x; each image goes `rotateY [-32, 0, 32]`, `scale [.86, 1, .86]` through `containerAnimation`. |
| Tour tilt | `top 95%` → `top 30%`, scrub | `rotateX 28 → 0, scale .82 → 1, opacity .4 → 1` |
| About depth trio | Scrub across the section | Outer images `rotateY ±35 → 0, z -200 → 0`, offset on y; centre image `z -300 → 0, scale .85 → 1` |
| Gallery tunnel | Pin `+=320%`, scrub 1 | Each image: keyframes `z -3200 → -900` (fade in) → `700` (fade out), staggered 0.32. Perspective 900 px. |
| Amenity ring | Pin `+= 9 × 55%`, scrub 1 | Ring `rotateY 0 → -320°` with `rotateX -6°`; `onUpdate` sets the active amenity and cross-fades the copy. R is recomputed on `refreshInit`. |
| Menu and curtain | Click | Menu: circular clip-path, with links staggering `rotateX -60 → 0`. Curtain: `scaleY 0 → 1` from the bottom (0.55 s `expo.in`), then `1 → 0` from the top (0.7 s `expo.out`). |

### Performance rules for motion
- Animate only `transform`, `opacity`, `clip-path` and `filter` (filter only on the deck).
- Set `will-change` only on pinned elements, and clear it after.
- Tunnel images are under 120 KB each. Videos outside the viewport are paused with an IntersectionObserver.
- On devices with `hardwareConcurrency <= 4` or `saveData`, use the lighter variants: shorter pins, 6 tunnel images and no hover video previews.
- No animation may hide content needed to use the page. If JS fails, everything still renders visibly (start states are set in JS, not CSS).

---

## 7. Forms and email (Resend)

### Flow

```
Client form (RHF + zod)
  → Server Action (actions/contact.ts | actions/booking.ts)
      1. Parse FormData with the shared zod schema → field errors returned on failure
      2. Reject if honeypot field is filled (return fake success)
      3. Verify Cloudflare Turnstile token (server-side siteverify)
      4. Rate limit by IP (Upstash: 5 / 10 min) → friendly error
      5. resend.emails.send() → team notification (reply_to = guest email)
      6. resend.emails.send() → guest acknowledgement
      7. Return { ok: true, ref } → UI shows success state
```

- **Reference ID:** `IH-YYMMDD-XXXX` (4 random base32 characters). It goes in both email subjects and on the success screen.
- **Idempotency:** pass the reference as the Resend `idempotency_key` / headers so a double-click never sends twice. Also disable the submit button while a request is pending.
- **Failure handling:** if the team email fails, return an error and keep the user's input in the form. If only the acknowledgement fails, still show success to the guest and log the error.
- **Logging:** log the result, reference and Resend ID server-side with `console.error` / Vercel logs. Never log message bodies or phone numbers.

### Schemas (`lib/schemas.ts`)
```ts
export const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email(),
  phone: z.string().trim().regex(/^[+\d\s()-]{7,20}$/).optional().or(z.literal('')),
  subject: z.enum(['Booking enquiry','Business / corporate stay','Airport pickup','Something else']),
  message: z.string().trim().min(10).max(1200),
  company: z.string().max(0).optional(),          // honeypot
  turnstileToken: z.string().min(1),
});

export const bookingSchema = z.object({
  checkIn: z.string().date(), checkOut: z.string().date(),
  guests: z.coerce.number().int().min(1).max(6),
  purpose: z.enum(['Leisure','Business']),
  airportPickup: z.coerce.boolean(),
  flightDetails: z.string().max(120).optional(),
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email(),
  phone: z.string().trim().regex(/^[+\d\s()-]{7,20}$/),
  notes: z.string().max(800).optional(),
  company: z.string().max(0).optional(),
  turnstileToken: z.string().min(1),
}).refine(d => d.checkOut > d.checkIn, { path:['checkOut'], message:'Check-out must be after check-in' })
  .refine(d => d.checkIn >= todayInLagos(), { path:['checkIn'], message:'Choose today or later' })
  .refine(d => nights(d.checkIn, d.checkOut) <= 90, { path:['checkOut'], message:'Maximum 90 nights online' });
```
Date maths uses plain `YYYY-MM-DD` strings and the `Africa/Lagos` timezone (`lib/dates.ts`). Never use `toISOString()` to get "today".

### Emails
| Template | To | From | Subject | Content |
| --- | --- | --- | --- | --- |
| ContactNotification | `CONTACT_TO_EMAIL` | `Isle Homes Website <hello@{domain}>` | `New enquiry · {subject} · {name} · {ref}` | Every field in a table, `reply_to` = the guest, timestamp in Lagos time |
| ContactAck | Guest | Same | `We've received your message · Isle Homes` | Thank-you, reference, a copy of their message, the phone/WhatsApp line |
| BookingNotification | `BOOKINGS_TO_EMAIL` | Same | `Booking request · {checkIn}–{checkOut} · {guests} guests · {ref}` | Stay details, nights, pickup and flight, purpose, guest details, notes; quick-reply mailto buttons |
| BookingAck | Guest | Same | `Your booking request · {ref}` | Recap of the stay, "We'll confirm availability and your rate shortly", "no payment taken", contact details |

- Build the emails with React Email: the lagoon header with the logo, Fraunces headings (falling back to Georgia) and Manrope (falling back to Arial). Include a plain-text version of each.
- Verify the sending domain in Resend with SPF, DKIM and DMARC. Use a `send.` subdomain if the root domain already has mail records.
- Preview the templates locally with `email dev`.

---

## 8. Media, SEO, performance, accessibility

### Media pipeline
- Photos are 2400 px long-edge masters in `public/media`, served through `next/image` with `sizes` and AVIF/WebP. Give hero and LCP images `priority` and `fetchPriority="high"`.
- The hero video is 1280×720 and 12–16 s, H.264 CRF 26 plus WebM, under 2 MB, with a poster. Serve a 720×1280 portrait cut on mobile with `<source media>`. It is muted, loops, uses `playsInline` and preloads only metadata.
- The walkthrough video can be longer (with a "Play with sound" button). Host it on Blob or Cloudinary, not in the repo, if it is over 8 MB.
- Every image needs real alt text, held in content files.
- All photos and video are the property's own shoot (`public/media`).

### SEO
- Per-page `metadata`: a unique title ("{Page} · The Isle Homes Enugu"), a 150–160 character description, canonical URL and Open Graph/Twitter images (generated with `opengraph-image.tsx`).
- JSON-LD on Home: `LodgingBusiness` / `Apartment` with name, address, geo, telephone, amenityFeature (all nine), checkinTime and checkoutTime (still to confirm) and image.
- `sitemap.ts`, `robots.ts`, real `<h1>` on every page, `lang="en-NG"`.
- Target keywords: "shortlet apartment Enugu", "serviced apartment near Enugu airport", "3 bedroom shortlet Enugu".

### Performance budgets
| Budget | Limit |
| --- | --- |
| JS on first load (Home) | ≤ 180 KB gzip, GSAP + Lenis included |
| LCP element | Hero poster image ≤ 120 KB |
| Total page weight on first view (mobile) | ≤ 1.8 MB, video included |
| Fonts | 2 families, variable, preloaded, `display: swap` |

### Accessibility (WCAG 2.2 AA)
- Text contrast is at least 4.5:1. Coral is not used for small body text on light backgrounds.
- Keyboard: visible focus everywhere; lightbox and mobile menu trap focus and close on Esc; skip-to-content link.
- Animated headings keep their full accessible text. Pinned scenes never trap the keyboard.
- `prefers-reduced-motion`: no pins, no Lenis, no autoplaying video (show the posters), content shown statically.
- Forms: each input has a `<label>`; errors are linked with `aria-describedby` and set `aria-invalid`; the success state is announced with `aria-live="polite"`.

---

## 9. Environment, deployment, QA

### Environment variables
| Name | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key (server only) |
| `RESEND_FROM_EMAIL` | e.g. `Isle Homes <hello@send.isle-homes.com>` |
| `CONTACT_TO_EMAIL` | Where contact enquiries go |
| `BOOKINGS_TO_EMAIL` | Where booking requests go (can be the same address) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | Spam protection |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | Rate limiting |
| `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY` | Maps embed |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap |
| `NEXT_PUBLIC_GA_ID` | GA4 (optional) |

Commit a `.env.example` with every key empty.

### Deployment
- GitHub repo → Vercel. PRs get preview URLs; `main` deploys to production.
- Lighthouse CI fails the PR if any score falls below budget. Playwright smoke tests run against the preview deploy.
- Point the domain at Vercel and verify the Resend domain before launch.

### QA checklist
- [ ] All six routes render with the right copy, titles and meta
- [ ] Each 3D scene runs smoothly (≥ 55 fps) on a mid-range Android (e.g. Tecno or Infinix) and an iPhone 12 or newer
- [ ] Reduced motion: no pins, everything visible, forms work
- [ ] Resizing between desktop and mobile never breaks the pins (`invalidateOnRefresh`)
- [ ] Contact form: validation, honeypot, Turnstile, rate limit, team email + acknowledgement received with the right reply-to
- [ ] Booking form: date rules, nights count, guest limits, pickup → flight field, both emails received, reference matches
- [ ] Lightbox: keyboard, swipe, focus return, videos stop on close
- [ ] Navigation: active states, mobile menu, the transition curtain, back/forward buttons work
- [ ] Lighthouse mobile ≥ 90/95/95/95 on Home, Gallery and Book now
- [ ] axe: zero serious violations
- [ ] 404 page, sitemap.xml, robots.txt, OG image preview (WhatsApp, X, LinkedIn)

---

## 10. Milestones

| # | Milestone | Output | Rough effort |
| --- | --- | --- | --- |
| M1 | Foundation | Next.js scaffold, tokens, fonts, Nav, Footer, MobileMenu, content files, routes with static copy | 0.5 day |
| M2 | Motion core | `lib/gsap`, SmoothScroll, PageTransition, Preloader, motion primitives | 0.5 day |
| M3 | Home | Hero, RoomDeck, ServicesScroller, Tour, Stats, CTA | 1 day |
| M4 | About + Amenities | Depth trio, AmenityRing, AmenityList, icons | 1 day |
| M5 | Gallery | Tunnel, filters, grid, lightbox | 1 day |
| M6 | Forms + email | Schemas, Server Actions, Turnstile, rate limit, 4 React Email templates, Contact + Book pages | 1 day |
| M7 | Polish + launch | SEO, JSON-LD, OG, a11y pass, perf pass, Playwright + Lighthouse CI, real media swap, domain + Resend DNS | 1 day |

Each milestone ends with a Vercel preview link for review.

---

## 11. Open questions and content still needed

- [ ] Phone number, email address, street address (and WhatsApp number?)
- [ ] Which inbox(es) receive contact enquiries and booking requests
- [ ] Domain name and whether DNS is ours to change (needed for Resend verification)
- [ ] Logo files (SVG) and any brand colours to keep
- [x] The property's own photos and video (23 photos and a tour video)
- [ ] Maximum occupancy (guest limit), check-in and check-out times, minimum stay
- [ ] Whether to show nightly rates publicly or keep "rate confirmed by email"
- [ ] Airport pickup fee: show an amount or keep "extra fee"
- [ ] Meeting facilities: details or photos to show on About
- [ ] Is it one apartment, or several units ("our apartments")? If several, the booking form needs a unit selector.
- [ ] Social links (Instagram, TikTok) and reviews to feature (only real reviews; never invent them)
