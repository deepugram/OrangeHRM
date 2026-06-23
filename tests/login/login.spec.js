import {test} from '@playwright/test'
import login from '../../testdata/login/login.json'
import {Loginpage} from '../../pages/loginpage.js'
import  url from '../../testdata/common/commonurls.json'

const loginurl = url.Loginurl
const username = login[0].Username
const password = login[0].Password

test('verify the user is able to login',async ({page}) => {
await page.goto(loginurl)
await page.waitForTimeout(3000)

const loginpage = new Loginpage(page)

await loginpage.fillusername(username)
await loginpage.fillpassword(password)
await loginpage.clickloginbutton()
await page.context().storageState({
    path:'session.json'
});

}

)
