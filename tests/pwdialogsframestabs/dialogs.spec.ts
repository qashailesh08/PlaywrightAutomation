import { test, expect, } from "@playwright/test";

// session -- 12
// three types - alert , accept , prompt
// by- defualt playwritght hande alert automatically.
test("Simple Dialog", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    // register a dialog handler

    page.on('dialog', async dialog => {
        // check type of dailog
        console.log("type of dialog is: ", dialog.type())// returns type of dialog
        // assertion 
        expect(dialog.type()).toContain('alert');

        // check dialog contains sms
        console.log("Dialog Text: ", dialog.message())// returns message from  dialog
        // assertion
        expect(dialog.message()).toContain('I am an alert box!');

        await dialog.accept()// accept the alertx
    });
    // Click on Alert
    await page.locator("#alertBtn").click();

    await page.waitForTimeout(5000);

});

test("Confirmation Dialog", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");

    // register a dialog handler

    page.on('dialog', async dialog => {
        // check type of dailog
        console.log("type of dialog is: ", dialog.type())// returns type of dialog
        // assertion 
        expect(dialog.type()).toContain('confirm');
        // check dialog contains sms
        console.log("Dialog Text: ", dialog.message())// returns message from  dialog
        // assertion
        expect(dialog.message()).toContain('Press a button!');
        // await dialog.accept()
        await dialog.dismiss();
    });
    // Click on Confirmation dialog
    await page.locator("#confirmBtn").click();
    await expect(page.locator('#demo')).toHaveText('You pressed Cancel!')
    await page.waitForTimeout(5000);

});

test.only("prompt Dialog", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    // register a dialog handler
    page.on('dialog', async dialog => {
        // check type of dailog
        console.log("type of dialog is: ", dialog.type())// returns type of dialog
        // assertion 
        expect(dialog.type()).toContain('prompt');
        // check dialog contains sms
        console.log("Dialog Text: ", dialog.message())// returns message from  dialog
        // assertion
        expect(dialog.message()).toContain('Please enter your name:');
        // check defualt value of prompt
        console.log("Default Value of pormpt is: ", dialog.defaultValue());// this will return default value of prompt.
        expect(dialog.defaultValue()).toContain('Harry Potter');
        await dialog.accept('Derry')// we can only pass text in input box when we are accepting the prompt else we can not enter any text.

    });
    // Click on Confirmation dialog
    await page.locator("#promptBtn").click();
    console.log('entered value in text box: ', await page.locator('#demo').innerText());
    await expect(page.locator('#demo')).toHaveText('Hello Derry! How are you today?');
    await page.waitForTimeout(5000);

});