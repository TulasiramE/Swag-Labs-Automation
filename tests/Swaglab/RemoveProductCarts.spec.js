import {test,expect} from "@playwright/test"; 
import swagLogin from "../../pageObject/swagLoginPo";
let LoginPage;
test.beforeEach(async({page})=>{
    LoginPage=new swagLogin(page);
    await LoginPage.swagNavigation()
    await LoginPage.LoginForm(process.env.SWAG_USERNAME,process.env.SWAG_PASSWORD)
})
test("verify the adding products",async({page})=>{
    await LoginPage.successMsg();
    await page.locator('(//button[@class="btn_primary btn_inventory"])[1]').click();
    await page.locator('(//button[@class="btn_primary btn_inventory"])[3]').click();
    await page.waitForTimeout(1000);
    await page.locator('//a[@href="./cart.html"]').click()
    await page.waitForTimeout(1000); 
    await expect(page.locator('//div[text()="Your Cart"]')).toBeVisible();
    await expect(page.locator('//div[text()="Sauce Labs Backpack"]')).toBeVisible();
    await expect(page.locator('//div[text()="Sauce Labs Fleece Jacket"]')).toBeVisible();
    await page.waitForTimeout(2000);
    await page.locator('(//button[text()="REMOVE"])[2]').click(); 
    await page.waitForTimeout(1000); 
    await expect(page.locator('//div[text()="Sauce Labs Fleece Jacket"]')).not.toBeVisible();

});
