import { Page, Locator } from '@playwright/test';

export class HomePage {

    readonly page: Page;
    readonly home: Locator;
    readonly greyJacket: Locator;

    constructor(page: Page) {

        this.page = page;

        this.home = page.locator("//ul[@id='main-menu']//a[text()='Home']");

        this.greyJacket = page.locator("//h3[text()='Grey jacket']");
    }

    async clickHome() {
        await this.home.click();
    }

    async clickGreyJacket() {
        await this.greyJacket.click();
    }
}