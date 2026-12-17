import { test, expect } from '../../fixtures/automation-exercise';
import { type Page } from '@playwright/test';
import { type TestUser } from '../../data/automation-exercise-user';
import { HomePage } from '../../pages/automation-exercise/HomePage';
import { LoginPage } from '../../pages/automation-exercise/LoginPage';
import { SignupPage } from '../../pages/automation-exercise/SignupPage';
import { AccountPage } from '../../pages/automation-exercise/AccountPage';
import { CartPage } from '../../pages/automation-exercise/CartPage';
import { CheckoutPage } from '../../pages/automation-exercise/CheckoutPage';
import { PaymentPage } from '../../pages/automation-exercise/PaymentPage';

test.beforeEach(async ({ page }) => {
  const home = new HomePage(page);
  await home.openHome();
  await expect(home.logo).toBeVisible();
  await expect(home.featuredProducts).toBeVisible();
});

async function registerThroughUI(page: Page, user: TestUser) {
  const login = new LoginPage(page);
  const signup = new SignupPage(page);
  const account = new AccountPage(page);
  await expect(login.signupHeading).toBeVisible();
  await login.signup(user.name, user.email);
  await expect(signup.heading).toBeVisible();
  await signup.fillDetails(user);
  await signup.createAccount();
  await expect(account.createdHeading).toBeVisible();
  await account.continue();
  await expect(account.loggedInUser).toContainText(`Logged in as ${user.name}`);
}

async function addProductAndOpenCart(page: Page) {
  const home = new HomePage(page);
  const product = await home.productAt(0);
  await home.addProduct(0);
  await home.cartModal.continueShopping();
  await home.openCart();
  const cart = new CartPage(page);
  await expect(cart.breadcrumb).toHaveText('Shopping Cart');
  await expect(cart.row(product.id)).toBeVisible();
  return product;
}

async function completeOrder(page: Page, user: TestUser, product: { id: string; name: string; price: number }) {
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);
  const payment = new PaymentPage(page);
  const account = new AccountPage(page);
  await cart.proceedToCheckout();
  await expect(checkout.addressHeading).toBeVisible();
  const address = [
    `Mr. ${user.firstname} ${user.lastname}`, user.company, user.address1, user.address2,
    `${user.city} ${user.state} ${user.zipcode}`, user.country, user.mobile_number,
  ];
  await expect(checkout.deliveryAddress).toHaveText(address);
  await expect(checkout.billingAddress).toHaveText(address);
  await expect(checkout.reviewHeading).toBeVisible();
  await expect(checkout.rows).toHaveCount(1);
  await expect(checkout.rows.locator('.cart_description h4')).toHaveText(product.name);
  await expect(checkout.rows.locator('.cart_quantity')).toHaveText('1');
  await expect(checkout.total).toHaveText(`Rs. ${product.price}`);
  await checkout.placeOrder('Fictional practice order.');
  await expect(page).toHaveURL(/\/payment$/);
  await payment.payWithDemoCard(user.name);
  // The current site redirects to a confirmation page after submitting payment.
  await expect(payment.orderPlaced).toBeVisible();
  await expect(payment.confirmation).toBeVisible();
  await account.deleteAccount();
  await expect(account.deletedHeading).toBeVisible();
  await account.continue();
}

test('TC14 - Place Order: Register while Checkout', async ({ page, user }) => {
  const cart = new CartPage(page);
  const product = await addProductAndOpenCart(page);
  await cart.proceedToCheckout();
  await expect(cart.registerLink).toBeVisible();
  await cart.registerOrLogin();
  await registerThroughUI(page, user);
  await cart.openCart();
  await expect(cart.row(product.id)).toBeVisible();
  await completeOrder(page, user, product);
});

test('TC15 - Place Order: Register before Checkout', async ({ page, user }) => {
  await new HomePage(page).openLogin();
  await registerThroughUI(page, user);
  const product = await addProductAndOpenCart(page);
  await completeOrder(page, user, product);
});

test('TC16 - Place Order: Login before Checkout', async ({ page, registeredUser }) => {
  const login = new LoginPage(page);
  await login.openLogin();
  await expect(login.loginHeading).toBeVisible();
  await login.login(registeredUser.email, registeredUser.password);
  await expect(login.loggedInUser).toContainText(`Logged in as ${registeredUser.name}`);
  const product = await addProductAndOpenCart(page);
  await completeOrder(page, registeredUser, product);
});
