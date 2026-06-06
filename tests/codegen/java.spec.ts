import { test, expect, devices } from '@playwright/test';

test.use({
  ...devices['iPhone 15'],
});

test('test', async ({ page }) => {
  await page.goto('https://demo.nopcommerce.com/');
  await expect(page.getByRole('banner')).toMatchAriaSnapshot(`
    - link "nopCommerce demo store":
      - /url: /
      - img "nopCommerce demo store"
    `);
  await page.getByRole('textbox', { name: 'Search store' }).click();
  await page.getByRole('textbox', { name: 'Search store' }).fill('phone');
  await page.getByRole('button', { name: 'Search' }).click();
});