import { test, expect } from '@playwright/test';
import path from 'path';
import XLSX from 'xlsx';

// pre-request is install xlsx
// npm install xlsx
// file path ---> woorkbook ----> sheet --->rows & clm
const filePath = path.join(__dirname, '..', 'testdata', 'Test01.xlsx');

const workbook = XLSX.readFile(filePath);
const workSheets = workbook.SheetNames[0];
const worksheet = workbook.Sheets[workSheets];
const loginData: any = XLSX.utils.sheet_to_json(worksheet);
console.log(loginData);

for (const { email, password, validity } of loginData) {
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

