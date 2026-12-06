import test from "@playwright/test";
import { Login } from "../Pages/Login";
import { Selecting } from "../Pages/Selecting";
import { Logout} from "../Pages/Logout";

test.describe('two tests',()=>{
    let login : Login
    let logout : Logout
    let selecting : Selecting

test.beforeEach(async({page})=>{
        login = new Login(page)
        await login.url(process.env.BASE_URL!)
        await login.login(process.env.BASE_USER!,process.env.BASE_PASS!)
    })
test('selecting',async({page})=>{
    selecting = new Selecting(page)
    await selecting.Selecting1()
})
test.afterEach(async({page})=>{
    logout = new Logout(page)
    await logout.logout1()
})
})
