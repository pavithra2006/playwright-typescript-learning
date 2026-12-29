import {test,expect,Page} from "@playwright/test"

//approach 1
test("@sanity @regression Test 1", async ({page}) => {
    console.log("test 1")
})

//referred way of tagging
test("Test 2",{tag:'@sanity'}, async ({page}) => {
    console.log("test 2")
})

//for adding multiple tags - metion tag inside array
test("Test 3",{tag:['@sanity', '@regression']}, async ({page}) => {
    console.log("test 3")
})
