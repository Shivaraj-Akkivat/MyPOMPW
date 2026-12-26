import {Page, Locator} from '@playwright/test';
import { BasePage } from './basePage';

export class CartPage extends BasePage
{
    page:Page;
    cartProduct:Locator; 

    constructor(page:Page)
    {
        super(page);
        this.page = page;
        this.cartProduct = page.locator('.inventory_item_name');
    }
}