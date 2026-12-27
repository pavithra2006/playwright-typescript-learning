import {test, expect,Locator} from "@playwright/test";


test("PIM module", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    const tableHeaders:Locator = page.locator("//table[@name='BookTable']//tr[1]/th");
    const headerValues = await tableHeaders.allInnerTexts();
    console.log("table headers: " + headerValues );

    //no of rows in table
    const tableRows:Locator = page.locator("//table[@name='BookTable']//tr");
    await expect(tableRows).toHaveCount(7);

    const count:number = await tableRows.count();
    expect(count).toBe(7);

    //Locator chaining with css
    const tableCSS:Locator = page.locator("table[name='BookTable'] tbody");
    const getRow:Locator = tableCSS.locator("tr");
    await expect(getRow).toHaveCount(7);

    const getCol:Locator = getRow.locator("th:nth-child(1)"); //returns name
    const bookName: string[] = await getCol.allInnerTexts(); //returns first row first column value
    console.log(bookName)

    //get 2nd row values
    const secondRowValues = await getRow.nth(1).allInnerTexts();
    console.log(secondRowValues)

    //2nd row 1st column value
    const secondRowFirstColValue =  getRow.nth(1).locator("td").nth(0);
    console.log("here " + await secondRowFirstColValue.innerText());

    //get all data from table
    const rowData: Locator[] = await getRow.all();
    for(let data of rowData.slice(1)){ //removes the header
        console.log("All prices(4th column): " + await data.locator("td").nth(3).innerText());
    }

    //get book name based on author
    for(let data of rowData.slice(1)){ //index starts from 0
        if(await data.locator("td").nth(1).innerText() === "Amit"){
            console.log("Book written by Amit:" + await data.locator("td").nth(0).innerText());
        }
    }

    let totalSum:number = 0;
    for(let data of rowData.slice(1)){
        const cells: string[] = await data.locator("td").allInnerTexts();
        console.log("cells "  + cells)
        const colPrice : string = cells[3];
        totalSum = totalSum + parseInt(colPrice);
    }
    console.log("Total price: " + totalSum)
})