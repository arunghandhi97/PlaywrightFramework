import { test } from '../fixtures/testFixture';

test.beforeEach(async ({ page }) => {
    console.log('===== Test Started =====');
});

test.afterEach(async ({ page }, testInfo) => {

    if (testInfo.status !== testInfo.expectedStatus) {
        await page.screenshot({
            path: `screenshots/${testInfo.title}.png`,
            fullPage: true
        });
    }

    console.log('===== Test Completed =====');
});