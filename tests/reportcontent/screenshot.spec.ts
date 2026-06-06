import { test, expect } from "@playwright/test";

test("ScreenShot Demo", async ({ page }) => {
await page.goto("https://demowebshop.tricentis.com/");

// of the page
const timestmp=Date.now();
// await page.screenshot({path:'shots/'+'homepage'+timestmp+'.png'});

// of full page
// await page.screenshot({path:'shots/'+'fullpage'+timestmp+'.png',fullPage:true});

// of a element 

// const logo=page.locator("//img[@alt='Tricentis Demo Web Shop']");
// logo.screenshot({path:'shots/'+'homepage'+timestmp+'.png'});

// Or we can put on a single line ---
await page.locator("//img[@alt='Tricentis Demo Web Shop']").screenshot({path:'shots/'+'logo'+timestmp+'.png'});

// of a portion
// await page.locator("//div[@class='product-grid home-page-product-grid']").screenshot({path:'shots/'+'FeaturedPrd'+timestmp+'.png'});
})

// we can also set default screen shot by enabling from .config file.