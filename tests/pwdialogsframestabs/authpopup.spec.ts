import { test, expect, } from "@playwright/test";

// Session-- 13


test("Authenticated Popop", async ({ browser }) => {
    /*
        const context = await browser.newContext()
        const page = await context.newPage();
        // https://the-internet.herokuapp.com/basic_auth
        // https://username:password@the-internet.herokuapp.com/basic_auth
        // await page.goto("https://the-internet.herokuapp.com/basic_auth");
    
        // Approach-  1
        await page.goto("https://admin:admin@the-internet.herokuapp.com/basic_auth");
    
        await page.waitForLoadState()// wait til page completetly got loaded
        await expect(page.locator("text=Congratulations")).toBeVisible();
        */


    // Appraoch-- 2
    const context = await browser.newContext({ httpCredentials: { username: 'admin', password: 'admin' } })
    const page = await context.newPage();
    await page.goto("https://the-internet.herokuapp.com/basic_auth");

    await page.waitForLoadState()// wait til page completetly got loaded
    await expect(page.locator("text=Congratulations")).toBeVisible();

    await page.waitForTimeout(5000);

});