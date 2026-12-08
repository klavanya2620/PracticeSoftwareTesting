import { expect } from '@playwright/test';
import { Given, When, Then } from '../../fixtures/pages.fixtures.js';

Given(`The user is on the login page`, async ({ page, homePage, loginPage }) => {
  await page.goto('/');
  await homePage.navigateToSignInPage();
  await expect(loginPage.header).toHaveText('Login');
});

When(`The user logs in with {string} and {string}`, async ({ loginPage }, username, password) => {
  await loginPage.login(username, password);
});

Then(`Admin Dashboard is displayed`, async ({ adminPage }) => {
  await expect(adminPage.header).toHaveText('Sales over the years');
});

Then(`My Account is displayed`, async ({ accountPage }) => {
  await expect(accountPage.header).toHaveText('My account');
});

Then(`The error message for Email {string} is displayed`, async ({ loginPage }, message) => {
  await expect(loginPage.emailError).toHaveText(message);
});

Then(`The error message for Password {string} is displayed`, async ({ loginPage }, message) => {
  await expect(loginPage.passwordError).toHaveText(message);
});

Then(`The error message for Login {string} is displayed`, async ({ loginPage }, message) => {
  await expect(loginPage.loginError).toHaveText(message);
});
