import {test, expect,Locator} from "@playwright/test";


test("PIM module", async ({page}) => {
    await page.goto("https://bstackdemo.com/");
    const productName: Locator = page.locator("//div[@class='shelf-item']/p");
    await page.waitForTimeout(5000);

    // const allProdName: Locator[] = await productName.all();
    // for(const prod of allProdName)
    //     console.log(await prod.textContent());

    const productName2: Locator = page.locator("//div[@class='shelf-item']/p");

    const prodValues: string[] = await productName2.allTextContents();
    for(const prd of prodValues)
        console.log(prd);


    await page.waitForTimeout(5000);
})