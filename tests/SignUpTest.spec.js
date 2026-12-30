import {test, expect} from '@playwright/test';
import { SignUpPage } from '../pages/SignUpPage';
import data from '../utils/TestData.json'

test('Verify successful Sign Up of user', async ({page}) => {
  
    const signUpUser = new SignUpPage(page);
    await signUpUser.navigateToDemoApp();
    await expect(signUpUser.signUpTextInLaunchPage).toBeVisible();  
    await signUpUser.fillSignUpForm(data.validusername,data.validpassword)

});

test('Verify closing of Sign Up', async ({page}) => {
  
    const signUpUser = new SignUpPage(page);
    await signUpUser.navigateToDemoApp();
    await expect(signUpUser.signUpTextInLaunchPage).toBeVisible();  
    await signUpUser.closeSignUp(data.validusername,data.validpassword)

});
