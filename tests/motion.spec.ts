import { expect, test } from '@playwright/test';

test('preloader clears and the hero is visible with full motion', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.loader')).toBeHidden({ timeout: 5000 });
  await expect(page.locator('html')).not.toHaveAttribute('data-intro', 'pending');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('page transition curtain covers, navigates and uncovers', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.loader')).toBeHidden({ timeout: 5000 });
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'About us' }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole('heading', { level: 1, name: 'The ultimate retreat at The Isle Homes' })).toBeVisible();
  await expect
    .poll(async () => page.locator('.curtain').evaluate((el) => getComputedStyle(el).transform), { timeout: 5000 })
    .toMatch(/matrix\(1, 0, 0, 0, 0, 0\)|none/);
});

test('room deck pins and every card can be reached', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.loader')).toBeHidden({ timeout: 5000 });
  await expect(page.locator('.deck')).toHaveClass(/is-3d/);
  // Scroll to the end of the deck's pin (3 cards × 90% of the viewport) and let scrub settle.
  const third = page.getByRole('heading', { name: 'Sophisticated living areas with premium furnishings' });
  await expect
    .poll(
      async () => {
        await page.evaluate(() => {
          const top = document.querySelector('.deck-sec')!.getBoundingClientRect().top + scrollY;
          window.scrollTo(0, top + innerHeight * 2.5);
        });
        await page.waitForTimeout(600);
        return third.evaluate((el) => {
          const r = el.getBoundingClientRect();
          return r.top >= 0 && r.bottom <= innerHeight;
        });
      },
      { timeout: 15000 },
    )
    .toBe(true);
  // The first card has tipped back and darkened behind the last one.
  const first = await page.locator('.dcard').first().evaluate((el) => getComputedStyle(el).filter);
  expect(first).toContain('brightness');
});
