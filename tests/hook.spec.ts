import {test,expect,Page} from "@playwright/test"
//beforeEach, afterEach , beforeAll, afterAll

let page:Page; //use same page Fixture across all test
test.beforeAll("Before All", async ({browser})=>{
    page = await browser.newPage();
    console.log("before All")
})
test.beforeEach("Before each", async ()=>{
    console.log("before each")
})
test("Test 1", async ({}) => {
    console.log("test 1")
    await page.goto("")})
test.afterEach("After each", async ()=>{
    console.log("after each")
})
test.afterAll("After all", async ()=>{
    console.log("after all")
    await page.close();
})