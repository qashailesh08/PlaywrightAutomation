import { test, expect } from '@playwright/test';
/*
only
skip
fixme
fail
slow
*/
// only
test('test1', async ({ page }) => {
    await page.goto('https://www.google.com/')
    await expect(page).toHaveTitle('Google');
});
//skip
test.skip('test2', async ({ page }) => {
    await page.goto('https://www.google.com/')
    await expect(page).toHaveTitle('Google');
});

//skip  -- based on the condition
test.skip('test3', async ({ page, browserName }) => {
    test.skip(browserName == 'chromium', 'this test got skiped based on con.');
    await page.goto('https://www.google.com/')
});

//failed
test.fail('test4', async ({ page, browserName }) => {
    await page.goto('https://www.google.com/')
    await expect(page).toHaveTitle('Google');
});
//failed
test.fail('test5', async ({ page, browserName }) => {
    test.skip(browserName == 'chromium', 'this test got skiped based on con.');
    await page.goto('https://www.google.com/')
});
//fixme
test.fixme('test6', async ({ page }) => {

    await page.goto('https://www.google.com/')
    // await expect(page).toHaveTitle('Google');
});
//slow
test('test7', async ({ page }) => {

    test.slow()// triple the default time (default - 30 secs after tripling - 90 secs)
    await page.goto('https://www.google.com/')
    await expect(page).toHaveTitle('Google');
});
