# SEO plan — The Isle Homes, Enugu

Goal: be the result people find when they search for a place to stay in Enugu — "serviced apartment Enugu", "shortlet Enugu", "apartments in Enugu", "where to stay in Enugu", "apartment near Enugu airport" — with the apartment's photos showing in Google Images, the map pack and link previews.

## 1. Reality check

- **Nobody can guarantee position 1.** Google decides. What we control is (a) a technically perfect, fast, content-rich site — done in code — and (b) the off-site signals below, which for *local* searches matter as much as the site.
- **Who ranks today.** Searches like "serviced apartment Enugu shortlet" are dominated by travel platforms (Expedia, Trip.com, Vrbo, Travelocity, Hotels.com) with listings titled "Shortlet / Serviced Apartment Enugu". "Hotels near Akanu Ibiam Airport" is its own high-demand query. A single-property site beats them on its **brand** ("Isle Homes Enugu"), in the **Google Maps/local pack** (via the Business Profile), and on **specific long-tail queries** ("3 bedroom serviced apartment near Enugu airport"). On the broad head terms, the winning move is to **be listed on those platforms too**, linking back here.
- **"Real estate in Enugu"** (buying, selling, long-term renting) is a different search intent. A short-stay apartment cannot rank for it and should not try. We target the accommodation side: *shortlet, serviced apartment, furnished apartment, where to stay*.
- **Photos.** Google Images ranks *original* photos. The site uses the property's own shoot (23 photos and a tour video in `public/media`), so Google can rank them for this property. Keep file names, `alt` and `caption` descriptive.

## 2. Keyword map (one intent per page)

| Page | Primary intent | Supporting terms |
| --- | --- | --- |
| `/` | serviced apartment Enugu | luxury apartment Enugu, shortlet apartment Enugu, 3 bedroom shortlet Enugu |
| `/about` | furnished apartment Enugu | short let Enugu, apartment for business travellers |
| `/gallery` | Enugu apartment photos | shortlet Enugu pictures (image search) |
| `/amenities` | apartment with 24/7 power Enugu | shortlet with Wi-Fi, secure apartment Enugu |
| `/book` | book apartment Enugu | shortlet booking Enugu |
| `/faq` | (long-tail questions) | airport distance, pickup, power, Wi-Fi, security |
| `/where-to-stay-in-enugu` | where to stay in Enugu | apartments in Enugu, accommodation in Enugu, hotel vs serviced apartment |
| `/apartment-near-enugu-airport` | apartment near Enugu airport | hotels near Akanu Ibiam airport, stay near Enugu airport |
| `/contact` | Isle Homes Enugu contact | address, phone |

Titles, descriptions and keywords live in `content/seo.ts`.

## 3. What is implemented in the site

**Indexing and crawl**
- Every page is static HTML with all text server-rendered (no content behind JS).
- `sitemap.xml` with every page, `lastmod`, an **image sitemap** (every photo on each page) and a **video sitemap** (both videos, with duration and thumbnails).
- `robots.txt` points to the sitemap. **Vercel preview deployments are `noindex` and disallowed automatically**; set `SEO_NOINDEX=1` on any other staging domain.
- Canonical URL on every page (`/gallery?filter=…` canonicalises to `/gallery`); permanent redirects for guessable URLs (`/about-us`, `/booking`, `/faqs`, …).
- Crawlers and link-preview bots get the static page: no preloader, nothing hidden mid-animation (same content, so not cloaking).
- `llms.txt`: a factual summary for AI assistants and AI search.

**On-page**
- Unique, keyword-led title (≤ 62 chars) and description (130–165 chars) per page.
- Home H1 includes "Serviced apartment · Enugu" (the existing eyebrow moved inside the heading, with no new copy).
- New pages: `/faq` (12 real questions), `/where-to-stay-in-enugu` and `/apartment-near-enugu-airport` (long-form guides), FAQ teaser on Home, Guides column in the footer, visible breadcrumbs on the new pages.
- Every meaningful image has descriptive alt text (gallery tiles previously had none); descriptive, keyword-bearing file names (`isle-homes-enugu-master-bedroom.jpg`).
- `max-image-preview:large` so Google may show large photo previews in results and Discover.

**Structured data** — one connected `@graph` per page
- `Organization` (with logo) → `WebSite` → `LodgingBusiness` (address, map, amenityFeature ×9, 3 rooms, images, ReserveAction to `/book`) → `Apartment` (3 bedrooms).
- Per page: `WebPage`/`AboutPage`/`ContactPage`/`CollectionPage`/`FAQPage`, `BreadcrumbList`, `ImageGallery` with every photo, `VideoObject` ×2, `Article` for the guides, `ItemList` of amenities.
- Phone, email, street address, geo coordinates, check-in/out times and social profiles are emitted **automatically once filled in** `content/site.ts`. Nothing is invented.
- Note: Google's `VacationRental` rich result requires a Google Hotel Center partner account, so we use `LodgingBusiness`, which is valid for everyone.

**Sharing**
- A 1200×630 Open Graph image per page (page photo, logo, title) in the brand fonts, for WhatsApp, Facebook, X and LinkedIn previews.

**Performance and trust** (ranking factors)
- Static pages, AVIF/WebP images, the hero poster preloaded, videos lazy and paused off-screen, first-load JS ~170–185 KB.
- Security headers (HSTS, nosniff, referrer policy, frame options).

**Guard rails** — `tests/seo.spec.ts` fails the build if titles or descriptions are duplicated or the wrong length, a page loses its canonical/H1/OG image, an image lacks alt text, structured data breaks, the sitemap loses images or videos, an internal link 404s, or Googlebot sees hidden content.

## 4. Launch blockers (do before go-live)

1. **More photos.** Add them to `public/media`, register width/height, `alt` and `caption` in `content/media.ts`, then run `pnpm og:photos`. Worth adding: every bedroom, each bathroom, kitchen, living room, dining, garden, building exterior, entrance/security, the views by day and at dusk.
2. **Name, address, phone (NAP)** in `content/site.ts`: exact street address, phone in `+234…` format, email, WhatsApp, and **geo coordinates** (drop a pin in Google Maps and copy the lat/long). This must match the Google Business Profile character for character.
3. **Check-in/out times** and the confirmed maximum occupancy.
4. **Domain**: the canonical domain is `site.url` in `content/site.ts` (`https://www.theislehomes.com`); `NEXT_PUBLIC_SITE_URL` only overrides it. Pick www or apex and redirect the other in Vercel → Domains.
5. **Logo**: replace the files in `public/brand` (see `docs/BRAND.md`).
6. Have the client review the new copy marked *SEO draft* in `docs/CONTENT.md`.

## 5. First week after launch

- **Google Search Console**: add a Domain property (DNS verification), or set `GOOGLE_SITE_VERIFICATION`. Submit `/sitemap.xml`. Use URL Inspection → Request indexing for `/`, `/gallery`, `/where-to-stay-in-enugu` and `/apartment-near-enugu-airport`.
- **Bing Webmaster Tools**: import from Search Console, or set `BING_SITE_VERIFICATION`. Bing also powers ChatGPT search results.
- Test with Google's **Rich Results Test** and the **Schema Markup Validator** on `/`, `/faq` and `/gallery`.
- Check link previews by pasting the URL into WhatsApp, and with the Facebook Sharing Debugger and LinkedIn Post Inspector.

## 6. Google Business Profile — the most important off-site task

This drives the **map pack** for "serviced apartment Enugu", "apartments near me" and similar searches.

- Create or claim the profile at business.google.com. Use **the exact name** "The Isle Homes", the address pin, phone and website URL.
- **Category**: choose the closest available, e.g. *Serviced apartment*, *Holiday apartment rental* or *Apartment complex*. Add secondary categories that fit.
- Add amenities/attributes (Wi-Fi, 24/7 security, airport shuttle, kitchen…), the booking link (`/book`), opening hours (24 hours if staffed), and a description using the client's copy.
- **Photos**: upload the same professional shoot (exterior first, then every room), and add new photos monthly.
- Post monthly updates (seasonal offers, December homecoming availability, business-stay packages).
- Seed the Q&A section with the questions from `/faq`.

## 7. Reviews (real only)

- After every stay, send a short message with the direct Google review link (from the Business Profile dashboard). Reply to every review, good or bad.
- Never buy, invent or incentivise reviews; it breaks Google's policies and the project rules.
- When there are genuine reviews, add them to the site in a new `content/reviews.ts`. The `LodgingBusiness` schema can then carry `aggregateRating`.

## 8. Citations and listings (consistent NAP everywhere)

List the apartment with **identical name, address and phone** on:
- Google Maps (via the Business Profile), **Bing Places**, **Apple Business Connect** (Apple Maps)
- Booking platforms: **Booking.com, Airbnb, Expedia/Vrbo, Trip.com, Hotels.ng, Tripadvisor**. They rank for the head terms, and each listing should link to the site.
- Social: Facebook page and Instagram. Add the URLs to `site.social` in `content/site.ts`; they flow into `sameAs` in the structured data.
- Optional: **Google Hotels free booking links**, which need a connectivity partner (your channel manager or PMS may already offer it).

## 9. Links and local PR

- Partnerships that naturally link back: airport transfer and car-hire firms, corporate clients' travel pages, event and conference organisers in Enugu, wedding planners (guest accommodation), relocation agents.
- Local media and blogs: an "opening" story with the photos; Enugu lifestyle and travel bloggers (invite for a stay, ask for an honest review with a link).
- Business directories in Nigeria with a website field. Avoid link schemes and paid link farms.

## 10. Content roadmap (one article a month)

Each needs the client's facts or verified sources. Add it to `content/seo.ts` using the same guide template.
- Getting from Akanu Ibiam International Airport into Enugu (transfer options, timing)
- Business travel in Enugu: staying productive (power, Wi-Fi, meeting space)
- Coming home for Christmas: booking Enugu stays for the December season (high-demand period, so publish by October)
- Long stays in Enugu: why a serviced apartment beats a hotel for 2+ weeks
- Things to do in Enugu (verify every place and fact before publishing)

## 11. Measure

- **Search Console**: impressions, clicks and average position for the keyword map above; Image search performance; indexed pages.
- **GA4 / Vercel Analytics** events already wired: `cta_book_click`, `book_submit`, `contact_submit`, `gallery_open`, `gallery_filter`, `video_play`.
- **Business Profile insights**: calls, website clicks, direction requests.
- Review monthly: which queries are close to page 1 (positions 8–20) → strengthen those pages and their internal links.

## 12. Maintenance

- When a page changes meaningfully, bump its date in `updated` (`content/seo.ts`); this feeds the sitemap and Article dates.
- When photos change, update `alt`/`caption` in `content/media.ts` to describe the real picture.
- Keep `/faq` answers in step with the real policies (check-in time, pickup fee, maximum stay).
- Run `pnpm test:e2e` before every deploy; the SEO suite catches regressions.
