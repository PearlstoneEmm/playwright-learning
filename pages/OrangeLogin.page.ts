import {Page, Locator} from '@playwright/test'

export class OrangeLogin {
    readonly page: Page;
    readonly user: Locator;
    readonly pass: Locator;
    readonly loginBut: Locator;
    readonly failAlert: Locator;
    readonly logImg: Locator;

    constructor (page:Page){
        this.page = page;
        this.user = page.getByPlaceholder('Username');
        this.pass = page.getByPlaceholder('Password');
        this.loginBut = page.locator('//*[@id="app"]/div[1]/div/div[1]/div/div[2]/div[2]/form/div[3]/button');
        this.failAlert = page.getByRole('alert');
        this.logImg = page.locator('//*[@id="app"]/div[1]/div/div[1]/div/div[1]/img');
    }

    async creds(un: string, pw: string){
        console.log(process.env.ADMIN_USER);
        console.log(process.env.ADMIN_PASSWORD);
        await this.user.fill(un);
        await this.pass.fill(pw);
    }

    async waitForLoginPage() {
    await this.logImg.waitFor({ state: 'visible', timeout: 30000 });
    }

    async getPageTitle() {
    const title = await this.page.title();
    console.log('Page Title:', title);
    }
    
    async navigate() {
        
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

}
    async clickLogin(){
        await this.loginBut.click();
    }
}