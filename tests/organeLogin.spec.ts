import {test, expect} from '../Fixtures/fixtures';
import { OrangeDash } from '../pages/OrangeDash.page';
import { users } from '../utils/users';
test.describe('LoginValidations', () =>{
    
    test.beforeEach('orangeLoginPass', async({orangeLogFixture, orangeDashFixture}) =>  {
    
    // console.log(process.env.ADMIN_USER);
    // console.log('Login Before Started');

    await orangeLogFixture.navigate();

    await orangeLogFixture.creds(users.admin.username,users.admin.password);

    await orangeLogFixture.clickLogin();

    await expect (orangeDashFixture.heading).toBeVisible();

    console.log('User Logged In Succefully');
    
    // const dashText = await orangeDashFixture.heading.innerText();
    // console.log("Page Header:", dashText);

    // await orangeLogFixture.getPageTitle();
    
});


test('AddUser', async({orangeDashFixture, adminScreenFixture}) => {
    // console.log(adminScreenFixture);
    const adminMenu = orangeDashFixture.adminButton;
    const sidePanelBtn = orangeDashFixture.sidePanelOpener;

    if (!(await adminMenu.isVisible())) {
    await sidePanelBtn.click();
    }

    await adminMenu.click();

    const adminH = adminScreenFixture.adminHeader;

    await expect(adminH).toBeVisible();
    console.log('User landed on Admin Page');

    await adminScreenFixture.addButton.click();
    await adminScreenFixture.selectUserRole(0);
    await adminScreenFixture.selectStatus(0);
    await adminScreenFixture.selectEmpName('a');
    // await adminScreenFixture.empNameSelector.getByText('Orange Test').click();
    // await adminScreenFixture.empNameSelector.click();
    
    await adminScreenFixture.enterEusername('Tester10@gmail.com', 1);
    await adminScreenFixture.enterEpassword('Ptest123!!GH', 0);
    await adminScreenFixture.enterEconfirmPass('Ptest123!!GH', 1);
    await adminScreenFixture.ESaveButton.click();
    // await expect(adminScreenFixture.page.getByText('SuccessSuccessfully Saved×')).toBeVisible();
    console.log('User Successfully Added');
})

});

test('OrganeLoginFail', async({orangeLogFixture}) => {

    test.setTimeout(60000);
    await orangeLogFixture.navigate();

    await orangeLogFixture.waitForLoginPage();

    await orangeLogFixture.creds('admin', '123');

    await orangeLogFixture.clickLogin();

    await expect(orangeLogFixture.failAlert).toBeVisible();

    console.log('Login is Failed as expected');

    await expect(orangeLogFixture.failAlert).toContainText('Invalid credentials');

    const alertText = await orangeLogFixture.failAlert.textContent();

    console.log('FaileText:', alertText);
});

test('test', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByRole('button', { name: ' Add' }).click();
  await page.getByText('-- Select --').first().click();
  await page.getByRole('textbox', { name: 'Type for hints...' }).click();
  await page.getByRole('textbox', { name: 'Type for hints...' }).fill('Orange Test');
  await page.getByText('-- Select --').click();
  await page.getByRole('textbox').nth(2).click();
  await page.getByRole('textbox').nth(2).fill('tester.tet.com');
  await page.getByRole('textbox').nth(3).click();
  await page.getByRole('textbox').nth(3).fill('PW12345!!');
  await page.getByRole('textbox').nth(3).press('Tab');
  await page.getByRole('textbox').nth(4).fill('PW12345!!');
  await page.getByRole('textbox').nth(3).click();
  await page.getByRole('textbox').nth(3).fill('PW12345!!a');
  await page.getByRole('textbox').nth(4).click();
  await page.getByRole('textbox').nth(4).fill('PW12345!!a');
  await page.getByRole('button', { name: 'Save' }).click();
});