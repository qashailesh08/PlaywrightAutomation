import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await expect(page.getByRole('link', { name: 'Tricentis Demo Web Shop' })).toBeVisible();
  await page.locator('#small-searchterms').click();
  await page.locator('#small-searchterms').fill('loptop');
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page.locator('body')).toContainText('No products were found that matched your criteria.');
});