import { test, expect, Locator } from "@playwright/test"

test('Auto Suggest dropdown', async ({ page }) => {
    await page.goto("https://www.flipkart.com/")

    await page.locator("//span[@class='b3wTlE']").click();
    await page.locator("//input[@name='q']").first().fill("smart"); // search text
    // get all suggest option = ctrn +shift+p  ==m freese the page on DOM -  emulate focused page
    // count options 
    await page.waitForTimeout(5000);
    const options: Locator = page.locator("ul>li");

    const optioncount = await options.count();
    console.log("Number of suggest  options: ", optioncount)
/*
    // print a specific auto seggest element 
    const text = await options.nth(4).innerText();
    console.log('4 element in autosuggest: ', text)

    // print all auto suggest dropdown

    console.log("Printing all auto suggest dropdown.....")
    for (let index = 0; index < optioncount; index++) {
        const optiontext = await options.nth(index).innerText();
        console.log(optiontext)
    }
*/
    // select/click on 'smartphone' from auto suggest dropdow
    for (let index = 0; index < optioncount; index++) {
        const optiontext = await options.nth(index).innerText();
        if (optiontext === 'smartphone') {
            options.nth(index).click();
            break;
        }
    }




    await page.waitForTimeout(5000);

})