import { test } from '@playwright/test';

/*
test('Smoke Test @smoke', async () => {

    console.log('Smoke Test');
})
test('Regression Test @regression', async () => {
    console.log('Regression Test');
})

*/
//  --grep "@Smoke" --grep "@Sanity"
//  --npx playwright test --grep-invert "@smoke"
//  --sme @smoke tag wale tests run nahi honge.
//   Multiple tags exclude---
//   npx playwright test --grep-invert "@smoke|@regression"
//  File + invert---
//  npx playwright test tests/login.spec.ts --grep-invert "@slow"
// --grep "(?=.*@Smoke)(?=.*@Sanity)"  ----------- Playwright me multiple tags ke liye proper regex aise use hota hai
//  on condition   --grep "@Smoke|@Sanity"  -- run all the smoke and sanity tests
test('Smoke Test', ({ tag: '@Smoke' }), async () => {

    console.log('Smoke Test');
})
test('Regression and Smoke Test', ({ tag: ['@Smoke', '@Regression','@Functional'] }), async () => {
    console.log('Regression and Smoke Test');
})
test('Sanity and Smoke Test', ({ tag: ['@Smoke', '@Sanity','@Functional'] }), async () => {
    console.log('Sanity and Smoke Test');
})

test('Sanity Test', ({ tag: '@Sanity' }), async () => {

    console.log('Sanity Test');
})
test('Regression Test', ({ tag: '@Regression' }), async () => {
    console.log('Regression Test');
})