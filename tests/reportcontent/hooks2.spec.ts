/*
open app
login
    find products
logout
login
    added to card
logout
close the app
*/

import { test, expect, Page } from '@playwright/test';

// for all test use page feature same
let page: Page;

test.beforeAll('Open App', async ({ browser }) => {
    page = await browser.newPage();
    await page.goto('https://www.demoblaze.com/index.html')
})

test.afterAll('close app', async () => {
    await page.close();
})

test.beforeEach('Login', async () => {
    // Log In2
    await page.locator("#login2").click();
    // UserName
    await page.locator('#loginusername').fill('shailesh08');
    // UserPassword
    await page.locator('#loginpassword').fill('patel08');
    // Log In1
    await page.locator("//button[text()='Log in']").click();
    // Wait 
    await page.waitForTimeout(2000);
})

test.afterEach('Log Out', async () => {
    // Log Out
    await page.locator('#logout2').click();
})

test.describe('smoke', async () => {

    test('find products', async () => {
        await page.waitForTimeout(2000);
        const items = page.locator("//div[@id='tbodyid']//h4//a");
        console.log('Number of produects is: ', await items.count());
        await expect(items).toHaveCount(9);
    })

    test('added to card', async () => {
        await page.locator("//a[text()='Samsung galaxy s6']").click();

        page.once('dialog', async (dialog) => {
            expect(dialog.message()).toContain("Product added.")
            await dialog.accept();
        })
        await page.locator("//a[text()='Add to cart']").click();
    })
});

