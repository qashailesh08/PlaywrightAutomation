import { test, expect, Locator } from '@playwright/test';
// const {test , expect} = require('@playwright/test');

// Fixture- global variable - page , browser, context
test('Verify Page Url ', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    console.log('Page Url is : ' + await page.url());
    await expect(page).toHaveURL('https://testautomationpractice.blogspot.com/');
})

test('Verify Page Title', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    let title: string = await page.title();
    console.log('Page Title is : ' + title);
    await expect(page).toHaveTitle('Automation Testing Practice');
})

test('Fill details and submit the form', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.fill('input[id="name"]', 'Derry Mecheil');
    await page.fill('input[id="email"]', 'derry.mecheil@test.com');
    await page.fill('input[id="phone"]', '8937403843');

    const messageLocator: Locator = await page.locator('textarea[id="message"]');
    await page.mouse.wheel(0, 10);

    await messageLocator.fill('This is a test message for automation testing practice form.');
    await page.click("//input[id='male']");
    await page.click('input[id="friday"]');
});