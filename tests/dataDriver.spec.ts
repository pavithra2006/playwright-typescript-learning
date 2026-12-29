import {test,expect} from "@playwright/test"

test("Data driven testing", async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login");
    await page.locator("#small-searchterms").fill("Laptop");
    await page.getByRole('button',{name:"Search"}).click();
    await page.waitForTimeout(5000);

    const item:number = await page.locator("#item-box").count();
    expect(item).toBeGreaterThan(1);
    await page.waitForTimeout(5000);
})