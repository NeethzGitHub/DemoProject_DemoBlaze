import {test,expect} from '@playwright/test'

export class LoginPage {
  constructor(page) {
    this.page=page
    this.loginLinkInLaunchPage=page.locator("//a[text()='Log in']")
    this.loginUsernameField=page.locator("//input[@id='loginusername']")
    this.loginPasswordField=page.locator("//input[@id='loginpassword']")
    this.loginButton=page.locator("//button[text()='Log in']")
    this.welcomeText=page.locator("//a[@id='nameofuser']")
    this.logoutButton=page.locator("//a[@id='logout2']")
  }

  async navigateToUrl() {
    await this.page.goto('https://www.demoblaze.com/')
    await this.page.waitForLoadState('load')
    
  }

  async loginToDemoBlaze(uname,pwd){
    await this.loginLinkInLaunchPage.click()
    await expect(this.loginUsernameField).toBeVisible()
    await expect(this.loginPasswordField).toBeVisible()
    await expect(this.loginButton).toBeVisible()   
    await this.loginUsernameField.fill(uname)
    await this.loginPasswordField.fill(pwd)
    await this.loginButton.click()

  }
  async logoutFromDemoBlaze(){
    await this.logoutButton.click()
  }

}