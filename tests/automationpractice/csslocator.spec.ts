import { test, expect } from "@playwright/test";

test("should locate element using css selector", async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/");
    // tag#id
    // await page.locator("input#small-searchterms").fill("laptop");
    // without tag
    // await page.locator("#small-searchterms").fill("laptop");

    // tag.class
    await page.locator("input.search-box-text").fill("laptop");
    // without tag
    // await page.locator(".search-box-text").fill("laptop");

    // tag[attr=value]
    // await page.locator("input[id=small-searchterms]").fill("laptop");
    // without tag
    await page.locator("[id=small-searchterms]").fill("laptop");

    // tag with class and attribute
    await page.locator("input.search-box-text[id='small-searchterms']").fill("laptop");
    // without tag
    // await page.locator(".search-box-text[id='small-searchterms']").fill("laptop");



    // wait for page close
    await page.waitForTimeout(6000);



});