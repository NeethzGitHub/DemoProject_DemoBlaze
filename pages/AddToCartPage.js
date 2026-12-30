import {test,expect} from '@playwright/test'
import data from '../utils/TestData.json'

export class AddToCartPage{
    constructor(page){
        this.page=page
        this.loginLinkInLaunchPage=page.locator("//a[text()='Log in']")
        this.loginUsernameField=page.locator("//input[@id='loginusername']")
        this.loginPasswordField=page.locator("//input[@id='loginpassword']")
        this.loginButton=page.locator("//button[text()='Log in']")
        this.welcomeText=page.locator("//a[@id='nameofuser']")
        this.product1=page.locator("//a[text()='Samsung galaxy s6']")
        this.product1AddToCartButton=page.locator("//a[text()='Add to cart']")
        this.mobilesCategoryLink=page.locator("//a[text()='Phones']")
        this.productPhone=page.locator("//a[text()='HTC One M9']")
        this.productPhoneAddToCartButton=page.locator("//a[text()='Add to cart']")
        this.cartLink=page.getByRole('link',{name:'Cart', exact: true})
        this.placeOrderButton=page.locator("//button[text()='Place Order']")
        this.placeordername=page.locator("//input[@id='name']")
        this.placeordercountry=page.locator("//input[@id='country']")
        this.placeordercity=page.locator("//input[@id='city']")
        this.placeordercard=page.locator("//input[@id='card']")
        this.placeordermonth=page.locator("//input[@id='month']")
        this.placeorderyear=page.locator("//input[@id='year']")
        this.purchasebutton=page.locator("//button[@onclick='purchaseOrder()']")
        this.placeorderformlabel=page.locator("//h5[@id='orderModalLabel']")
        this.monitorscategorylink=page.locator("//a[text()='Monitors']")
        this.productMonitor=page.locator("//a[text()='Apple monitor 24']")
        this.productmonitoraddtocartbutton=page.locator("//a[text()='Add to cart']")
        this.thankyouformessagetext=page.getByRole('heading', { name: 'Thank you for your purchase!' })
    }
    async navigateToUrl(){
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

    async addProductToCart(){
        await this.product1.click()
        await this.page.waitForLoadState('load')
        await this.product1AddToCartButton.click()
    }

    async addMobileToCart(){
        await this.mobilesCategoryLink.click()
        //how to validate the phone category page?
        await this.productPhone.click()
        await this.productPhoneAddToCartButton.click()

    }
    async purchaseProduct(){
        await this.cartLink.click()
        //await expect(this.placeOrderButton).toBeEnabled()
        await this.placeOrderButton.click()
        //await expect(this.placeorderformlabel).toBeVisible()
        await this.placeordername.fill(data.formName)
        await this.placeordercountry.fill(data.formCountry)
        await this.placeordercity.fill(data.formCity)
        await this.placeordercard.fill(data.formCard)
        await this.placeordermonth.fill(data.formMonth)
        await this.placeorderyear.fill(data.formYear)
        await this.purchasebutton.click()
    }
    async addMonitorToCart(){
        await this.monitorscategorylink.click()
        await this.productMonitor.click()
        await this.productmonitoraddtocartbutton.click()
    }
    
}