import {Page, Locator, expect} from '@playwright/test'


export class AdminScreen{

    readonly page: Page;
    readonly adminHeader: Locator;
    readonly addButton: Locator;
    readonly empName: Locator;
    // readonly empNameSelector: Locator;
    readonly EuserName: Locator;
    readonly EpassWord: Locator;
    readonly EconfpassWord: Locator;
    readonly ESaveButton: Locator;
    readonly userRole: Locator;
    readonly status: Locator;

    constructor(page:Page){
        this.page = page;
        this.adminHeader = this.page.getByRole('heading', { name: 'Admin' });
        this.userRole = this.page.getByText('-- Select --');
        this.status = this.page.getByText('-- Select --');
        this.empName = this.page.getByRole('textbox', { name: 'Type for hints...' });
        // this.empNameSelector = this.page.getByRole('listbox').getByRole('option').first(); 
        this.EuserName = this.page.locator('input.oxd-input.oxd-input--active');
        this.EpassWord = this.page.locator('input[type="password"]');
        this.EconfpassWord = this.page.locator('input[type="password"]');
        this.ESaveButton = this.page.getByRole('button', { name: 'Save' });
        this.addButton = this.page.getByRole('button', {name: ' Add' });
    }

    async selectStatus(index: number){
        await this.empName.nth(index).click();
    }
    async selectUserRole(index: number){
        await this.userRole.nth(index).click();
    }

    async selectEmpName(empName: string) {
    await this.empName.fill(empName);
    
    const firstResult = this.page.locator('.oxd-autocomplete-option').first();
    await firstResult.waitFor({ state: 'visible' });
    await firstResult.click();
    // await expect(this.page.getByRole('option', { name: empName })).toBeVisible();
    // await this.page.getByRole('option', { name: empName }).click();
}

async enterEusername(empName: string, index: number) {
    await this.EuserName.nth(index).fill(empName);
}

async enterEpassword(empPass: string, index: number) {
    await this.EpassWord.nth(index).fill(empPass);
}

async enterEconfirmPass(empCpass: string, index: number) {
    await this.EconfpassWord.nth(index).fill(empCpass);
}

}