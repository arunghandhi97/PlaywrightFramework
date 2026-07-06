import { Page, Locator } from '@playwright/test';

export class LoginPage {

    readonly page: Page;
    readonly email: Locator;
    readonly password: Locator;
    readonly signInButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.email = page.locator("//input[@id='customer_email']");

        this.password = page.locator("//input[@id='customer_password']");

        this.signInButton = page.locator("//input[@value='Sign In']");    }

    async login(email: string, password: string) {
        await this.email.fill(email);
        await this.password.fill(password);
        await this.signInButton.click();
    }
}