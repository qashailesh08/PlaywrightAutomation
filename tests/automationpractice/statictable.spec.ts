import { test, expect, Locator } from "@playwright/test";


test("static web tables", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/");
    // Static Web Tables
    const table: Locator = page.locator("table[name='BookTable'] tbody");
    await expect(table).toBeVisible();

    // count rows in table

    // const rows:Locator=page.locator("table[name='BookTable']>tbody>tr");  == normal
    const rows: Locator = table.locator("tr");// Locator chainning
    await expect(rows).toHaveCount(7);
    /* const rowCount: number = await rows.count();
     console.log("Number of Rows in table: ", rowCount);
     expect(rowCount).toBe(7);
 
     // count columns/table
     // const column:Locator=page.locator(":table[name='BookTable']>tbody>tr>th");
     const column: Locator = rows.locator("th"); // Locator chainning
     await expect(column).toHaveCount(4);
 
     const coulumnCount: number = await column.count();
     await expect(coulumnCount).toBe(4);
     console.log("Number of Column in table: ", coulumnCount);
 
     // print 2th row data from table (index start from 0 including header)
   /*  console.log("Printing 2d row data.............")
 
     const secondRowData: Locator = rows.nth(2).locator('td');
     const cellinnerText: string[] = await secondRowData.allInnerTexts();
 
     console.log(cellinnerText); // print the second row data 
     await expect(secondRowData).toHaveText(['Learn Java', 'Mukesh', 'Java', '500']);
 
     // for of loop
     for (let text of cellinnerText) {
         console.log(text);
     }
 
 */
    //4-  print all table data (excluding header)
    const allRowData: Locator[] = await rows.all();
    // console.log(allRowData)
    for (let rowtext of allRowData.slice(1)) {   // .slice(1) -- skip the header 
        const text = await rowtext.locator('td').allInnerTexts();
        console.log(text.join('\t'));
    }


    // print book written by mukesh in table
    console.log("books written by mukesh................")
    const mukeshBooks: string[] = [];
    for (let row of allRowData.slice(1)) {   // .slice(1) -- skip the header 
        const cell = await row.locator('td').allInnerTexts();

        const author = cell[1];
        const book = cell[0];

        if (author === 'Mukesh') {
            console.log(`${author} \t ${book}`)
            mukeshBooks.push(book);
        }
    }
    expect(mukeshBooks).toHaveLength(2);

    // print totle of books 
    console.log("Prine Books Totle ..............")
    let bookprice: number = 0;
    for (let row of allRowData.slice(1)) {   // .slice(1) -- skip the header 
        const cell = await row.locator('td').allInnerTexts();

        const price = cell[3];
        bookprice = bookprice + parseInt(price);


    }
    console.log("totle book price: ", bookprice);
    await expect(bookprice).toBe(7100);

});