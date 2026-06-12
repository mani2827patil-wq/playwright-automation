
const { expect } = require('@playwright/test');


export class LogoutPage {
    constructor(page) {
        this.page= page
        this.logoutMessage = page.getByRole('heading', { name: 'Account Logout' });
        this.logingButton= page.getByRole('link', {name: 'Login'});
    }

    async validateLogoutMessage() {
        await expect(this.logoutMessage).toBeVisible();
    }

    async clickLogin() {
        await this.logingButton.click();
    }



}