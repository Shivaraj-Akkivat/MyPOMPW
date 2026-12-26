import { Test_Data } from '../data/testData';
import {test, expect} from '../fixtures/pageObjectFixtures';

test("Validate Login Page",async ({page,loginPage})=>{

    await page.goto(Test_Data.urls.inventory);
});   


test("Validate ProductsPage",async ({page,productPage,loginPage})=>{
    await page.goto(Test_Data.urls.inventory);
    await productPage.OpenandCloseBergerMenu();
    await productPage.clickAddToCart();
    await expect(productPage.badgeCart).toHaveText('1');
    await productPage.clickCartIcon();
    await expect(page).toHaveURL(Test_Data.urls.cart);
});

test("Validate Cart Page",async ({page,loginPage,productPage,cartPage})=>{
    await page.goto(Test_Data.urls.inventory);
    await productPage.clickAddToCart();
    await expect(productPage.badgeCart).toHaveText('1');
    await productPage.clickCartIcon();
    await expect(page).toHaveURL(Test_Data.urls.cart);
    await cartPage.OpenandCloseBergerMenu();
    await expect(cartPage.cartProduct).toHaveText('Sauce Labs Backpack');
});