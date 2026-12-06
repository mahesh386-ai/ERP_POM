import { Locator, Page } from "@playwright/test";

export class Selecting{
    readonly page:Page
    readonly name:Locator

    constructor(page:Page){
        this.page = page
        this.name = page.locator(".product_sort_container")
    }
async Selecting1(){
 await this.name.click()
 await this.page.waitForTimeout(5000)
}
}