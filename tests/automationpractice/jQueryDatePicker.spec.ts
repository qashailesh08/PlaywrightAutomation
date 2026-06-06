import { test, expect, Locator, Page } from "@playwright/test";


async function selectDate(targetyear: string, targertmonth: string, targetdate: string, page: Page, isfuture: boolean) {
    while (true) {
        const currentmonth = await page.locator(".ui-datepicker-month").textContent();
        const currentyear = await page.locator(".ui-datepicker-year").textContent();
        if (currentmonth === targertmonth && currentyear === targetyear) {
            break;
        }

        if (isfuture) {
            await page.locator(".ui-datepicker-next").click();// Future dates
        } else {
            await page.locator(".ui-datepicker-prev").click();// past 
        }
    }

    const dates = await page.locator(".ui-datepicker-calendar td").all();
    for (let date of dates) {
        const datetext = await date.innerText();
        if (targetdate === datetext) {
            await date.click();
            break;
        }
    }

}

test("jQuery DatePicker", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    // using fill method
    // Approach-1

    const dateinput: Locator = page.locator("#datepicker");
    // await datainput.fill("04/16/2026") // (mm/dd/yyyy)

    await dateinput.click();


    /*  // past select target
      let year = '2025';
      let month = 'January';  
      let date = '1';
  */

    // future select target
    let year = '2027';
    let month = 'March';
    let date = '3';


    selectDate(year, month, date, page, true)// for future-true and past-false
    const expecteddate = "03/03/2027";// mm/dd/yyyy

    await expect(dateinput).toHaveValue(expecteddate);
    await page.waitForTimeout(2000);

});

test("dropdown datepicker", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    // Click on Date Picker-2
    await page.locator("#txtDate").click();

    // target selection
    let date = "15";
    let month = "Jul";
    let year = "2016";
    // select your DOB
    const selmonth: Locator = page.locator('.ui-datepicker-month');
    await selmonth.selectOption(month);

    // validation 
    const actmonth = await selmonth.inputValue();
    expect(actmonth).toEqual("6");

    // select year
    const selyear = page.locator(".ui-datepicker-year");
    await selyear.selectOption(year);

    const actyear = await selyear.inputValue();
    expect(actyear).toEqual(year);

    // select date
    const dates: Locator[] = await page.locator(".ui-datepicker-calendar tbody td").all();

    for (let dt of dates) {
        const datetext = await dt.innerText();
        if (datetext === date) {
            await dt.click();
            break;
        }
    }

    await page.waitForTimeout(5000);

});

test("range datepicker", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");

    // Click on Date Picker-3 (Select a Date Range)
    // Start Date
    const startdate: Locator = page.locator("#start-date");
    await startdate.fill("2026-07-15");

    // End Date
    const enddate: Locator = page.locator("#end-date");
    await enddate.fill("2027-08-20");

    await page.waitForTimeout(5000);

});