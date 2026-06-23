import {test,expect,chromium} from '@playwright/test'
import {Save} from '../../pages/save.js'
import saves from '../../testdata/save/save.json'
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


 test('Verify that the user is able to Save', async () => {
const url = commonurl.viewsystemusersurl
await page.goto(url)
const save = new Save(page)
 const user = saves[0].Username
 const psswrd = saves[0].Password
 const cnfrmpsswrd = saves[0].Confirmpassword
    await save.clickaddbutton()
    await save.clickuserrole()
    await save.clickemployeename()
    await save.clickstatus()
    await save.fillusername(user)
    await save.fillpassword(psswrd)
    await save.fillconfirmpassword(cnfrmpsswrd)
    await save.clicksavebutton()
   
 
})