export class HomePage {

    constructor(page) {
        this.page = page
        this.specialsLink = page.getByRole('link', { name: ' Special' });
        this.myAccountMenu = page.locator('.nav-item dropdown dropdown-hoverable').filter({ hasText: 'My account' }).first();
        this.registerOption = page.locator('.mz-sub-menu-96 dropdown-menu').filter({ hasText: 'Register' });
        this.searchBox = page.getByRole('textbox', { name: 'Search For Products' })
        this.searchButton = page.getByRole('button', { name: 'Search' });
    }

    async navigateToHomePage(){
        await this.page.goto('https://ecommerce-playground.lambdatest.io/index.php?route=common/home');
    }

    async clickMyAccount() {
       
      await this.myAccountMenu.hover({ force: true });
    }

     async clickRegister() {
        await this.registerOption.click();
    }

    async clickSpecialMenu() {
        await this.specialsLink.click();
    }

    async clickSearch(){
        await this.searchBox.fill('iPhone');
        await this.searchButton.click();
        
    }

    

   
}