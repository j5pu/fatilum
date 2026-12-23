import { test, expect } from '@playwright/test';

// The API is always mocked here, so no email is sent.
test.describe('Contact form error', () => {
  test('tells the visitor when the message was not sent and keeps the text', async ({ page }) => {
    let status = 429;
    await page.route('**/api/contact', (route) => route.fulfill({ status, json: {} }));
    await page.goto('/en/legal', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Contact' }).click();

    await page.fill('input[name="name"]', 'Ana');
    await page.fill('input[name="email"]', 'ana@example.com');
    await page.fill('textarea[name="message"]', 'Hello');
    await page.click('button[type="submit"]');

    await expect(page.locator('form [role="alert"]')).toHaveText(/was not sent/);
    await expect(page.locator('textarea[name="message"]')).toHaveValue('Hello');

    status = 200;
    await page.click('button[type="submit"]');
    await expect(page.getByText('Message sent successfully!')).toBeVisible();
  });
});
