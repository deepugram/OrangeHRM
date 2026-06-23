export class Save {
addbutton
userrole
employeename
status
username
password
confirmpassword
savebutton

constructor(page){

this.addbutton = page.locator('//button[@class="oxd-button oxd-button--medium oxd-button--secondary"]')
this.userrole = page.locator('//label[normalize-space(text())="User Role"]/following::div[contains(@class,"oxd-select-text-input")][1]')
this.employeename = page.locator('//label[text()="Employee Name"]/following::input[1]')
this.status = page.locator('//label[normalize-space(text())="Status"]/following::div[contains(@class,"oxd-select-text-input")][1]')
this.username = page.locator('//label[text()="Username"]/ancestor::div[@class="oxd-input-group oxd-input-field-bottom-space"]/descendant::input[@class="oxd-input oxd-input--active"]')
this.password = page.locator('//label[text()="Password"]/following::input[1]')
this.confirmpassword = page.locator('//label[text()="Confirm Password"]/following::input[1]')
this.savebutton = page.locator('//button[@type="submit" and contains(@class,"oxd-button") and text()=" Save "]')

}

async clickaddbutton() {
await this.addbutton.click()

}
async clickuserrole() {
await this.userrole.click()

}
 async clickemployeename(){
 await this.employeename.click()

 }
  async clickstatus(){
  await this.status.click()

  }

  async fillusername(username){
  await this.username.fill(username)
  }
async fillpassword (password){
 await this.password.fill(password)
}
async fillconfirmpassword(confirmpassword){
await this.confirmpassword.fill(confirmpassword)
}
async clicksavebutton(){
await this.savebutton.click()

}


}
