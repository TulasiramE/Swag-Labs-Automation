import {expect} from "@playwright/test"
class SwagLogin {
    constructor(page){
        this.page= page;
        this.username =page.locator('#user-name')
        this.password =page.locator('#password')
        this.button = page.locator('#login-button')
    }

    async swagNavigation(){
       await this.page.goto('https://www.saucedemo.com/v1/')
    }

    async LoginForm(name,password){
       await this.username.fill(name);
        await this.password.fill(password);
        await this.button.click()
    } 
    async successMsg(){
        await expect(this.page).toHaveURL("https://www.saucedemo.com/v1/inventory.html")
    }  
    async errorMsg(){
        await expect(this.page.locator("//h3")).toContainText("Epic sadface:")
    }
}
export default SwagLogin;