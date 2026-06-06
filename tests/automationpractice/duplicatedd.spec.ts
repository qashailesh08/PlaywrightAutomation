import { test, expect, Locator } from '@playwright/test';

test.only('duplicate Dropdown Options', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    // const colorOption = await page.locator('#colors>option');// have duplicate
    const colorOption: Locator = await page.locator('#animals>option');// no duplicate
    const options: string[] = (await colorOption.allTextContents()).map(text => text.trim());

    // set
    const myset = new Set<string>();// now allow duplicate element 
    const duplicates: string[] = [];// allow duplicate element

    for (const option of options) {
        if (myset.has(option)) {
            duplicates.push(option);

        } else {
            myset.add(option);

        }
    }

    if (duplicates.length > 0) {
        console.log('Found Duplicate Element: ' + duplicates)
    } else {
        console.log('Not Found Duplicate Element.')
    }

    expect(duplicates.length).toBe(0);
    await page.waitForTimeout(5000);
});