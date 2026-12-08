import {page, expect} from '@playwright/test';

export class HomePage {

  constructor(page) {
    this.page = page;
    this.signInLink = page.locator(`a[data-test="nav-sign-in"]`);
  }

  async navigateToSignInPage() 
  {
    await this.signInLink.click();    
  }
}