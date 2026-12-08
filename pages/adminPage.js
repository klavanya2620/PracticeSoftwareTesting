import {page, expect} from '@playwright/test';

export class AdminPage {
  constructor(page) {
    this.page = page;
    this.header = page.getByRole('heading', { name: 'Sales over the years', level: 1 });
  }
  async getHeaderText(){
  return await this.header.textContent();
  }

}