import {test, expect} from '../Fixtures/fixtures'

test('ValidateLogin', async({sauceLoginFixture}) => {

    await sauceLoginFixture.navigate();

    await sauceLoginFixture.loginUser('standard_user', 'secret_user');

    const title = sauceLoginFixture.page.title();

    expect(sauceLoginFixture.cartIcon).toBeVisible();

    console.log('user Logged in ');

    // await expect(sauceLoginFixture.applogo).toContainText('Sauce Labs');

    // const head = sauceLoginFixture.applogo.innerText();
    
    // console.log(head);
});