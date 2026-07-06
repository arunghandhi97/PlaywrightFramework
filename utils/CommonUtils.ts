import { Page } from '@playwright/test';

export class CommonUtils {

    constructor(private page: Page) {}

    async navigate(url: string) {
        await this.page.goto(url);
    }

    async getPageTitle() {
        return await this.page.title();
    }

    async refreshPage() {
        await this.page.reload();
    }

    async goBack() {
        await this.page.goBack();
    }

    async goForward() {
        await this.page.goForward();
    }
}