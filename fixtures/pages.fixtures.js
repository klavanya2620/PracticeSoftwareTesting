import { test as base, createBdd } from 'playwright-bdd';
import { LoginPage } from '../pages/loginPage';
import {AccountPage} from '../pages/accountPage';
import {HomePage} from '../pages/homePage';
import {AdminPage} from '../pages/adminPage';

/**
 * Add one line here for every page object fixture.
 * @typedef {Object} MyFixtures
 * @property {import('../pages/loginPage').LoginPage} loginPage
 * @property {import('../pages/accountPage').AccountPage} accountPage
 * @property {import('../pages/homePage').HomePage} homePage
 * @property {import('../pages/adminPage').AdminPage} adminPage
 */

/**
 * @typedef {import('@playwright/test').PlaywrightTestArgs &
 *           import('@playwright/test').PlaywrightTestOptions &
 *           MyFixtures} TestFixtures
 * @typedef {import('@playwright/test').PlaywrightWorkerArgs &
 *           import('@playwright/test').PlaywrightWorkerOptions} WorkerFixtures
 */

/** @type {import('@playwright/test').TestType<TestFixtures, WorkerFixtures>} */

export const test = base.extend({
  loginPage: async ({ page }, use) => {  await use(new LoginPage(page)); },
  homePage: async ({ page }, use) => { await use(new HomePage(page)); },
  adminPage: async ({ page }, use) => { await use(new AdminPage(page)); },
  accountPage: async ({ page }, use) => { await use(new AccountPage(page)); }
});

export const { Given, When, Then } = createBdd(test);
