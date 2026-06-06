import { test, expect, Locator } from "@playwright/test";

test("Verify chrome cpu load in dynamic table", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    // check table is present
    
    // step:1 CPU load of Chrome process
    const table = page.locator("//h2[text()='Dynamic Web Table']/following::table[1]");
    await expect(table).toBeVisible();

    // select all rows 

    const rows = await table.locator("tbody tr").all();
    await expect(rows).toHaveLength(4);
    console.log("Number of rows in table: ", rows.length);

    // for of loop

    let cpuLoad = '';
    for (const row of rows) {
        const processName = await row.locator("td").nth(0).innerText();
        if (processName === "Chrome") {
            cpuLoad = await row.locator('td:has-text("%")').innerText();//(OR) row.locator("td",{hasText:"%"}).innerText()
            console.log("Chrome CPU load is: ", cpuLoad);
            break;
        }

    }

    const chromeprocess=await page.locator("strong[class='chrome-cpu']").innerText();
    if(cpuLoad.includes(chromeprocess)){
        console.log("matched");
    }else{
        console.log("not matched");
    }
    await expect(cpuLoad).toContain(chromeprocess);

    await page.waitForTimeout(5000);
});
test.only("Memory Size of Firefox process", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    // check table is present
    
    // step:1 CPU load of Chrome process
    const table = page.locator("//h2[text()='Dynamic Web Table']/following::table[1]");
    await expect(table).toBeVisible();

    // select all rows 

    const rows = await table.locator("tbody tr").all();
    await expect(rows).toHaveLength(4);
    console.log("Number of rows in table: ", rows.length);

    // for of loop

    let firemomery = '';
    for (const row of rows) {
        const processName = await row.locator("td").nth(0).innerText();
        if (processName === "Firefox") {
            firemomery = await row.locator("td",{hasText:"MB"}).innerText();//(OR) row.locator("td",{hasText:"%"}).innerText()
            console.log("Memory Size of Firefox process:", firemomery);
            break;
        }

    }

    const fireprocess=await page.locator("strong[class='firefox-memory']").innerText();
    if(firemomery.includes(fireprocess)){
        console.log("matched");
    }else{
        console.log("not matched");
    }
    await expect(firemomery).toContain(fireprocess);

    await page.waitForTimeout(5000);
});