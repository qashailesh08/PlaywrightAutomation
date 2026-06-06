import { test, expect, Locator } from '@playwright/test';

test('Input text actions', async ({ page }) => {
    // Navigate to the specified URL
    await page.goto('https://testautomationpractice.blogspot.com/');
    // Locate the text box using its ID and store it in a variable
    const username: Locator = page.locator('#name');
    // Assertions to check if the text box is visible and enabled
    await expect(username).toBeVisible();
    await expect(username).toBeEnabled();
    // Action to fill the text box with a value
    await username.fill('Test User');
    // inputValue() method is used to get the value entered in the text box
    const expvalue = await username.inputValue();
    // Log the entered value in the text box
    console.log('Entered value in text box-', expvalue);
    // Assertion to check if the entered value is correct
    await expect(expvalue).toBe("Test User");
    // Wait for 5 seconds before ending the test
    await page.waitForTimeout(5000);

})

test('Radio Actions', async ({ page }) => {
    // Navigate to the specified URL
    await page.goto('https://testautomationpractice.blogspot.com/');
    // Locate the radio button using its ID and store it in a variable
    const maleRadio: Locator = page.locator('#male');

    // Assertions to check if the radio button is visible and enabled
    await expect(maleRadio).toBeVisible();
    await expect(maleRadio).toBeEnabled();

    // Action to check the radio button
    await expect(maleRadio).not.toBeChecked();

    // check() method is used to check the radio button
    await maleRadio.check();

    // Assertion to check if the radio button is checked
    await expect(maleRadio).toBeChecked();

    // wait for 5 seconds before ending the test
    await page.waitForTimeout(5000);
})

test.only('Checkbox Actions', async ({ page }) => {
    // Navigate to the specified URL
    await page.goto('https://testautomationpractice.blogspot.com/');
    // check single checkbox
    const checkboxes: Locator = page.getByLabel('Sunday');

    // Assertions to check if the checkbox is visible and enabled
    await expect(checkboxes).toBeVisible();
    await expect(checkboxes).toBeEnabled();

    // Verify that the checkbox is not checked
    await expect(checkboxes).not.toBeChecked();

    // // check() method is used to check the checkbox
    // await checkboxes.check();

    // // Assertion to check if the checkbox is checked
    // await expect(checkboxes).toBeChecked();
    // // uncheck() method is used to uncheck the checkbox
    // await checkboxes.uncheck();
    // // Assertion to check if the checkbox is unchecked
    // await expect(checkboxes).not.toBeChecked();
    // // wait for 5 seconds before ending the test


    // select multiple checkboxes
    let days: string[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const checkboxLocators: Locator[] = days.map(index => page.getByLabel(index));
    // log the size of the array
    console.log("size of array", checkboxLocators.length);
    expect(checkboxLocators.length).toBe(7);
    /*
       // check all the checkboxes and verify that they are checked
       for (const checkbox of checkboxLocators) {
           await checkbox.check();
           await expect(checkbox).toBeChecked();
       }
   
       // select last 3 checkboxes. this will uncheck the last 3 checkboxes and verify that they are unchecked
       for (const checkbox of checkboxLocators.slice(-3)) {
           await checkbox.uncheck();
           await expect(checkbox).not.toBeChecked();
       }
       // check unchecked checkboxes and uncheck checked checkboxes
       for (const checkbox of checkboxLocators) {
           if (await checkbox.isChecked()) {
               await checkbox.uncheck();
               await expect(checkbox).not.toBeChecked();
           } else {
               await checkbox.check();
               await expect(checkbox).toBeChecked();
           }
       }
   */
    /*
        // check random checkboxes and verify that they are checked
        for (let i = 0; i < 1; i++) {
            const randomIndex = Math.floor(Math.random() * checkboxLocators.length);
            const checkbox = checkboxLocators[randomIndex];
            await checkbox.check();
            await expect(checkbox).toBeChecked();
        }
            */

    // way 2
    // check random checkboxes and verify that they are checked
    const weekname: string = 'monday';

    for (const label of days) {
        if (label.toLocaleLowerCase() === weekname.toLocaleLowerCase()) {
            const checkbox = page.getByLabel(label);
            await checkbox.check();
            await expect(checkbox).toBeChecked();
        }
    }
    await page.waitForTimeout(5000);

});