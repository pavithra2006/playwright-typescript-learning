import {test,expect, Locator} from "@playwright/test";

test("Input box", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    const name:Locator = page.locator("#name");

    await expect(name).toBeVisible(); //expect with elm returns promise -- needs await
    await expect(name).toBeEnabled();
    const maxLength:any = await name.getAttribute("maxlength");
    //     const maxLength:string | null = await name.getAttribute("maxlength");
    expect(maxLength).toBe("15"); // expect with value doesn't returns promise -- no need of await

    await name.fill("Pavithra");
    const textContent: string | null = await name.textContent(); //returns empty
    //expect(textContent).toBe("Pavithra");
    console.log(await name.innerText());  //returns empty
    expect(await name.inputValue()).toBe("Pavithra");

    await page.waitForTimeout(3000); //similar to Java thread.sleep
    await name.clear();
})

test.only("Checkboxes", async ({page})=> {
    await page.goto("https://testautomationpractice.blogspot.com/");
    const sunday:Locator = await page.getByLabel("Sunday");
    await expect(sunday).not.toBeChecked();
    // await sunday.check();
    // await expect(sunday).toBeChecked();

    const days:string[] =["Sunday", "Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
    const weekDays:Locator[] = days.map(index=> page.getByLabel(index));
    expect(weekDays.length).toBe(7); //typescript array length variable

    //based on index
    const index:number[] = [1,3,5];
    for(const i of index){
         weekDays[i].check();
    }
    // for(const weekDay of weekDays){
    //     await expect(weekDay).not.toBeChecked();
    //     await weekDay.check();
    //     await expect(weekDay).toBeChecked();
    // }
    //
    // for(const weekDay of weekDays.slice(-3)) { //unselect last 3 checkboxes
    //     await weekDay.uncheck();
    //     await expect(weekDay).not.toBeChecked();
    // }

    await page.waitForTimeout(5000);
})