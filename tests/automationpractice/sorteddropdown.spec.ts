import { test, expect, Locator } from '@playwright/test';

test.only('Sort Dropdown Options', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.locator('#country').selectOption({ index: 3 });// select by index
    const countryTexts = await page.locator('#colors>option');
    // Get all options in the country dropdown
    const allOptions: string[] = (await countryTexts.allTextContents()).map(text => text.trim());
    const originalOptions: string[] = [...allOptions];
    // Sort the options alphabetically
    const sortedOptions: string[] = [...allOptions].sort();
    console.log('Original options:', originalOptions);
    console.log('Sorted options:', sortedOptions);
    // sort colons in the dropdown
    const colorOption: Locator = await page.locator('#animals>option');
    // trim remove space from inner texts
    const color: string[] = (await colorOption.allTextContents()).map(text => text.trim());
    // sort dropdown alphabetically
    // ... used to keep not changes in original array after dowing change will not change original array
    const originalArray: string[] = [...color]
    const sortedarray: string[] = [...color].sort();
    console.log('Original Array: ', originalArray)
    console.log('Sorted Array: ', sortedOptions)


    // set
    const myset = new Set<string>();// now allow duplicate element 
    const duplicates: string[] = [];// allow duplicate element

    for (const option of color) {
        if (myset.has(option)) {
            duplicates.push(option);

        } else {
            myset.add(option);

        }
    }


    await page.waitForTimeout(5000);
});

