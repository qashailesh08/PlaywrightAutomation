import { test, expect } from '@playwright/test';
import fs from 'fs';
// The code we need to remember for reading data from folder 
const jsonPath = 'tests/testdata/TestData.json';
const testData: any = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));

for (const { email, password, validity } of testData) {
  test(`login test ${email},${password}`, async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/login');
    await page.locator('#Email').fill(email);
    await page.locator('#Password').fill(password);
    await page.locator("//input[@value='Log in']").click();
    // The Login we need to apply for validation
    if (validity.toLowerCase() === 'valid') {
      await expect(page.locator("//a[text()='Log out']")).toBeVisible({ timeout: 500 });
    } else {
      await expect(page.locator('.validation-summary-errors')).toBeVisible({ timeout: 5000 });
      await expect(page).toHaveTitle('Demo Web Shop. Login');
    }
  });
}
