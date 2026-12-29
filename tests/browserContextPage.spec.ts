import {test, expect, Page, BrowserContext, Browser, chromium} from "@playwright/test"

test("Chromium", async({})=>{
    const browser: Browser = await chromium.launch(); //if we are not passing browser fixture to test we can create it directly within testscript
    const context:BrowserContext = await browser.newContext();
    const pg:Page = await context.newPage();
    pg.goto("");
})

test("Browser", async({browser})=>{
    const context:BrowserContext = await browser.newContext(); // still takes default browser taken from config.ts file- chromium
    const pg:Page = await context.newPage();
    pg.goto("");
})

test("Context" , async ({context} )=>{
    const pg:Page = await context.newPage(); //based on config.ts file it takes browser as Chromium and on chromium it creates a page
    pg.goto("");
})

test("page" , async ({page} )=>{
    await page.goto("");
})