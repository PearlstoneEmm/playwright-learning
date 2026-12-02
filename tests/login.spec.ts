import {test, expect} from '@playwright/test'

import { loginPage } from '../pages/login.page'

test('loginSauce', async({page}) => {
    
    const lp = new loginPage(page);

    await lp.navigate();
    
    await lp.enterCreds('standard_user','secret_sauce');

    await page.waitForTimeout(3000);

    await lp.clickLogin();

    console.log("Sauce Logged in");


});
