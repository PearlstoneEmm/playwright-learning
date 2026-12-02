import {test, expect} from '../Fixtures/fixtures'
import { ApiUtils } from '../utils/api.utils'

test.describe('APIValidations', () => {
    
test('VerifyGetEndPoint', async({apiUtilsFixture}) => {
    
    // const ap = new ApiUtils(request);

    const response = await apiUtilsFixture.getEndPoint('/posts/10');

    expect(response.status()).toBe(200);

    const responeBody = await response.json();

    console.log(responeBody);
} )

test('VerifyPostEndPoint', async({request}) => {
    
    const ap = new ApiUtils(request);

    const payload = {
        title: 'Playwright Automation',
        body: 'Playwright Automation training',
        userId: '10'
    }
    const response = await ap.postEndPoint(`/posts`, payload);

    expect(response.status()).toBe(201);

    const responeBody = await response.json();

    console.log(responeBody);

    expect(responeBody.title).toBe(payload.title);

    expect(responeBody.body).toBe(payload.body);

    console.log(responeBody.body);
} )

test('VerifyDeleteEndPoint', async({request}) => {
    
    const ap = new ApiUtils(request);

    const response = await ap.DeleteEndPoint(`/posts/10`);

    expect(response.status()).toBe(200);

    const responeBody = await response.json();

    console.log(responeBody);
} )
})
