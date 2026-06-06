import { test, expect } from '@playwright/test';
import fs from 'fs';
import {parse} from 'csv-parse/sync'
// The code we need to remember for reading data from folder 
const csvPath='tests/testdata/csvData.csv';
const fileContext = fs.readFileSync(csvPath, 'utf-8');
type LoginData = {
  email: string;
  password: string;
  validity: string;
};
const record = parse(fileContext, {
  columns: true,
  skip_empty_lines: true,
}) as LoginData[];

for (const data of record) {
  test(`login test ${data.email},${data.password}`, async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/login');
    await page.locator('#Email').fill(data.email);
    await page.locator('#Password').fill(data.password);
    await page.locator("//input[@value='Log in']").click();
    // The Login we need to apply for validation
    if (data.validity.toLowerCase() === 'valid') {
      await expect(page.locator("//a[text()='Log out']")).toBeVisible({ timeout: 500 });
    } else {
      await expect(page.locator('.validation-summary-errors')).toBeVisible({ timeout: 5000 });
      await expect(page).toHaveTitle('Demo Web Shop. Login');
    }
  });
}
