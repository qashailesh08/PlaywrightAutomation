import { test, expect, Locator } from '@playwright/test';

test("Test Vtiger Login Page", async ({ page }) => {
    await page.goto("http://localhost:8888/");
    await expect(page).toHaveTitle("vtiger CRM 5 - Commercial Open Source CRM");

    // enter username and password
    const username: Locator = page.locator("input[name='user_name']");
    const password: Locator = page.locator("input[name='user_password']");
    await username.fill("admin");
    await password.fill("admin");
    const name:string=await username.inputValue();
    const pass:string=await password.inputValue();
    console.log("Entered username and password", name, pass);
    // assert that the username and password fields are filled correctly
    await expect(username).toHaveValue("admin");
    await expect(password).toHaveValue("admin");
 
    await page.waitForTimeout(5000);
});