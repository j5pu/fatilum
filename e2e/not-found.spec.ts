import { test, expect } from '@playwright/test';

for (const path of ['/does-not-exist', '/does-not-exist/legal', '/es/does-not-exist']) {
  test(`unknown URL ${path} shows a 404 page`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.locator('body')).toContainText('404');
  });
}

for (const page of ['privacy', 'legal']) {
  test(`/${page} redirects to the English page`, async ({ request }) => {
    const response = await request.get(`/${page}`, { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers()['location']).toBe(`/en/${page}`);
  });
}
