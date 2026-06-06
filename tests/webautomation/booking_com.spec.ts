import { test, expect, Locator } from "@playwright/test";

test('select jaurney', async ({ page }) => {
    await page.goto("https://www.booking.com/")

    // dismiss notification
    await page.locator("button[aria-label='Dismiss sign-in info.']").click();

    // Where are you going

    await page.locator("input[id=':R55amr5:']").fill("Delhi");

    // selec destination
    await page.locator("//div[text()='New Delhi']").click();
    // select check in date

    const checkInDates: Locator[] = await page.locator("[aria-labelledby^='bui-calendar-month-2026-4']").all();

    // for of loop
    for (let dt of checkInDates) {
        const dateText = await dt.innerText();
        if (dateText.includes('12')) {
            await dt.click();
            break;
        }
    }


    // select check out date

    const checkOutDates: Locator[] = await page.locator("[aria-labelledby^='bui-calendar-month-2026-5']").all();

    // for of loop
    for (let dt of checkOutDates) {
        const dateText = await dt.innerText();
        if (dateText.includes('12')) {
            await dt.click();
            break;
        }
    }
    // Click on search button
    await page.locator("//button[@type='submit']").click();

    // Hotel Name
    const hotel:Locator[]=await page.locator("//div[@data-testid='title']").all();
    // Price
    const price:Locator[]=await page.locator("//div[@class='adb6a5b835']").all();

    // print hotel name with their price

    for(let ht of hotel){
        const htTesxt=await ht.innerText();
         await page.waitForTimeout(2000);
        console.log(htTesxt);
    }
    // wait for page close
    await page.waitForTimeout(4000);


});


