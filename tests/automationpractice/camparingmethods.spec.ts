import { test, expect, Locator } from "@playwright/test"

test.only("camparing method", async ({ page }) => {
    // demoshop
    await page.goto("https://demowebshop.tricentis.com/")
    // Product
    const products: Locator = page.locator(".product-title");
    // print inner text using innertext and textcontentmethod
    // 1 Way=======================================================================
    /*
    const inner: string = await products.nth(1).innerText();// this method print inner text only avoid space and line braces
    const textcn: string | null = await products.nth(1).textContent();// this print with space and line braces

    // console.log(inner);
    // console.log(textcn);

    // print all products
    const count: number = await products.count();

    for (let i = 0; i < count; i++) {
        // const inner: string = await products.nth(i).innerText();
        // console.log(inner);
        const cont: string | null = await products.nth(i).textContent();
        // console.log(inner);
        // remove space using trim method
        console.log(cont?.trim());
    }
        */


    // Way 2=======================================================================
    // AllinnerText and AllTextContect method
    /*
        const productName=await products.allInnerTexts();
        console.log("Product Names by AllInnerText(): ",productName);
    
        const productName = await products.allTextContents();
        console.log("Product Names by allTextContents(): ", productName);
    
        const trimmedproductNames: string[] = productName.map(text => text.trim());
        console.log("All Product names after trimmed: ", trimmedproductNames)
    */
    // Way 3=======================================================================
    // All method--- convert locator into locatores array

    const allproduct: Locator[] = await products.all();

    // console.log(allproduct)// [1]print the element xpath
    // console.log(await allproduct[1].innerText())// print the element inner text

    // for of loop
    for(let producttext of allproduct){
        console.log(await producttext.innerText());
    }

    // for in loop
    for(let i in allproduct){
        console.log(await allproduct[i].innerText());
    }
});