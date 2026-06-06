// These are the recommended built-in locators.
//     page.getByRole() to locate by explicit and implicit accessibility attributes.
//     page.getByText() to locate by text content.
//     page.getByLabel() to locate a form control by associated label's text.
//     page.getByPlaceholder() to locate an input by placeholder.
//     page.getByAltText() to locate an element, usually image, by its text alternative.
//     page.getByTitle() to locate an element by its title attribute.
//     page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).


import { test, expect, Locator } from '@playwright/test';

test('should locate elements using built-in locators', async ({ page }) => {
    await page.goto('https://demo.nopcommerce.com/');

    // page.getByAltText()
    const logo: Locator = page.getByAltText("nopCommerce demo store")
    // page.getByText()
    await expect(page.getByText("Welcome to our store")).toBeVisible()
    // getbyrole
    await page.getByRole('link', { name: 'Register' }).click();// we can also use getByRole to click on the register link instead of using getByText, because it is more specific and less likely to break if the text changes.
    await expect(page.getByRole('heading', { name: 'Register' })).toBeVisible(); // we can also use getByRole to verify that we are on the register page, because it is more specific and less likely to break if the text changes.
    // getByLable
    await page.getByLabel('First name:').fill('denny');
    await page.getByLabel('Last name:').fill('jemmu');
    await page.getByLabel('Email:').fill('denny347@gmail.com');

    //
});