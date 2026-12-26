import { Test_Data } from '../data/testData';
import {test, expect} from '../fixtures/pageObjectFixtures';

test("Authenticate User",async ({page,loginPage})=>{

    await loginPage.openApplication();
    await loginPage.doLogin();
    await expect(page).toHaveURL(Test_Data.urls.inventory);
    await page.context().storageState({path:'auth.user.json'});
});   