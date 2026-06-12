const { expect } = require('@playwright/test');


export class MyAccountPage {

    constructor(page) {
        this.page = page
        this.myAccount  = page.locator('h2:has-text("My Account")');
        this.logout = page.getByRole('link', {name: 'Logout'});
    }

    async validatemyAccountPage() {
            await expect(this.myAccount).toBeVisible();
        }


    async clickLogout() {
    await this.logout.click();
}
}