import {test, expect, Locator} from "@playwright/test";

// test("Locator altText", async ({page})=>{
//     await page.goto("https://demo.nopcommerce.com/login");
//     //<img alt="nopCommerce demo store" src="https://demo.nopcommerce.com/Themes/DefaultClean/Content/images/logo.png">
//     const logo:Locator = page.getByAltText("nopCommerce demo store"); //Locator is interface
//     //await is not required on above statement - getByAltText is not returning promise, returning Locator type & we are not performaing any action now, just location elm
//     await expect(logo).toBeVisible(); //action on web element hence await statement required
// })
//
// test("Get by text", async ({page})=>{
//     await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
//     //use this for non interactive elms
//     //<p data-v-7b563373="" data-v-0af708be="" class="oxd-text oxd-text--p">Username : Admin</p>
//     await expect(page.getByText("Username : Admin")).toBeVisible(); // we can use complete string, partial text or regex
//     await expect(page.getByText("Password : admin123")).toBeVisible();
// })

test("get by role", async ({page})=>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    const loginBtn: Locator =  page.getByRole("button", {name:"Login"});
    await loginBtn.click();
    const countRequired:number = await page.getByText("Required").count();
    console.log(countRequired);
    expect(countRequired).toBe(2);
})

