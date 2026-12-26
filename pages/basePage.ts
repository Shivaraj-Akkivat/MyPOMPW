import {Page, Locator} from '@playwright/test';

export class BasePage
{
    page:Page;
    bergerMenu:Locator;
    closeIcon:Locator;

    constructor(page:Page)
    {
        this.page = page;
        this.bergerMenu = page.locator('#react-burger-menu-btn');
        this.closeIcon = page.locator('#react-burger-cross-btn');       
    }

    async OpenandCloseBergerMenu()
    {
        await this.bergerMenu.click();
        await this.page.waitForLoadState();
        await this.closeIcon.click();
    }
}