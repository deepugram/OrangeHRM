import {test,expect,chromium} from '@playwright/test'
import {ViewSystemUsers} from '../../pages/viewsystemusers.js'
import viewsystemuser from '../../testdata/admin/viewsystemusers.json'
import commonurl from '../../testdata/common/commonurls.json'

let browser
let context
let page


test.beforeEach(async () => {


 browser = await chromium.launch()
 context = await browser.newContext({
storageState: 'session.json'
});
 page = await context.newPage()
 

})


 test('Verify that the user is able to search for System users using username', async () => {
const url = commonurl.viewsystemusersurl
await page.goto(url)
const viewsystemusers = new ViewSystemUsers(page)
 const user = viewsystemuser[0].Username
    await viewsystemusers.clickadminmenu()
    await viewsystemusers.fillusername(user)
    await viewsystemusers.clicksearchbutton()
 
})