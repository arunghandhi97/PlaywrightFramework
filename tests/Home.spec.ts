import { test, expect } from '../fixtures/testFixture';
import { HomePage } from '../pages/HomePage';

test('Verify user can open Grey Jacket', async ({ page, loginPage }) => {

    const homePage = new HomePage(page);

    await page.goto(process.env.BASE_URL!);

    await loginPage.login(
        process.env.LOGIN_EMAIL!,
        process.env.LOGIN_PASSWORD!
    );

    await homePage.clickHome();

    await homePage.clickGreyJacket();

    await expect(page).toHaveURL(/grey-jacket/);
});