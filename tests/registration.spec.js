const {test, expect} = require('@playwright/test');
const { HomePage } = require('../pageobject/HomePage');
const { LoginPage } = require('../pageobject/LoginPage');
const { RegistrationPage } = require('../pageobject/RegistrationPage');
const { AccountSuccessPage } = require('../pageobject/AccountSuccessPage');
const { MyAccountPage } = require('../pageobject/MyAccountPage');
const { LogoutPage } = require('../pageobject/LogoutPage');
import generateRandomEmail from '../utils/utils.js'; 


test('registration test', async ({ page }) => {

    const firstName = 'John';
    const lastName = 'Doe';
   const email = generateRandomEmail();
   console.log('Generated Email:', email);

    //const homePage = new HomePage(page);
     //await homePage.navigateToHomePage();
     //await homePage.clickMyAccount();
     //await homePage.clickRegister();

    const registrationPage = new RegistrationPage(page);
    await registrationPage.navigateToRegistrationPage();
    await registrationPage.fillRegistrationForm(firstName, lastName, email, '1234567890', 'password123', 'password123');
    await registrationPage.clickSubscribe();
    await registrationPage.clickPrivacyPolicy();
    await registrationPage.clickContinue();

    const accountSuccessPage = new AccountSuccessPage(page);
    await accountSuccessPage.validateSuccessMessage();
    await accountSuccessPage.clickContinue();

    const myAccountPage = new MyAccountPage(page);
    await myAccountPage.validatemyAccountPage();
    await myAccountPage.clickLogout();

    const logoutPage = new LogoutPage (page);
    await logoutPage.validateLogoutMessage();
    await logoutPage.clickLogin();

    const loginPage = new LoginPage(page);
    await loginPage.fillLoginForm(email, 'password123');
    await loginPage.clickLogin();


});

