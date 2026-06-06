import { test, expect, Locator } from "@playwright/test";

test("Read data from all the table pages", async ({ page }) => {

    await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");
    let hasmorepages = true;

    /* const rows: Locator[] = await page.locator("#example tbody tr").all();
     for (let row of rows) {
         console.log(await row.innerText());
     }*/

    while (hasmorepages) {
        const rows: Locator[] = await page.locator("#example tbody tr").all();
        for (let row of rows) {
            console.log(await row.innerText());
        }
        // button[aria-label$='Next']
        // button[aria-label$='Next']:has-text('›')
        // button[aria-label$='Next']:nth-child()
        const nextButton = page.locator("button[aria-label$='Next']");
        const isdiabled = await nextButton.getAttribute('class');

        if (isdiabled?.includes('disabled')) {
            hasmorepages = false; // dt-paging-button disabled next
        } else {
            await nextButton.click();
        }
    }
    await page.waitForTimeout(5000);
});
test("filter rows and check row count", async ({ page }) => {

    await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");
    const filterrows = page.locator('#dt-length-0');
    await filterrows.selectOption({ label: '25' });
    await page.waitForTimeout(5000);
    // validation  
    // aproach 1
    const rows: Locator[] = await page.locator("#example tbody tr").all();
    expect(rows.length).toBe(25);
    // Approach 2
    const rows2 = await page.locator("#example tbody tr");
    await expect(rows2).toHaveCount(25);


});

test("Search for a speficis data in table", async ({ page }) => {

    await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");
    // search
    const searchtext = page.locator("#dt-search-0");
    await searchtext.fill('Paul Byrd');
    await page.waitForTimeout(5000);
    const rows: Locator[] = await page.locator("#example tbody tr").all();
    if (rows.length >= 1) {
        let status = false;
        for (let row of rows) {
            const text = await row.innerText();
            if (text.includes('Paul Byrd')) {
                console.log('row exites')
                status = true;
                break;
            }
        }
        // expect(status).toBe(true);
        expect(status).toBeTruthy();
    } else {
        console.log('no row found with searched input');
    }

});