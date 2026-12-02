import { Page, Locator} from '@playwright/test'


export class sauceLogin {


    readonly page: Page;
    readonly userName: Locator;
    readonly passWord: Locator;
    readonly loginButton: Locator;
    readonly cartIcon: Locator;


    constructor(page:Page){

        this.page = page;
        this.userName = this.page.getByRole('textbox', {name: 'Username'});
        this.passWord = this.page.getByRole('textbox', {name: 'Password'});
        this.loginButton = this.page.getByRole('button', {name: 'Login'});
        this.cartIcon = this.page.getByText('Swag Labs');

    }
    async loginUser(UN: string, PW: string){
        this.userName.fill(UN);
        this.passWord.fill(PW);
    }

    async navigate(){

        const baseURL = 'https://www.saucedemo.com/';

        await this.page.goto(baseURL);
    }
}