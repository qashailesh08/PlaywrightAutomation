import { test, expect, Locator } from "@playwright/test";

test('test vtiger login', async ({ page }) => {

    await page.goto("http://localhost:8888");
    // await page.waitForTimeout(10000);

    await page.locator("input[name='user_name']").fill("admin");
    await page.locator("input[name='user_password']").fill("admin");
   
    // print original dropdown
    const colorTheme: Locator = page.locator("select[name='login_theme']>option");
    const ddThemes: string[] = await colorTheme.allInnerTexts();
    
    const theme = await [...ddThemes];
    const sortedtheme = await [...ddThemes].sort();
    
    console.log("Original Theme : ", theme);
    console.log("Sorted Theme : ", sortedtheme);

});