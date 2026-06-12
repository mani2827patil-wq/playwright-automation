const {test} = require('@playwright/test');
const { HomePage } = require('../pageobject/HomePage');
const { RegistrationPage } = require('../pageobject/RegistrationPage');

test('add to cart test', async ({ page }) => {

    const homePage = new HomePage(page);
    await homePage.navigateToHomePage();
    await homePage.clickSearch();
 

});