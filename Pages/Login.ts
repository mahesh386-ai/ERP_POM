import { Locator, Page } from "@playwright/test";

export class Login{
    // declaration
    readonly page:Page
    readonly objuser: Locator
    readonly objpass:Locator
    readonly objlogin: Locator
    //constructor
    constructor(page:Page){
        this.page = page
        this.objuser= page.locator('#user-name')
        this.objpass=page.locator('#password')
        this.objlogin = page.locator('#login-button')
}
    async url(url:string){
        await this.page.goto(url)
    }

    async login(username:string,password:string){
        await this.objuser.fill(username)
        await this.objpass.fill(password)
        await this.objlogin.click()
        await this.page.waitForTimeout(5000)
    }
}