import { Locator, Page } from "@playwright/test"

export class Logout {

    readonly page:Page
    readonly lines:Locator
    readonly logout:Locator


    constructor(page:Page) {
        this.page = page
        this.lines = page.locator('#react-burger-menu-btn')
        this.logout = page.locator('#logout_sidebar_link')        
    }
    async logout1(){
        await this.lines.click()
        await this.logout.click()
        await this.page.waitForTimeout(5000)

    }
}