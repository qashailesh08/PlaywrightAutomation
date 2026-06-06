import { test, expect } from "@playwright/test";

test("Frames Demo", async ({ page }) => {
    await page.goto("https://demo.automationtesting.in/Frames.html");
    /*
      // select frames using - page.frame()
      // Approach -- 1
      const frames = page.frame('SingleFrame');
      if (frames) {
          const frameText = await frames.locator('.container h5').innerText();
          await frames.fill("input[type='text']", "Hello");
          console.log("frame text is: ", frameText);
      } else {
          console.log("Frame is not available");
      }
          */

    // Using page.frameLocator()
    // Appraoch -- 2

    const inputBox = page.frameLocator("[id='singleframe']").locator("input[type='text']");
    await inputBox.fill("Hello Shailesh");
    await page.waitForTimeout(5000);
});


test.only("Inner/Child Frames", async ({ page }) => {

    await page.goto("https://demo.automationtesting.in/Frames.html");

    await page.locator(".analystic").last().click();
    /*
        // Wait for frames
        await page.waitForTimeout(2000);
    
        // Get parent frame
        const parentFrame = page.frame({
            url: /MultipleFrames/
        });
    
        if (parentFrame) {
    
            // Get child frame from parent frame
            const childFrameElement =  parentFrame.locator("iframe");
    
            const childFrame =  childFrameElement.contentFrame();
    
            if (childFrame) {
    
                await childFrame.locator("input[type='text']")
                    .fill("Playwright TS");
    
                console.log("Text entered successfully");
    
            } else {
                console.log("Child frame not found");
            }
    
        } else {
            console.log("Parent frame not found");
        }
    */

    // Using frameLocator()

    const frame1 = page.frame({ url: 'https://demo.automationtesting.in/MultipleFrames.html' });
    if (frame1) {
        const innerFrame = frame1.childFrames();
        const text = innerFrame[0].locator("input[type='text']");
        await text.fill("Welcom..");
        expect(await text.inputValue()).toEqual("Welcom..");
        console.log("Number of inner frame in frame1: ", innerFrame.length)
    } else {
        console.log("Frame 1 is not found");
    }
    await page.waitForTimeout(5000);

});