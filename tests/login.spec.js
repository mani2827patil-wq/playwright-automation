import { test } from '@playwright/test';
import { LoginPage } from '../pageobject/LoginPage';
import { RegistrationPage } from '../pageobject/RegistrationPage';
import generateRandomEmail from '../utils/utils.js'; 


test('login test', async ({ page }) => {

const email = generateRandomEmail();
const password = 'password123'

  const loginPage= new LoginPage(page); 

  await loginPage.navigateToLoginPage();
  await loginPage.fillLoginForm(email, password);
  await loginPage.clickLogin();

});