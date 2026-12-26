import {test as base} from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { ProductPage } from '../pages/productPage';
import { CartPage } from '../pages/cartPage';

type MyFixtures = {
    loginPage: LoginPage;
    productPage: ProductPage;
    cartPage: CartPage;
};

export const test = base.extend<MyFixtures>
({
    loginPage: async ({page}, use) =>
    {
        use(new LoginPage(page));
    },
    productPage: async ({page}, use) =>
    {
        use(new ProductPage(page));
    },
    cartPage: async ({page}, use) =>
    {
        use(new CartPage(page));
    }
});

export{expect} from '@playwright/test';
    












