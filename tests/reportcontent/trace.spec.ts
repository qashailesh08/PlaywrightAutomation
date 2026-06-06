import { test, expect } from '@playwright/test';

/*  There is 3 way , by which we can create trace.zip */
//1 -   By Enable defualt feature from playwritght.config file
//2 -   By terminle  - npx playwright test tests/reportcontent/blaze.spec.ts --headed --trace -on    
//3 -   Inside the test -- context.tracing.start({screenshots:true,snapshots:true})
//                         context.tracing.stop({path:'trace.zip'})


test('Trace', async ({ page, context }) => {
  context.tracing.start({ screenshots: true, snapshots: true })
  await page.goto('https://www.demoblaze.com/index.html');
  await expect(page.locator('#nava')).toMatchAriaSnapshot(`
    - link "PRODUCT STORE":
      - /url: index.html
      - img
      - text: ""
    `);
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').fill('shailesh08');
  await page.locator('#loginpassword').fill('patel08');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.locator('#nameofuser')).toContainText('Welcome shailesh08');
  await page.getByRole('link', { name: 'Log out' }).click();
  await expect(page.locator('#login2')).toContainText('Log in');
  context.tracing.stop({ path: 'trace.zip' })// this will create zip file direct on folders
});