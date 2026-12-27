import {test, expect, Locator} from "@playwright/test";

test("Dropdown", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
//<select class="form-control" id="country">
//       <option value="usa">
//         United States
//       </option>
//     await page.locator("#country").selectOption("United States"); //visible text
//     await page.locator("#country").selectOption({value:"usa"}); //value attribute
//     await page.locator("#country").selectOption({label:"United States"}); // label - visible text
//     await page.locator("#country").selectOption({index:0}); //index starts from 0 - usa

    const countryOptions: Locator =  page.locator("#country option"); // no need of await bcoz we are just locating elm, if we do action use await
    // await expect(countryOptions).toHaveCount(10);
    // console.log(await countryOptions.count());

    // const options: string[] = await countryOptions.allTextContents();
    // for(const opt of options){
    //     console.log(options) //  '\n        Brazil\n      ' '\n        India\n      '
    // }
    const options2: string[] = await countryOptions.allInnerTexts(); //[Brazil, India]
    const optTrimmed: string[] = options2.map(index => index.trim());
    expect(optTrimmed).toContain("Japan");
    // await page.waitForTimeout(20000);

});

test("multi dropdown",async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    // const colorDropdown: Locator =  page.locator("#color options");
    // //css #color options & #color>options -- are same --> > is for following in xpath /
    // console.log(await colorDropdown.allTextContents());
    // const options : string[] = (await colorDropdown.allTextContents()).map(index=>index.trim());

    // const originalList:string[] = options;
    // const sortedList:string[] = options.sort(); // after sorting options value is updated
    // //typescript -- array sort is mutable
    //
    // const originalList:string[] = [...options]; //spread operator - this will not impact original list
    // const sortedList:string[] =[...options].sort();
    // expect(originalList).toEqual(sortedList);

    const colorDropdown: Locator =  page.locator("#colors options");
    const options : string[] = (await colorDropdown.allTextContents()).map(index=>index.trim()); //contains duplicate

    const set = new Set<String>(); //duplicates not allowed
    const duplicate:string[]=[];  //allows duplicate

    for(const opt of options){
        if(set.has(opt)){
            duplicate.push(opt);
        }else{
            set.add(opt);
        }
    }
    console.log("Duplicates : ");
    for( const dup of duplicate)
        console.log(dup)
    console.log("Unique values: ");
    for( const s of set)
        console.log(s)

    if(duplicate.length > 0)
        console.log("duplicates available");
    else
        console.log("no duplicates");
    expect(duplicate.length).toBe(0);


})