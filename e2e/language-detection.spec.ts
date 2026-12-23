import { test, expect } from '@playwright/test';

test.describe('Language detection at the root', () => {
  test.use({ locale: 'es-ES' });

  test('a Spanish browser lands on the Spanish page', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/es$/);
  });

  test('choosing English is remembered when returning to the root', async ({ page }) => {
    await page.goto('/es', { waitUntil: 'networkidle' });
    await page.click('button[aria-label="Select language"]');
    await page.click('text=EN - English');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page).not.toHaveURL(/\/es/);
  });
});
