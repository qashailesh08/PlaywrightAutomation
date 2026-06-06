import { test, expect, Page, chromium, firefox, webkit } from "@playwright/test";

// Session-- 13

// Brower--> context--> page

test("Browser Contex Demo", async () => {
    // const browser = await webkit.launch();// Will Launch Webkit br on mac
    const browser = await chromium.launch();// Will Launch chrome br
    // const browser = await firefox.launch();// Will firefox chrome br
    const context = await browser.newContext()// create a new context for browser
    // const page = await context.newPage()// create a new page for context
    // await page.goto("https://testautomationpractice.blogspot.com/");// Launches the url

    // Creating 2 Page
    const page1 = await context.newPage();
    const page2 = await context.newPage();

    // count totle page

    console.log("Number of pages created: ", context.pages.length);
    // if we are launching 2 url in page1 then first will replace by second url

    await page1.goto("https://www.selenium.dev/");
    await expect(page1).toHaveTitle("Selenium")

    await page2.goto("https://playwright.dev/")
    await expect(page2).toHaveTitle("Fast and reliable end-to-end testing for modern web apps | Playwright")

    await page1.waitForTimeout(5000);
    await page2.waitForTimeout(5000);
});
