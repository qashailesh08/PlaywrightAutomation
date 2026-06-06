import { test, expect, Locator } from "@playwright/test"

test('Bootstrap dropdown', async ({ page }) => {
    await page.goto("https://admin0088-trials80.orangehrmlive.com/auth/login")

    // fill name and pass
    await page.locator('#txtUsername').fill("admin");
    await page.locator('#txtPassword').fill("admin2005");

    // click on login button
    page.locator("button[type='submit']").click();

    // auto and hidden dropdown are similer but the 
    // different is in auto we can select but in hiddem we can but logic is same.
    // code will be same as auto suggest dropdown for hidden dropdown
})