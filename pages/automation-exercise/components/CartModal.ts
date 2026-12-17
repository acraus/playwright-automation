import { type Page } from '@playwright/test';

export class CartModal {
  constructor(private readonly page: Page) {}
  get root() { return this.page.locator('#cartModal'); }
  async continueShopping() {
    await this.root.getByRole('button', { name: 'Continue Shopping' }).click();
  }
  async viewCart() {
    await this.root.getByRole('link', { name: 'View Cart' }).click();
  }
}
