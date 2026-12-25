import {test, expect} from  "@playwright/test";
//pw is module
//test & expect are functions

//test ("test name", //arrow function () =>{ //test steps})
//playwright provides fixtures - like global variable -- EX: page, browser, etc
//page is a subset of browser
//wrap page fixture as parameter - as input to async method
test("Verify page title",async ({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    //browser is fetched from playwright.config.ts - say chromium/firefox/ webkit, we can just comment it
    let pgTitle:string = await page.title();
    console.log("Title", pgTitle);
    await expect(page).toHaveTitle("OrangeHRM");
})




