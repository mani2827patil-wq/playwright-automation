import { urlToHttpOptions } from "url";

export class LoginPage {

    constructor(page) {
        this.page= page 
        this.emailInput= page.getByPlaceholder('E-Mail Address')
        this.passwordInput=page.getByPlaceholder('Password')
        this.loginButton= page.getByRole('button', {name: 'Login'})
     
    }

    async navigateToLoginPage() {
        await this.page.goto('https://ecommerce-playground.lambdatest.io/index.php?route=account/login');
    }
   
    async fillLoginForm(email, password) {
       await this.emailInput.fill(email);
       await this.passwordInput.fill(password);
    }
    
    async clickLogin() {
        await this.loginButton.click();
    }
 }
