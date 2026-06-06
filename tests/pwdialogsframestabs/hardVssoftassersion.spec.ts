import { test, expect } from "@playwright/test";

test("Hard VS Soft Assertion", async ({ page }) => {
  

    await page.goto("https://demowebshop.tricentis.com/login");
    // Hard
   /* await expect(page).toHaveURL("https://demowebshop.tricentis.com/login");
    expect(page.locator("text=Welcome, Pleas Sign In!")).toBeVisible();// Failed
    
    const logo=page.locator("//img[@alt='Tricentis Demo Web Shop']");
    expect(logo).toBeVisible();*/
    
    // Soft
    await expect.soft(page).toHaveURL("https://demowebshop.tricentis.com/login");
    expect.soft(page.locator("text=Welcome, Pleas Sign In!")).toBeVisible();// Failed
    
    const logo=page.locator("//img[@alt='Tricentis Demo Web Shop']");
    expect.soft(logo).toBeVisible();

    await page.waitForTimeout(4000);
});