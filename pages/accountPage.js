import {page, expect} from '@playwright/test';

export class AccountPage{
  constructor(page){
    this.page = page;
    this.header = page.getByRole('heading', { name: 'My account', level: 1 });
  }

  async getHeaderText(){
    return await this.header.textContent();
  }

}