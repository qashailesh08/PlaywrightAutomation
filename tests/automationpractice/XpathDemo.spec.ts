import { test, expect, Locator } from '@playwright/test';
import { disconnect } from 'node:cluster';
/*
Xpath is not recommended for use in Playwright tests, as it can be brittle and less efficient than other selector strategies. However, if you need to use XPath for specific cases, you can do so by using the `page.locator()` method with an XPath expression.
*/
/* This test demonstrates the use of XPath selectors in Playwright to interact with elements on a web page.
*/

test('Playwright xPath Tutorial', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/')
    let titl: string = await page.title()
    console.log(titl);
    await expect(page).toHaveTitle('Demo Web Shop');
    // Abslute xpath
    const computer: Locator = page.locator('//html[1]/body[1]/div[4]/div[1]/div[2]/ul[1]/li[2]/a[1]');
    await expect(computer).toHaveText('Computers');
    await computer.click();

    // Relative xpath
    const sublist: Locator = page.locator('//ul[@class="sublist"]/li');
    console.log('Total number of product related to computer is : ' + await sublist.count());
    await expect(sublist.first()).toHaveText('Desktops');
    await expect(sublist.nth(1)).toHaveText('Notebooks');
    await expect(sublist.last()).toHaveText('Accessories');
    await expect(sublist).toHaveCount(3);
    const allTexts: string[] = await sublist.allTextContents();
    for (let Texts of allTexts) {
        console.log(Texts);
    }
})


test('Test Add To Card', async ({ page, context }) => {
    await page.goto('https://demowebshop.tricentis.com/')
    // Click on computer
    await page.locator('//ul[@class="top-menu"]/li/a[contains(text(),"Computers")]').click();
    // click on desktop
    await page.locator("//li[@class='inactive']//a[normalize-space()='Desktops']").click();
    // Add first item to card
    await page.getByText('Build your own cheap computer').click();
    // Add to card
    await page.locator('input[id="add-to-cart-button-72"]').click();
    // check product added to card
    await page.locator("//span[normalize-space()='Shopping cart']").click();
    // check product name
    const productName: Locator = page.locator('//a[contains(text(),"Build your own cheap computer")]');
    await expect(page.getByRole('link', { name: 'Build your own cheap computer' })).toHaveText('Build your own cheap computer');

})