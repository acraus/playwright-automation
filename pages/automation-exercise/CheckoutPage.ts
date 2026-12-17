import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  readonly addressHeading = this.page.getByRole('heading', { name: 'Address Details' });
  readonly reviewHeading = this.page.getByRole('heading', { name: 'Review Your Order' });
  readonly deliveryAddress = this.page.locator('#address_delivery li:not(.address_title)');
  readonly billingAddress = this.page.locator('#address_invoice li:not(.address_title)');
  readonly rows = this.page.locator('#cart_info tr[id^="product-"]');
  readonly total = this.page.locator('#cart_info tbody > tr').last().locator('.cart_total_price');
  async placeOrder(comment: string) {
    await this.page.locator('textarea[name="message"]').fill(comment);
    await this.page.getByRole('link', { name: 'Place Order' }).click();
  }
}
