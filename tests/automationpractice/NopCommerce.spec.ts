import { test, expect, Locator } from '@playwright/test';

test('Do Login', async ({ page }) => {
    await page.goto('https://demo.nopcommerce.com/');
    const loginLink: Locator = page.getByText("Log in");
    await expect(loginLink).toBeVisible();
    await loginLink.click();
    // Check Page Title
    await expect(page).toHaveTitle("nopCommerce demo store. Login");
    // Check URL
    await expect(page).toHaveURL("https://demo.nopcommerce.com/login?returnUrl=%2F");
    // Fill Login Form
    let username: string = "qa.shailesh08@gmail.com";
    let password: string = "Shailesh0099";
    await page.getByLabel('Email:').fill(username);
    await page.getByLabel('Password:').fill(password);
    // check remember me checkbox
    await page.getByRole('checkbox', { name: 'Remember me?' }).check();
    await page.getByRole('button', { name: 'Log in' }).click();
    // goto to my account page
    const myAccountLink: Locator = page.getByText('My account');
    await expect(myAccountLink).toBeVisible();
    await myAccountLink.click();
    // check gender radio for 
    await page.getByRole('radio', { name: 'Male' }).check();
    // do  validatipon for first name and last name
    await expect(page.getByLabel('First name:')).toHaveValue('TesterSham');
    await expect(page.getByLabel('Last name:')).toHaveValue('Kumar');
    // Email field should have the same value as username
    await expect(page.getByLabel('Email:')).toHaveValue(username);
    // Company name 
    await page.getByLabel('Company name:').fill('Hawkins Cookers ltd');
    // Save
    await page.getByRole('button', { name: 'Save' }).click();
});