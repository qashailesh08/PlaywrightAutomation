import { test, expect } from "@playwright/test";

test("Autowaiting and Forcing", async ({ page }) => {
    // test.setTimeout(50000);  // 50 secs  globle time out
    test.slow() // 90 secs --- (defualt is 30 secs) 

    await page.goto("https://demowebshop.tricentis.com/login");
    // Assertion -- auto wait works
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/login", { timeout: 1000 });
    expect(page.locator("text=Welcome, Please Sign In!")).toBeVisible({ timeout: 1000 });
    // {timeout:1000} ---  specigic time out

    // Action-- Auto wait works
    await page.locator("#small-searchterms").fill("Laptop")// forcing 
    await page.locator("input[type='submit']").first().click() // forcing 

});