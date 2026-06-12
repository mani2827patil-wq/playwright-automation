const { expect } = require('@playwright/test');
export class AccountSuccessPage {

    constructor(page) {
        this.page = page
        this.successMessage = page.getByRole('heading', { name: 'Your Account Has Been Created!'});
        this.continueButton = page.getByRole('link', { name: 'Continue' });
    }

    async validateSuccessMessage() {
        await expect(this.successMessage).toBeVisible();}

    async clickContinue() {
        await this.continueButton.click();
    }

}