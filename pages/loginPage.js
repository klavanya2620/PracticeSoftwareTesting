import {page, expect} from '@playwright/test';

export class LoginPage{
  constructor(page){
    this.page = page;
    this.header = page.getByRole('heading', { name: 'Login', level:3 });
    this.emailInput = page.locator(`#email`);
    this.passwordInput = page.locator(`#password`);
    this.loginButton = page.locator(`.btnSubmit`);
    this.emailError = page.locator(`#email-error div`);
    this.passwordError = page.locator(`#password-error div`);
    this.loginError = page.locator('div[data-test="login-error"] div');  
  }

  async login(email, password){
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async getEmailError(){
    return await this.emailError.textContent(); 
  }

  async getPasswordError(){
    return await this.passwordError.textContent(); 
  }

  async getLoginError(){
    return await this.loginError.textContent(); 
  }

  async getHeaderText(){
    return await this.header.textContent();
  }

}