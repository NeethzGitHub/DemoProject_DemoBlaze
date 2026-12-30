import {test,expect} from '@playwright/test'
import {LoginPage} from '../pages/LoginPage'
import data from '../utils/TestData.json'

test('Verify user login with valid username and valid password',async({page})=>{
    const loginUser=new LoginPage(page)
    await loginUser.navigateToUrl()
    await expect(loginUser.loginLinkInLaunchPage).toBeVisible()
    await loginUser.loginToDemoBlaze(data.validusername,data.validpassword)
    await expect(loginUser.welcomeText).toContainText(data.validusername)

})

test('Verify user login with valid username and invalid password',async({page})=>{
    const loginUser=new LoginPage(page)
    await loginUser.navigateToUrl()
    await expect(loginUser.loginLinkInLaunchPage).toBeVisible()
    await loginUser.loginToDemoBlaze(data.validusername,data.invalidpassword)
    loginUser.page.on('dialogue',async({dialogue})=>{
        expect(dialogue.message()).toBe('Wrong password.')
        await dialogue.accept()
    })

})

test('Verify user login with invalid username and valid password',async({page})=>{
    const loginUser=new LoginPage(page)
    await loginUser.navigateToUrl()
    await expect(loginUser.loginLinkInLaunchPage).toBeVisible()
    await loginUser.loginToDemoBlaze(data.invalidusername,data.validpassword)
    loginUser.page.on('dialogue',async({dialogue})=>{
        expect(dialogue.message()).toBe('User does not exist.')
        await dialogue.accept()
    })

})

test('Verify user login with invalid username and invalid password',async({page})=>{
    const loginUser=new LoginPage(page)
    await loginUser.navigateToUrl()
    await expect(loginUser.loginLinkInLaunchPage).toBeVisible()
    await loginUser.loginToDemoBlaze(data.invalidusername,data.invalidpassword)
    loginUser.page.on('dialogue',async({dialogue})=>{
        expect(dialogue.message()).toBe('User does not exist.')
        await dialogue.accept()
    })

})

test('Verify login logout flow',async({page})=>{
    const loginUser=new LoginPage(page)
    await loginUser.navigateToUrl()
    await expect(loginUser.loginLinkInLaunchPage).toBeVisible()
    await loginUser.loginToDemoBlaze(data.validusername,data.validpassword)
    await expect(loginUser.welcomeText).toContainText(data.validusername)
    await loginUser.logoutFromDemoBlaze()
    await expect(loginUser.loginLinkInLaunchPage).toBeVisible()
})