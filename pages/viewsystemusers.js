export class ViewSystemUsers {
adminmenu
usernametextbox
searchbutton

constructor(page){
this.adminmenu = page.locator('//a[@class="oxd-main-menu-item active"]')
this.usernametextbox = page.locator('//div[@class="oxd-input-group oxd-input-field-bottom-space"]//descendant::input[@class="oxd-input oxd-input--active"]')
this.searchbutton = page.locator('//button[contains(@class,"oxd-button oxd-button--medium") and @type="submit"]')

}

async clickadminmenu() {
await this.adminmenu.click()

}
async fillusername(username) {
await this.usernametextbox.fill(username)

}
async clicksearchbutton(){
await this.searchbutton.click()

}
}
