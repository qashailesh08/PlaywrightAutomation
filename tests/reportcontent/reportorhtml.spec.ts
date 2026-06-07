import { test, expect } from '@playwright/test';
import { TIMEOUT } from 'dns';

test.beforeEach('Launch URL', async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/login");
});

test('Verify Logo', async ({ page }) => {
    await expect(page.locator("//img[@alt='Tricentis Demo Web Shop']")).toBeVisible({ timeout: 5000 });
});

test('Search Laptop', async ({ page }) => {
    await page.locator("#small-searchterms").fill("Laptop");
    await page.locator("//input[@id='small-searchterms']/following-sibling::input[@value='Search']").click();
    await expect(page.locator("//a[text()='14.1-inch Laptop']")).toHaveText("14.1-inch Laptop");
});

