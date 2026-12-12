import { expect, test } from '@playwright/test';

const pages = [
  { path: '/', h1: 'Experience Luxury Living', title: /Luxury Serviced Apartment in Enugu/ },
  { path: '/about', h1: 'The ultimate retreat at The Isle Homes', title: /About The Isle Homes · 3-Bedroom Shortlet in Enugu/ },
  { path: '/gallery', h1: 'Our Gallery', title: /Photos of Our Serviced Apartment in Enugu/ },
  { path: '/amenities', h1: 'Everything you need, thoughtfully included', title: /Amenities: 24\/7 Power, Wi-Fi & Security/ },
  { path: '/contact', h1: 'Connect with Us', title: /Contact The Isle Homes/ },
  { path: '/faq', h1: 'Frequently asked questions', title: /FAQs: Staying at The Isle Homes/ },
  { path: '/where-to-stay-in-enugu', h1: 'Where to stay in Enugu', title: /Where to Stay in Enugu/ },
  { path: '/apartment-near-enugu-airport', h1: 'A serviced apartment 4 minutes from Enugu airport', title: /Apartment Near Akanu Ibiam Airport/ },
  { path: '/book', h1: 'Reserve your stay', title: /Book a Shortlet Apartment in Enugu/ },
];

for (const p of pages) {
  test(`${p.path} renders with its heading, title and meta`, async ({ page }) => {
    const res = await page.goto(p.path);
    expect(res?.status()).toBe(200);
    await expect(page).toHaveTitle(p.title);
    await expect(page.getByRole('heading', { level: 1, name: p.h1 })).toBeVisible();
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description?.length ?? 0).toBeGreaterThan(140);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en-NG');
  });
}

test('nav marks the active page and reaches every route', async ({ page, isMobile }) => {
  test.skip(isMobile, 'desktop nav');
  await page.goto('/amenities');
  const nav = page.getByRole('navigation', { name: 'Main' });
  await expect(nav.getByRole('link', { name: 'Amenities' })).toHaveAttribute('aria-current', 'page');
  await nav.getByRole('link', { name: 'Our Gallery' }).click();
  await expect(page).toHaveURL(/\/gallery$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Our Gallery' })).toBeVisible();
  await nav.getByRole('link', { name: 'Book now' }).click();
  await expect(page).toHaveURL(/\/book$/);
});

test('mobile menu opens, traps focus, closes on Esc', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile only');
  await page.goto('/');
  const burger = page.getByRole('button', { name: 'Open menu' });
  await burger.click();
  const menu = page.getByRole('dialog', { name: 'Menu' });
  await expect(menu).toBeVisible();
  await expect(menu.getByRole('link', { name: 'Home' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.getByRole('dialog', { name: 'Menu' }).getByRole('link', { name: 'Contact us' }).click();
  await expect(page).toHaveURL(/\/contact$/);
});

test('home shows the room deck, services and stats', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Spacious bedrooms with elegant interiors' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Stunning skyline views' })).toBeAttached();
  await expect(page.getByText('minutes to Akanu Ibiam International Airport')).toBeVisible();
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
});

test('amenities lists all nine, airport pickup has the fee badge', async ({ page }) => {
  await page.goto('/amenities');
  const list = page.locator('.alist > li');
  await expect(list).toHaveCount(9);
  await expect(list.filter({ hasText: 'Airport Pickup on Demand' }).getByText('Extra fee')).toBeVisible();
});

test('contact details link to phone, email and Instagram', async ({ page }) => {
  await page.goto('/contact');
  await expect(page.locator('.cinfo .tbd')).toHaveCount(0);
  await expect(page.locator('.cinfo a[href="tel:+2349030807732"]')).toBeVisible();
  await expect(page.locator('.cinfo a[href="mailto:info@theislehomes.com"]')).toBeVisible();
  await expect(page.locator('.cinfo a[href="https://www.instagram.com/theislehomes/"]')).toBeVisible();
  await expect(page.locator('.site-footer a[href="https://www.instagram.com/theislehomes/"]')).toBeVisible();
  await expect(page.locator('.cinfo')).toContainText('1 Ibusa Avenue, Independence Layout');
  await expect(page.getByRole('link', { name: 'Open in Google Maps' })).toHaveAttribute('href', /google\.com\/maps/);
});

test('404 page links home and to booking', async ({ page }) => {
  const res = await page.goto('/no-such-room');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('link', { name: 'Back to Home' })).toBeVisible();
  await expect(page.getByRole('main').getByRole('link', { name: 'Book now' })).toBeVisible();
});

test('sitemap and robots are served', async ({ request }) => {
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.ok()).toBeTruthy();
  const xml = await sitemap.text();
  for (const p of ['/about', '/gallery', '/amenities', '/contact', '/book']) expect(xml).toContain(p);
  const robots = await request.get('/robots.txt');
  expect(await robots.text()).toContain('Sitemap:');
});
