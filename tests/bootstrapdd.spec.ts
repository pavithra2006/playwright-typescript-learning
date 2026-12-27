import {test, expect,Locator} from "@playwright/test";


test("PIM module", async ({page}) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    const username: Locator = page.getByPlaceholder("Username");
    const pswd: Locator = page.getByPlaceholder("Password");
    const loginBtn: Locator = page.getByRole('button',{name:"Login"});
    const dashboardHeader:Locator = page.locator("//h6[text()='Dashboard']");

    await username.fill("Admin");
    await pswd.fill("admin123");
    await loginBtn.click();

    await expect(dashboardHeader).toBeVisible();

    const dashboardHamBurger: Locator = page.locator("//i[contains(@class,'header-hamburger')]");
    const pimModule: Locator = page.getByText("PIM");
    const roleDropdownSelect: Locator = page.locator("//label[text()='Job Title']/../following-sibling::div//i");

    // await dashboardHamBurger.click();
    await pimModule.click();
    await roleDropdownSelect.click();

    const dropdownOptions: Locator = page.locator('//div[@role="option"]');
    const count = await dropdownOptions.count();
    console.log("count " + await count)

    for(let i = 0; i <count; i++){
        console.log(await dropdownOptions.nth(i).innerText())
        if(await dropdownOptions.nth(i).innerText() === "Automation Tester") {
            await dropdownOptions.nth(i).click();
        }
    }

    await page.waitForTimeout(5000);
})