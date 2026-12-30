import { test,expect } from "@playwright/test";

export class SignUpPage {
  constructor(page) {
    this.page = page;
    this.signUpTextInLaunchPage=page.locator("//a[@id='signin2']")
    this.signUpLabelInPopup=page.locator("//h5[@id='signInModalLabel']")
    this.signUpUsernameField=page.locator("//input[@id='sign-username']")
    this.signUpPasswordField=page.locator("//input[@id='sign-password']")
    this.signUpButtonInPopup=page.locator("//button[text()='Sign up']")
    this.closeButtonInPopup=page.getByText('Close').nth(1)
  }

  async navigateToDemoApp() {
    await this.page.goto('https://www.demoblaze.com/');
  }

   async fillSignUpForm(username, password) {

    await this.signUpTextInLaunchPage.click();
    await expect(this.signUpLabelInPopup).toBeVisible();

    await this.signUpUsernameField.fill(username)
    await this.signUpPasswordField.fill(password)
    await this.signUpButtonInPopup.click()

    this.page.on('dialogue',async({dialogue})=>{
        expect(dialogue.message()).toBe('Sign up successful.')
        await dialogue.accept()
    })

   }

   async closeSignUp(username, password){

    await this.signUpTextInLaunchPage.click();
    await expect(this.signUpLabelInPopup).toBeVisible();

    await this.signUpUsernameField.fill(username)
    await this.signUpPasswordField.fill(password)
    
     await this.closeButtonInPopup.click()

   }

}