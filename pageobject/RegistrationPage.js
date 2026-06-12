

export class RegistrationPage{
    

    constructor(page) {
        this.page= page   
        this.registerLink= page.getByRole('link', {name: 'Register'})
        this.firstNameInput= page.getByPlaceholder('First Name');
        this.lastNameInput= page.getByPlaceholder('Last Name');
        this.emailInput = page.getByPlaceholder('E-Mail');
        this.telephoneInput= page.getByPlaceholder('Telephone');
        this.passwordInput= page.getByRole('textbox', { name: 'Password*' });
        this.confirmPasswordInput= page.getByRole('textbox', { name: 'Password Confirm*' });
        this.subscribeCheckbox=page.getByText('Yes');
        this.privacyPolicyCheckbox = page.getByText('I have read and agree to the Privacy Policy');
        this.continueButton= page.getByRole('button', {name: 'Continue'});
    
    }
   
    async navigateToRegistrationPage() {
        await this.page.goto('https://ecommerce-playground.lambdatest.io/index.php?route=account/register');
    }
    
    async fillRegistrationForm(firstName, lastName, email, telephone, password, confirmPassword){

     await this.firstNameInput.fill(firstName)
     await this.lastNameInput.fill(lastName)
     await this.emailInput.fill(email)
     await this.telephoneInput.fill(telephone)
     await this.passwordInput.fill(password)
     await this.confirmPasswordInput.fill(confirmPassword)
     
    }
    async clickSubscribe(){
    await this.subscribeCheckbox.check();
}
    async clickPrivacyPolicy(){
        return await this.privacyPolicyCheckbox.check()
    }
     
    async clickContinue(){
        await this.continueButton.click()
    }
}
