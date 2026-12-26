import {Page, Locator} from "@playwright/test";
import { BasePage } from "./basePage";

export class ProductPage extends BasePage
{
    page:Page;
    addToCartButton:Locator;
    badgeCart:Locator;
    cartIcon:Locator;

    constructor(page:Page){
        super(page);
        this.page = page;
        this.addToCartButton = page.locator('#add-to-cart-sauce-labs-backpack');
        this.badgeCart = page.locator('.shopping_cart_badge');
        this.cartIcon = page.locator('.shopping_cart_link');
    }

    async clickAddToCart()
    {
        await this.addToCartButton.click();
    }   

    async clickCartIcon()
    {
        await this.cartIcon.click();
    }   

}