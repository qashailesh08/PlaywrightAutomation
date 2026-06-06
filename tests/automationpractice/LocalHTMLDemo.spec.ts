import { test, expect } from '@playwright/test';

test('should load local HTML file', async ({ page }) => {
    // Load the local HTML file
    await page.goto('http://127.0.0.1:5500/tests/Demo.html');
    // Check if the page has loaded by looking for a specific element
    await expect(page.locator('h1')).toBeVisible();
});