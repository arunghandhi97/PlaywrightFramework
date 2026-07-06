import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Verify user can login with valid credentials', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await page.goto(process.env.BASE_URL!);

   await loginPage.login(
    process.env.LOGIN_EMAIL!,
    process.env.LOGIN_PASSWORD!
);

    await expect(page).toHaveURL(/account/);
});