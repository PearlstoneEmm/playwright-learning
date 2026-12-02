import {test as base, expect, request} from '@playwright/test'

import { OrangeLogin } from '../pages/OrangeLogin.page'
import { OrangeDash } from '../pages/OrangeDash.page';
import { ApiUtils } from '../utils/api.utils';
import { AdminScreen } from '../pages/adminScreen.page';
import { sauceLogin } from '../pages/sauceLogin.page';
import { PracticeFormPage } from '../pages/PracticeFormPage';


type MyFixtures = {
    orangeLogFixture: OrangeLogin;
    orangeDashFixture: OrangeDash;
    apiUtilsFixture: ApiUtils;
    adminScreenFixture: AdminScreen;
    sauceLoginFixture: sauceLogin;
    practiceFormFixture: PracticeFormPage;
}


export const test = base.extend<MyFixtures>({

    orangeLogFixture: async({page},use) => {
        await use(new OrangeLogin(page)); 
    },

     orangeDashFixture: async({page},use) => {
        await use(new OrangeDash(page)); 
    },
    apiUtilsFixture: async({request},use) => {
        await use(new ApiUtils(request)); 
    },
    adminScreenFixture: async({page},use) => {
        await use(new AdminScreen(page)); 
    },
    sauceLoginFixture: async({page},use) => {
        await use(new sauceLogin(page)); 
    },
    practiceFormFixture: async ({ page }, use) => {
    await use(new PracticeFormPage(page));
    }
})

export{expect} from '@playwright/test'