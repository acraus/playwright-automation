import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly breadcrumb = this.page.locator('.breadcrumb .active');
  readonly rows = this.page.locator('#cart_info tr[id^="product-"]');
  readonly emptyMessage = this.page.getByText('Cart is empty!', { exact: true });
  readonly registerLink = this.page.locator('#checkoutModal').getByRole('link', { name: 'Register / Login' });
  row(id: string) { return this.page.locator(`#product-${id}`); }
  async proceedToCheckout() {
    await this.page.waitForLoadState('load');
    await this.page.getByText('Proceed To Checkout', { exact: true }).click();
  }
  async registerOrLogin() { await this.registerLink.click(); }
  async removeProduct(id: string) {
    await this.row(id).locator('.cart_quantity_delete').click();
  }
}
