import { expect, test, type Page } from '@playwright/test';

const ROUTES = [
  '/',
  '/about',
  '/gallery',
  '/amenities',
  '/contact',
  '/book',
  '/faq',
  '/where-to-stay-in-enugu',
  '/apartment-near-enugu-airport',
];

// One project is enough for these checks.
test.skip(({ isMobile }) => isMobile, 'SEO checks run once, on desktop');

type Head = {
  title: string;
  description: string;
  canonical: string | null;
  robots: string | null;
  ogImage: string | null;
  ogImageAlt: string | null;
  twitterCard: string | null;
  h1: number;
  lang: string | null;
  ld: unknown[];
  badImgs: string[];
};

async function readHead(page: Page): Promise<Head> {
  return page.evaluate(() => {
    const meta = (sel: string) => document.querySelector(sel)?.getAttribute('content') ?? null;
    const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent || 'null'));
    // Meaningful images must have alt text; decorative ones sit inside aria-hidden containers.
    const badImgs = [...document.querySelectorAll('img')]
      .filter((img) => !img.closest('[aria-hidden="true"]') && !(img.getAttribute('alt') || '').trim())
      .map((img) => img.getAttribute('src') || '?');
    return {
      title: document.title,
      description: meta('meta[name="description"]') ?? '',
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? null,
      robots: meta('meta[name="robots"]'),
      ogImage: meta('meta[property="og:image"]'),
      ogImageAlt: meta('meta[property="og:image:alt"]'),
      twitterCard: meta('meta[name="twitter:card"]'),
      h1: document.querySelectorAll('h1').length,
      lang: document.documentElement.getAttribute('lang'),
      ld,
      badImgs,
    };
  });
}

test('every page has unique, well-sized titles and descriptions, a canonical, one H1 and alt text', async ({ page }) => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const route of ROUTES) {
    await page.goto(route);
    const h = await readHead(page);
    expect.soft(h.title.length, `${route} title length: "${h.title}"`).toBeLessThanOrEqual(62);
    expect.soft(h.title, `${route} title mentions Enugu or Isle Homes`).toMatch(/Enugu|Isle Homes/);
    expect.soft(h.description.length, `${route} description: "${h.description}"`).toBeGreaterThanOrEqual(130);
    expect.soft(h.description.length, `${route} description: "${h.description}"`).toBeLessThanOrEqual(165);
    expect.soft(h.canonical, `${route} canonical`).toMatch(/^https?:\/\//);
    expect.soft(new URL(h.canonical!).pathname.replace(/\/$/, '') || '/', `${route} canonical path`).toBe(route);
    expect.soft(h.robots ?? '', `${route} robots`).toContain('index');
    expect.soft(h.ogImage, `${route} og:image`).toMatch(/opengraph-image/);
    expect.soft(h.ogImageAlt, `${route} og:image:alt`).toBeTruthy();
    expect.soft(h.twitterCard).toBe('summary_large_image');
    expect.soft(h.h1, `${route} h1 count`).toBe(1);
    expect.soft(h.lang).toBe('en-NG');
    expect.soft(h.badImgs, `${route} images without alt`).toEqual([]);
    titles.add(h.title);
    descriptions.add(h.description);
  }
  expect(titles.size, 'titles are unique').toBe(ROUTES.length);
  expect(descriptions.size, 'descriptions are unique').toBe(ROUTES.length);
});

test('structured data: one connected graph per page with the right entities', async ({ page }) => {
  const expectTypes: Record<string, string[]> = {
    '/': ['LodgingBusiness', 'Apartment', 'Organization', 'WebSite', 'VideoObject'],
    '/about': ['AboutPage', 'BreadcrumbList'],
    '/gallery': ['CollectionPage', 'ImageGallery', 'VideoObject', 'BreadcrumbList'],
    '/amenities': ['ItemList', 'BreadcrumbList'],
    '/contact': ['ContactPage', 'BreadcrumbList'],
    '/faq': ['FAQPage', 'Question', 'Answer'],
    '/where-to-stay-in-enugu': ['Article', 'BreadcrumbList'],
    '/apartment-near-enugu-airport': ['Article', 'BreadcrumbList'],
  };
  for (const [route, types] of Object.entries(expectTypes)) {
    await page.goto(route);
    const { ld } = await readHead(page);
    expect(ld, `${route} has exactly one JSON-LD block`).toHaveLength(1);
    const json = JSON.stringify(ld[0]);
    for (const t of types) expect.soft(json, `${route} includes ${t}`).toContain(`"${t}"`);
    expect.soft(json).toContain('"addressLocality":"Enugu"');
    expect.soft(json).toContain('"amenityFeature"');
  }
  await page.goto('/faq');
  const faq = (await readHead(page)).ld[0] as { '@graph': { '@type': unknown; mainEntity?: unknown[] }[] };
  const faqNode = faq['@graph'].find((n) => n['@type'] === 'FAQPage');
  expect(faqNode?.mainEntity?.length).toBeGreaterThanOrEqual(10);
});

test('sitemap lists every page with images and videos; robots points to it', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text();
  for (const r of ROUTES.filter((r) => r !== '/')) expect.soft(xml).toContain(`${r}</loc>`);
  expect(xml).toContain('<image:image>');
  expect(xml).toContain('isle-homes-enugu-master-bedroom.webp');
  expect(xml).toContain('<video:video>');
  expect(xml).toContain('<video:duration>90</video:duration>');
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toMatch(/Sitemap: https?:\/\/.+\/sitemap\.xml/);
  expect(robots).not.toMatch(/Disallow: \/_next/);
  // Production builds must never advertise localhost (Search Console rejects those URLs).
  expect(xml).not.toContain('localhost');
  expect(robots).not.toContain('localhost');
});

test('llms.txt and the web manifest are served', async ({ request }) => {
  const llms = await request.get('/llms.txt');
  expect(llms.ok()).toBeTruthy();
  const text = await llms.text();
  expect(text).toContain('Akanu Ibiam International Airport');
  expect(text).toContain('## Frequently asked questions');
  const manifest = await request.get('/manifest.webmanifest');
  expect((await manifest.json()).short_name).toBe('The Isle Homes');
});

test('Open Graph images render as 1200×630 PNGs', async ({ request }) => {
  for (const route of ['/opengraph-image', '/gallery/opengraph-image', '/where-to-stay-in-enugu/opengraph-image']) {
    const res = await request.get(route);
    expect(res.ok(), route).toBeTruthy();
    expect(res.headers()['content-type']).toContain('image/png');
    const buf = await res.body();
    // PNG IHDR: width at byte 16, height at byte 20.
    expect(buf.readUInt32BE(16)).toBe(1200);
    expect(buf.readUInt32BE(20)).toBe(630);
  }
});

test('no broken internal links anywhere', async ({ page, request }) => {
  const seen = new Set<string>();
  for (const route of ROUTES) {
    await page.goto(route);
    const hrefs = await page.$$eval('a[href^="/"]', (as) => as.map((a) => a.getAttribute('href')!.split('#')[0]!));
    hrefs.forEach((h) => seen.add(h));
  }
  for (const href of seen) {
    const res = await request.get(href);
    expect.soft(res.status(), href).toBe(200);
  }
  // Every page is reachable through an internal link (no orphan pages).
  for (const r of ROUTES) expect.soft([...seen], `${r} is linked internally`).toContain(r);
});

test('legacy and guessable URLs redirect permanently', async ({ request }) => {
  const cases: [string, string][] = [
    ['/about-us', '/about'],
    ['/booking', '/book'],
    ['/faqs', '/faq'],
  ];
  for (const [from, to] of cases) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status(), from).toBe(308);
    expect(res.headers().location).toBe(to);
  }
});

test('security headers are set', async ({ request }) => {
  const h = (await request.get('/')).headers();
  expect(h['x-content-type-options']).toBe('nosniff');
  expect(h['referrer-policy']).toBe('strict-origin-when-cross-origin');
  expect(h['strict-transport-security']).toContain('max-age=');
});

test.describe('as Googlebot', () => {
  test.use({
    userAgent:
      'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
    reducedMotion: 'no-preference',
  });

  test('sees the full page immediately: no preloader, nothing hidden by animation', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveClass(/rm/);
    await expect(page.locator('.loader')).toBeHidden();
    // Content further down the page is fully opaque without scrolling.
    const hidden = await page.$$eval('[data-up], [data-words] .w2, .w > span', (els) =>
      els.filter((el) => Number(getComputedStyle(el).opacity) < 1).length,
    );
    expect(hidden).toBe(0);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Serviced apartment');
  });
});
