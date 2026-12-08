import { expect, test } from '@playwright/test';

test.describe('contact form', () => {
  test('shows inline errors linked to their fields', async ({ page }) => {
    await page.goto('/contact');
    await page.getByRole('button', { name: 'Send message' }).click();
    const name = page.getByLabel('Full name');
    await expect(name).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('#c-name-err')).toHaveText('Please add your full name');
    await expect(name).toHaveAttribute('aria-describedby', /c-name-err/);
    await expect(page.locator('#c-msg-err')).toContainText('10+ characters');
  });

  test('subject select works by keyboard', async ({ page }) => {
    await page.goto('/contact');
    const subject = page.getByRole('combobox', { name: 'Subject' });
    await expect(subject).toHaveText('Booking enquiry');
    await subject.focus();
    await page.keyboard.press('ArrowDown');
    await expect(subject).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await expect(subject).toHaveText('Business / corporate stay');
    await expect(subject).toHaveAttribute('aria-expanded', 'false');
    // Type-ahead while closed
    await page.keyboard.press('a');
    await expect(subject).toHaveText('Airport pickup');
    // Mouse
    await subject.click();
    await page.getByRole('option', { name: 'Something else' }).click();
    await expect(subject).toHaveText('Something else');
  });
});

test.describe('booking form', () => {
  test('date range picker fills check-in, check-out and the summary', async ({ page }) => {
    await page.goto('/book');
    await page.getByTestId('date-in').click();
    const cal = page.getByRole('dialog', { name: 'Choose check-in and check-out dates' });
    await expect(cal).toBeVisible();
    const days = cal.locator('.rdp-day:not(.rdp-disabled) .rdp-day_button');
    await expect(days.first()).toBeVisible();
    // Pick the 3rd and 6th available days → 3 nights.
    await days.nth(2).click();
    await expect(cal).toContainText('Now choose your check-out date');
    await days.nth(5).click();
    await expect(cal).toBeHidden();
    await expect(page.getByTestId('date-in')).not.toContainText('Add date');
    await expect(page.getByTestId('date-out')).not.toContainText('Add date');
    await expect(page.getByTestId('summary-nights')).toHaveText('3');
  });

  test('past dates are disabled and Esc closes the calendar', async ({ page }) => {
    await page.goto('/book');
    await page.getByTestId('date-in').click();
    const cal = page.getByRole('dialog', { name: 'Choose check-in and check-out dates' });
    await expect(cal.locator('.rdp-today')).not.toHaveClass(/rdp-disabled/);
    await page.keyboard.press('Escape');
    await expect(cal).toBeHidden();
    await expect(page.getByTestId('date-in')).toBeFocused();
  });

  test('guest stepper respects 1–6 and pickup reveals the flight field', async ({ page }) => {
    await page.goto('/book');
    const out = page.getByTestId('guests');
    await expect(out).toHaveText('2');
    const more = page.getByRole('button', { name: 'More guests' });
    for (let i = 0; i < 6; i++) if (await more.isEnabled()) await more.click();
    await expect(out).toHaveText('6');
    await expect(more).toBeDisabled();
    await page.getByRole('button', { name: 'Fewer guests' }).click();
    await expect(out).toHaveText('5');

    await expect(page.getByLabel('Flight number and arrival time')).toHaveCount(0);
    await page.getByText('Airport pickup on demand').click();
    await expect(page.getByLabel('Flight number and arrival time')).toBeVisible();
    await expect(page.locator('.summary')).toContainText('Yes · extra fee');
  });

  test('requires dates and details before sending', async ({ page }) => {
    await page.goto('/book');
    await page.getByRole('button', { name: 'Request booking' }).click();
    await expect(page.getByText('Choose a check-in date')).toBeVisible();
    await expect(page.getByText('Choose a check-out date')).toBeVisible();
    await expect(page.locator('#b-email-err')).toHaveText('Enter a valid email address');
  });

  test('prefills from ?checkin=&checkout=&guests=', async ({ page }) => {
    const d = new Date(Date.now() + 10 * 864e5);
    const e = new Date(Date.now() + 14 * 864e5);
    const iso = (x: Date) => x.toISOString().slice(0, 10);
    await page.goto(`/book?checkin=${iso(d)}&checkout=${iso(e)}&guests=4`);
    await expect(page.getByTestId('guests')).toHaveText('4');
    await expect(page.getByTestId('summary-nights')).toHaveText('4');
  });
});
