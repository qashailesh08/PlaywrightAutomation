import { test, expect } from '@playwright/test';

// test data
const logintestdate: string[][] = [["qa.shailesh08@gmail.com", "shailesh08", "valid"],
["qa.shailesh08@gmail.com", "test08", "invalid"],
["qa.tester@gmail.com", "shailesh08", "invalid"],
["", "", "invalid"]
];

for (const [email, password, validity] of logintestdate) {
test.describe('login data driven test', async () => {
    
        test(`login test ${email},${password}`, async ({ page }) => {
            await page.goto('https://demowebshop.tricentis.com/login')
            // fill the form
            await page.locator('#Email').fill(email);
            await page.locator('#Password').fill(password);
            await page.locator("//input[@value='Log in']").click();

            if (validity.toLowerCase() === 'valid') {
                // check log out present on pg
                const logout = page.locator("//a[text()='Log out']");
                await expect(logout).toBeVisible({ timeout: 500 });
            } else {
                // valid error message
                const error = page.locator(".validation-summary-errors");
                expect(error).toBeVisible({ timeout: 5000 });
                // assert that user is still on the login page
                // check still user is on login page
                await expect(page).toHaveTitle('Demo Web Shop. Login');

            }
        })
    
});
}

