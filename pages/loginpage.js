 export class Loginpage {
usernametextbox
passwordtextbox
loginbutton

constructor(page) {
this.usernametextbox = page.locator('[name="username"]')
this.passwordtextbox = page.locator('[name="password"]')
this.loginbutton = page.locator('//button[contains(@class ,"orangehrm-login-button")]')

}

async fillusername(username) {
await this.usernametextbox.fill(username)

}
async fillpassword(password) {
await this.passwordtextbox.fill(password)

}
async clickloginbutton(){
await this.loginbutton.click()

}
}