import {Page, Locator } from '@playwright/test'

export class loginPage{
    
    readonly page: Page;
    readonly userName: Locator;
    readonly passWord: Locator;
    readonly loginButton: Locator;

    constructor(page:Page){
        this.page = page;
        this.userName = page.getByLabel('Username');
        this.passWord = page.getByLabel('Password');
        this.loginButton = page.getByLabel('Login');
    }

    async navigate(){
        await this.page.goto('https://www.saucedemo.com/');
        console.log('User landed successfully');
    }

    async enterCreds(userName: string, passWord: string){
        await this.userName.fill(userName);
        await this.passWord.fill(passWord);

    }

    async clickLogin(){
        await this.loginButton.click();
    }
}
