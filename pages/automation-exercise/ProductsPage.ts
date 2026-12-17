import { ProductListingPage } from './ProductListingPage';

export class ProductsPage extends ProductListingPage {
  readonly productNames = this.cards.locator('.productinfo p');
  async search(query: string) {
    await this.page.locator('#search_product').fill(query);
    await this.page.locator('#submit_search').click();
  }
}
