import { test, expect, Page, chromium, firefox, webkit } from "@playwright/test";

// Session-- 13


test("Tabs Handle", async () => {

    const browser = await webkit.launch();// Will Launch chrome br
    const context = await browser.newContext()// create a new context for browser
    // Creating 1 Page
    const parentPage = await context.newPage();

    await parentPage.goto("https://testautomationpractice.blogspot.com/");

    // Approach-- 1 (using context)
    // Click on tabs

    // these two actions should perform parallely. so for the use Promise.All()
    // context.waitForEvent('page');
    // parentPage.locator("//button[text()='New Tab']").click();

    const [childPage] = await Promise.all([context.waitForEvent('page'), parentPage.locator("//button[text()='New Tab']").click()]);

    // count opened tabs
    const pages = context.pages();
    console.log("Number of opened pages: ", pages.length);

    // get title
    console.log("Title of Parent : ", await pages[0].title());
    console.log("Title of Child : ", await pages[1].title());
    // Approach--2 alternate
    console.log("Title of Parent : ", await parentPage.title());
    console.log("Title of Child : ", await childPage.title());


});