import {Page, FrameLocator, Locator} from '@playwright/test';

export class CheckboxPage {

    readonly page: Page;
    readonly chceckboxes: Locator;

    constructor(page: Page){

        this.page = page;
        this.chceckboxes = page.locator('//*[@id="checkboxes"]/input[1]');

    }
     
    async navigate(){
        await this.page.goto('https://the-internet.herokuapp.com/checkboxes');

    }

    async selectCheckbox(index: number){
        await this.chceckboxes.nth(index).check();
    }

    async unselectCheckbox(index: number){
        await this.chceckboxes.nth(index).uncheck();
    }

    async isChecked(index: number) {
        return await this.chceckboxes.nth(index).isChecked();
    }

    async getCheckboxCount(){
        return await this.chceckboxes.count();
    }
}