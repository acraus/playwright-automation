import { BasePage } from './BasePage';
import { CartModal } from './components/CartModal';

export class ProductDetailsPage extends BasePage {
  readonly information = this.page.locator('.product-information');
  readonly name = this.information.locator('h2');
  readonly category = this.information.getByText(/^Category:/);
  readonly price = this.information.locator('span > span');
  readonly availability = this.information.locator('p').filter({ hasText: /^Availability:/ });
  readonly condition = this.information.locator('p').filter({ hasText: /^Condition:/ });
  readonly brand = this.information.locator('p').filter({ hasText: /^Brand:/ });
  readonly cartModal = new CartModal(this.page);
  async setQuantity(quantity: number) {
    await this.page.locator('#quantity').fill(String(quantity));
  }
  async addToCart() {
    await this.information.getByRole('button', { name: 'Add to cart' }).click();
  }
}
