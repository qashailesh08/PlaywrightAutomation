import { test, expect, } from "@playwright/test";

// Session-- 13


test("Handle Popups", async ({ browser }) => {

    const context = await browser.newContext()// create a new context for browser
    // Creating 1 Page
    const page = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");

    await Promise.all([page.waitForEvent('popup'), await page.locator("button[id='PopUp']").click()]);

    // count number of opened pages/windows
    const allpages = context.pages();
    console.log("Number of pages/windows: ", allpages.length);
    // get the url of all page/window
    console.log(allpages[0].url()) // https://testautomationpractice.blogspot.com/
    console.log(allpages[1].url()) // https://www.selenium.dev/  

    // work on Selenium Popup

    for (let pg of allpages) {
        const title = await pg.title();
        if (title.includes('Selenium')) {
            await pg.locator("//a[text()='Register now!']").click();
            // do any other actions 
            await page.waitForTimeout(5000);
            pg.close();
        }
    }

    await page.waitForTimeout(5000);

});