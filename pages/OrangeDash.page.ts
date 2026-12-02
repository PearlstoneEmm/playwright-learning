import {Page, Locator} from '@playwright/test'

export class OrangeDash {

    readonly page: Page;
    readonly heading: Locator;
    readonly adminButton: Locator;
    readonly sidePanelOpener: Locator
    

    constructor(page: Page){
        this.page  = page;
        this.heading = this.page.getByRole('heading', {name: 'Dashboard'});
        this.adminButton = this.page.getByRole('link', {name: 'Admin'});
        this.sidePanelOpener = this.page.getByRole('navigation', {name: 'client brand logo'}).getByRole('button');
        
    }


}