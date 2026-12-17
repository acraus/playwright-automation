import { test, expect } from '../../fixtures/automation-exercise';
import { HomePage } from '../../pages/automation-exercise/HomePage';
import { LoginPage } from '../../pages/automation-exercise/LoginPage';
import { SignupPage } from '../../pages/automation-exercise/SignupPage';
import { AccountPage } from '../../pages/automation-exercise/AccountPage';

test.beforeEach(async ({ page }) => {
  const home = new HomePage(page);
  await home.openHome();
  await expect(home.logo).toBeVisible();
  await expect(home.featuredProducts).toBeVisible();
  await home.openLogin();
});

test('TC01 - Register User', async ({ page, user }) => {
  const login = new LoginPage(page);
  const signup = new SignupPage(page);
  const account = new AccountPage(page);

  await expect(login.signupHeading).toBeVisible();
  await login.signup(user.name, user.email);
  await expect(signup.heading).toBeVisible();
  await expect(signup.name).toHaveValue(user.name);
  await expect(signup.email).toHaveValue(user.email);
  await expect(signup.email).toBeDisabled();
  await signup.fillDetails(user);
  await expect(signup.newsletter).toBeChecked();
  await expect(signup.specialOffers).toBeChecked();
  await signup.createAccount();
  await expect(account.createdHeading).toBeVisible();
  await account.continue();
  await expect(account.loggedInUser).toContainText(`Logged in as ${user.name}`);
  await account.deleteAccount();
  await expect(account.deletedHeading).toBeVisible();
  await account.continue();
  await expect(page).toHaveURL(/automationexercise\.com\/$/);
});

test('TC02 - Login User with correct email and password', async ({ page, registeredUser }) => {
  const login = new LoginPage(page);
  const account = new AccountPage(page);
  await expect(login.loginHeading).toBeVisible();
  await login.login(registeredUser.email, registeredUser.password);
  await expect(account.loggedInUser).toContainText(`Logged in as ${registeredUser.name}`);
  await account.deleteAccount();
  await expect(account.deletedHeading).toBeVisible();
});

test('TC03 - Login User with incorrect email and password', async ({ page, user }) => {
  const login = new LoginPage(page);
  await expect(login.loginHeading).toBeVisible();
  await login.login(user.email, 'IncorrectPassword!');
  await expect(login.loginError).toBeVisible();
  await expect(page).toHaveURL(/\/login$/);
});

test('TC04 - Logout User', async ({ page, registeredUser }) => {
  const login = new LoginPage(page);
  await expect(login.loginHeading).toBeVisible();
  await login.login(registeredUser.email, registeredUser.password);
  await expect(login.loggedInUser).toContainText(`Logged in as ${registeredUser.name}`);
  await login.logout();
  await expect(page).toHaveURL(/\/login$/);
  await expect(login.loginHeading).toBeVisible();
  await expect(login.loggedInUser).toHaveCount(0);
});

test('TC05 - Register User with existing email', async ({ page, registeredUser }) => {
  const login = new LoginPage(page);
  await expect(login.signupHeading).toBeVisible();
  await login.signup(registeredUser.name, registeredUser.email);
  await expect(login.signupError).toBeVisible();
});
