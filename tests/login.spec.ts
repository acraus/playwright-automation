import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('valid credentials show a welcome message', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await expect(page).toHaveTitle('Playwright practice');
  await loginPage.login('alex', 'demo123');
  await expect(loginPage.message).toHaveText('Welcome, alex!');
  await expect(loginPage.loginButton).toBeDisabled();
});

test('invalid credentials allow the user to retry', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login('alex', 'wrong-password');
  await expect(loginPage.message).toHaveText('Invalid credentials');
  await expect(loginPage.loginButton).toBeEnabled();
});
