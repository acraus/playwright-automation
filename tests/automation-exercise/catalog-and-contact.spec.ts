import { test, expect } from '../../fixtures/automation-exercise';
import { newTestUser } from '../../data/automation-exercise-user';
import { HomePage } from '../../pages/automation-exercise/HomePage';
import { ContactPage } from '../../pages/automation-exercise/ContactPage';
import { TestCasesPage } from '../../pages/automation-exercise/TestCasesPage';
import { ProductsPage } from '../../pages/automation-exercise/ProductsPage';
import { ProductDetailsPage } from '../../pages/automation-exercise/ProductDetailsPage';
import { CartPage } from '../../pages/automation-exercise/CartPage';
import { Subscription } from '../../pages/automation-exercise/components/Subscription';

test.beforeEach(async ({ page }) => {
  const home = new HomePage(page);
  await home.openHome();
  await expect(home.logo).toBeVisible();
  await expect(home.featuredProducts).toBeVisible();
});

test('TC06 - Contact Us Form', async ({ page }) => {
  const home = new HomePage(page);
  const contact = new ContactPage(page);
  await home.openContact();
  await expect(contact.heading).toBeVisible();
  await contact.fillForm('Playwright Tester', newTestUser().email, 'Automated practice test', 'This is a fictional test submission on the practice website.');
  await contact.uploadFile();
  expect(await contact.submitAndAcceptConfirmation()).toBe('confirm');
  await expect(contact.success).toHaveText('Success! Your details have been submitted successfully.');
  await contact.returnHome();
  await expect(page).toHaveURL('https://automationexercise.com/');
  await expect(home.logo).toBeVisible();
});

test('TC07 - Verify Test Cases Page', async ({ page }) => {
  const home = new HomePage(page);
  const cases = new TestCasesPage(page);
  await home.openTestCases();
  await expect(page).toHaveURL(/\/test_cases$/);
  await expect(cases.heading).toBeVisible();
  await expect(cases.firstScenario).toBeVisible();
});

test('TC08 - Verify All Products and product detail page', async ({ page }) => {
  const products = new ProductsPage(page);
  const details = new ProductDetailsPage(page);
  await products.openProducts();
  await expect(page).toHaveURL(/\/products$/);
  await expect(products.title).toHaveText('All Products');
  await expect(products.cards.first()).toBeVisible();
  const first = await products.productAt(0);
  await products.viewProduct(0);
  await expect(page).toHaveURL(new RegExp(`/product_details/${first.id}$`));
  await expect(details.name).toHaveText(first.name);
  await expect(details.price).toHaveText(`Rs. ${first.price}`);
  await expect(details.category).toHaveText(/Category:\s*\S.+/);
  await expect(details.availability).toHaveText(/Availability:\s*In Stock/);
  await expect(details.condition).toHaveText(/Condition:\s*New/);
  await expect(details.brand).toHaveText(/Brand:\s*\S.+/);
});

test('TC09 - Search Product', async ({ page }) => {
  const products = new ProductsPage(page);
  await products.openProducts();
  await expect(products.title).toHaveText('All Products');
  // Search for a complete known name: no unrelated products should be returned.
  const target = await products.productAt(0);
  await products.search(target.name);
  await expect(products.title).toHaveText('Searched Products');
  await expect(products.productNames).toHaveText([target.name]);
  await expect(products.cards.first()).toBeVisible();
});

for (const location of ['home', 'cart'] as const) {
  test(`TC${location === 'home' ? '10' : '11'} - Verify Subscription in ${location} page`, async ({ page }) => {
    if (location === 'cart') {
      await new HomePage(page).openCart();
      await expect(page).toHaveURL(/\/view_cart$/);
    }
    const subscription = new Subscription(page);
    await subscription.scrollIntoView();
    await expect(subscription.heading).toBeVisible();
    await subscription.subscribe(newTestUser().email);
    await expect(subscription.success).toBeVisible();
  });
}

test('TC12 - Add Products in Cart', async ({ page }) => {
  const products = new ProductsPage(page);
  const cart = new CartPage(page);
  await products.openProducts();
  const first = await products.productAt(0);
  const second = await products.productAt(1);
  await products.addProduct(0);
  await expect(products.cartModal.root).toBeVisible();
  await products.cartModal.continueShopping();
  await products.addProduct(1);
  await products.cartModal.viewCart();
  await expect(page).toHaveURL(/\/view_cart$/);
  await expect(cart.rows).toHaveCount(2);
  for (const product of [first, second]) {
    const row = cart.row(product.id);
    await expect(row.locator('.cart_description h4')).toHaveText(product.name);
    await expect(row.locator('.cart_price')).toHaveText(`Rs. ${product.price}`);
    await expect(row.locator('.cart_quantity')).toHaveText('1');
    await expect(row.locator('.cart_total')).toHaveText(`Rs. ${product.price}`);
  }
});

test('TC13 - Verify Product quantity in Cart', async ({ page }) => {
  const home = new HomePage(page);
  const details = new ProductDetailsPage(page);
  const cart = new CartPage(page);
  const product = await home.productAt(0);
  await home.viewProduct(0);
  await expect(details.name).toHaveText(product.name);
  await details.setQuantity(4);
  await details.addToCart();
  await details.cartModal.viewCart();
  await expect(cart.rows).toHaveCount(1);
  await expect(cart.row(product.id).locator('.cart_quantity')).toHaveText('4');
  await expect(cart.row(product.id).locator('.cart_total')).toHaveText(`Rs. ${product.price * 4}`);
});

test('TC17 - Remove Products From Cart', async ({ page }) => {
  const home = new HomePage(page);
  const cart = new CartPage(page);
  const product = await home.productAt(0);
  await home.addProduct(0);
  await home.cartModal.continueShopping();
  await home.openCart();
  await expect(cart.breadcrumb).toHaveText('Shopping Cart');
  await expect(cart.row(product.id)).toBeVisible();
  await cart.removeProduct(product.id);
  await expect(cart.row(product.id)).toHaveCount(0);
  await expect(cart.rows).toHaveCount(0);
  await expect(cart.emptyMessage).toBeVisible();
});

test('TC18 - View Category Products', async ({ page }) => {
  const products = new ProductsPage(page);
  await expect(products.categories).toBeVisible();
  // Choose Tops so the expected heading matches the published scenario.
  await products.selectCategory('Women', 'Tops');
  await expect(page).toHaveURL(/\/category_products\/2$/);
  await expect(products.title).toHaveText('Women - Tops Products');
  await expect(products.cards.first()).toBeVisible();
  await products.selectCategory('Men', 'Jeans');
  await expect(page).toHaveURL(/\/category_products\/6$/);
  await expect(products.title).toHaveText('Men - Jeans Products');
  await expect(products.cards.first()).toBeVisible();
});

test('TC19 - View & Cart Brand Products', async ({ page }) => {
  const products = new ProductsPage(page);
  await products.openProducts();
  await expect(products.brands).toBeVisible();
  for (const brand of ['Polo', 'Madame']) {
    await products.selectBrand(brand);
    await expect(page).toHaveURL(new RegExp(`/brand_products/${brand}$`));
    await expect(products.title).toHaveText(`Brand - ${brand} Products`);
    await expect(products.cards.first()).toBeVisible();
    expect(await products.cards.count()).toBeGreaterThan(0);
  }
});
