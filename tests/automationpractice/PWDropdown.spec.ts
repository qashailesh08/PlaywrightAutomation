import { test, expect, Locator } from '@playwright/test';


test.only('Handle Dropdowns', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    // Single Dropdown in 4 ways
    // await page.locator('#country').selectOption("Canada");// select by text
    // await page.locator('#country').selectOption({ label: "India" });// select by label
    // await page.locator('#country').selectOption({ value: "uk" });// select by value
    await page.locator('#country').selectOption({ index: 3 });// select by index
    const countryTexts: string[] = await page.locator('#country').allTextContents();
    console.log('ALL options in country dropdown:', countryTexts);
    for (const countryText of countryTexts) {
        console.log('Country option:', countryText);
    }
    // Multiple Dropdown

    // await page.selectOption('#colors', ['Blue', 'Red']);
    // Using labels to select multiple options in colors dropdown
    await page.selectOption('#colors', [
        { label: 'Blue' },
        { label: 'Red' }
    ]);

    await page.waitForTimeout(5000);
});
