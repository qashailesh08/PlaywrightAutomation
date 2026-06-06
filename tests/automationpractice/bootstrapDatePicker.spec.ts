import { test, expect, Locator } from "@playwright/test";

test("booststrap datepicker", async ({ page }) => {
    // launch booking.com
    await page.goto("https://www.booking.com/");

    // notification
    await page.getByLabel("Dismiss sign-in info.").click();

    // click on checki-in-check-out calender
    await page.getByTestId("searchbox-dates-container").click();


    // check-in date selection
    let checkinyear: string = "2026";
    let checkinmonth: string = "May";
    let checkindate: string = "21";

    // select check-in date
    // select check-in date
    while (true) {
        const monthYear = await page.locator('h3').first().innerText();

        if (monthYear.includes(`${checkinmonth} ${checkinyear}`)) {
            break;
        }

        const nextBtn = page.getByRole('button', { name: 'Next month' });

        // ensure button exists before clicking
        if (await nextBtn.isVisible()) {
            await nextBtn.click();
        } else {
            throw new Error("Next month button not visible");
        }
    }

    // select check-in date
    const dates = await page.locator("table.b8fcb0c66a tbody").nth(0).locator('td').all();// ----------
    let ischeckinselected = false;

    for (let date of dates) {
        const datetext = await date.innerText();
        if (checkindate === datetext) {
            await date.click();
            ischeckinselected = true;
            break;
        }

    }
    // assertion
    expect(ischeckinselected).toBeTruthy();

    // check out 
    // check-in date selection
    let checkoutyear: string = "2026";
    let checkoutmonth: string = "August";
    let checkoutdate: string = "12";

    // select check-in date
    while (true) {
        const monthYear = await page.locator('h3').nth(1).innerText();

        if (monthYear.includes(`${checkoutmonth} ${checkoutyear}`)) {
            break;
        }

        const nextBtn = page.getByRole('button', { name: 'Next month' });

        // ensure button exists before clicking
        if (await nextBtn.isVisible()) {
            await nextBtn.click();
        } else {
            throw new Error("Next month button not visible");
        }
    }
    // select check-in date
    const datesout = await page.locator("table.b8fcb0c66a tbody").nth(1).locator('td').all();
    let ischeckoutselected = false;

    for (let date of datesout) {
        const datetext = await date.innerText();
        if (checkoutdate === datetext) {
            await date.click();
            ischeckoutselected = true;
            break;
        }

    }
    expect(ischeckoutselected).toBeTruthy();
    await page.waitForTimeout(4000);


})
