import {test,expect} from '@playwright/test';

test('Flaky Test', async ({ page, context }) => {
  await page.goto('https://www.demoblaze.com/index.html');
   await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').fill('shailesh08');
  await page.locator('#loginpassword').fill('patel08');
  await page.locator("//button[text()='Log in']").click();
  await page.waitForTimeout(8000);
  await expect(page.locator('#nameofuser')).toContainText('Welcome shailesh08');
  await page.getByRole('link', { name: 'Log out' }).click();
  await expect(page.locator('#login2')).toContainText('Log in');
});