import { test, expect } from '@playwright/test';

// test data
const items: string[] = ["laptop", "smartphone", "gift card"];

//  for-of loop
/*
for(let item of items){

test(`search test for ${item}`, async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
    // search item
    await page.locator('#small-searchterms').fill(item);
    await page.locator('.search-box-button').click();
    await expect(page.locator('h2 a')).toContainText(item, { ignoreCase: true });

})
};


// using for each function
items.forEach((item) => {
    test(`search test for ${item}`, async ({ page }) => {
        await page.goto('https://demowebshop.tricentis.com/');
        // search item
        await page.locator('#small-searchterms').fill(item);
        await page.locator('.search-box-button').click();
        await expect(page.locator('h2 a')).toContainText(item, { ignoreCase: true });

    })
});
*/
// describe
test.describe("Search Item", async () => {
    items.forEach((item) => {
        test(`search test for ${item}`, async ({ page }) => {
            await page.goto('https://demowebshop.tricentis.com/');
            // search item
            await page.locator('#small-searchterms').fill(item);
            await page.locator('.search-box-button').click();
            await expect(page.locator('h2 a')).toContainText(item, { ignoreCase: true });

        })
    });
})