import {test, expect, Locator, chromium, Browser, BrowserContext, Page} from "@playwright/test"

test.only("Handling pages", async ({})=>{
    const browser: Browser = await chromium.launch({headless:false});
    const broswerContext:BrowserContext = await browser.newContext();
    const parentPage: Page = await broswerContext.newPage();
    await parentPage.goto("https://testautomationpractice.blogspot.com/");
    await parentPage.waitForLoadState();

    const btn:Locator = parentPage.getByRole("button",{name:'New Tab'});

    //we want to run waitForEvent and click - at same time parallel
    // broswerContext.waitForEvent("page"); // event will not be fullfilled until page found, else it will stay in pending status
    // btn.click(); // before click add event handler

    const [childPage] = await Promise.all([broswerContext.waitForEvent("page"), btn.click()]); // it will wait till both methods are successfully completed
    //click can trigger null , or array of pages

    //approach 1: switch between pages
    const pages = await broswerContext.pages(); //returns index
    console.log("No of pages: " + pages.length);

    for(let pg of pages){
        console.log("Page title: " + await pg.title());
    }

    //approach 2:
    console.log(await parentPage.title()); console.log(await childPage.title());
})