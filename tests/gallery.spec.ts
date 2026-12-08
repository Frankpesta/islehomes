import { expect, test } from '@playwright/test';

test('filters sync to ?filter= and the lightbox works with keyboard', async ({ page }) => {
  await page.goto('/gallery');
  const filters = page.getByRole('group', { name: 'Filter gallery' });
  await filters.getByRole('button', { name: 'Living' }).click();
  await expect(filters.getByRole('button', { name: 'Living' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page).toHaveURL(/\?filter=living/);
  await expect(page.locator('.gi:not([hidden])')).toHaveCount(8);

  const first = page.locator('.gi:not([hidden])').first();
  await first.click();
  const dialog = page.getByRole('dialog', { name: 'Gallery viewer' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Close' })).toBeFocused();
  await expect(dialog).toContainText('1 / 8');
  await page.keyboard.press('ArrowRight');
  await expect(dialog).toContainText('2 / 8');
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowLeft');
  await expect(dialog).toContainText('8 / 8');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  // Focus returns to the tile of the image last viewed (the last), so keyboard users keep their place.
  await expect(page.locator('.gi:not([hidden])').nth(7)).toBeFocused();
});

test('a shared ?filter= link opens with that filter', async ({ page }) => {
  await page.goto('/gallery?filter=video');
  await expect(page.getByRole('button', { name: 'Video', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.gi:not([hidden])')).toHaveCount(1);
});
