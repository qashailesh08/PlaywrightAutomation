import {test, expect} from '@playwright/test';
// const {test , expect} = require('@playwright/test');

// Fixture- global variable - page , browser, context
test('Verify Page Title ',async ({page})=>{
    await  page.goto('https://testautomationpractice.blogspot.com/');
    console.log('Page Title is : ' + await page.title());
    await expect(page).toHaveTitle('Automation Testing Practice');
})