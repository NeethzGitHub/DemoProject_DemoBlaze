import {test,expect} from '@playwright/test'
import {AddToCartPage} from '../pages/AddToCartPage'
import data from '../utils/TestData.json'

test('Verify Add to Cart of a product in home screen',async({page})=>{
    const purchase1=new AddToCartPage(page)
    await purchase1.navigateToUrl()
    await expect(purchase1.loginLinkInLaunchPage).toBeVisible()
    await purchase1.loginToDemoBlaze(data.validusername,data.validpassword)
    await expect(purchase1.welcomeText).toContainText(data.validusername)
    await purchase1.addProductToCart()
    purchase1.page.on('dialogue',async({dialogue})=>{
        expect(dialogue.message()).toBe('Product added.')
        await dialogue.accept()
    })

})

test('Verify purchase of product under Phones category',async({page})=>{
    const purchase2=new AddToCartPage(page)
    await purchase2.navigateToUrl()
    await expect(purchase2.loginLinkInLaunchPage).toBeVisible()
    await purchase2.loginToDemoBlaze(data.validusername,data.validpassword)
    await expect(purchase2.welcomeText).toContainText(data.validusername)
    await purchase2.addMobileToCart()
    purchase2.page.on('dialogue',async({dialogue})=>{
        expect(dialogue.message()).toBe('Product added.')
        await dialogue.accept()
    })
    await purchase2.purchaseProduct()
    await expect(purchase2.thankyouformessagetext).toContainText('Thank you for your purchase!')

})

test('Verify purchase of product under Monitors category',async({page})=>{
    const purchase3=new AddToCartPage(page)
    await purchase3.navigateToUrl()
    await expect(purchase3.loginLinkInLaunchPage).toBeVisible()
    await purchase3.loginToDemoBlaze(data.validusername,data.validpassword)
    await expect(purchase3.welcomeText).toContainText(data.validusername)
    await purchase3.addMonitorToCart()
    purchase3.page.on('dialogue',async({dialogue})=>{
        expect(dialogue.message).toBe("Product added.")
        dialogue.accept()
    })
    await purchase3.purchaseProduct()
    await expect(purchase3.thankyouformessagetext).toContainText('Thank you for your purchase!')

})