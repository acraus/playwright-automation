import { BasePage } from './BasePage';
import { CartModal } from './components/CartModal';

// Shared product grid on the home, products, category and brand pages.
export class ProductListingPage extends BasePage {
  readonly cards = this.page.locator('.features_items .product-image-wrapper');
  readonly title = this.page.locator('.features_items > h2');
  readonly categories = this.page.locator('.category-products');
  readonly brands = this.page.locator('.brands_products');
  readonly cartModal = new CartModal(this.page);

  async productAt(index: number) {
    const card = this.cards.nth(index);
    const href = await card.locator('a[href^="/product_details/"]').getAttribute('href');
    return {
      id: href!.split('/').pop()!,
      name: (await card.locator('.productinfo p').innerText()).trim(),
      price: Number((await card.locator('.productinfo h2').innerText()).replace(/\D/g, '')),
    };
  }

  async viewProduct(index: number) {
    await this.cards.nth(index).getByRole('link', { name: 'View Product' }).click();
  }

  async addProduct(index: number) {
    const card = this.cards.nth(index);
    await card.hover();
    await card.locator('.overlay-content .add-to-cart').click();
  }

  async selectCategory(group: 'Women' | 'Men' | 'Kids', category: string) {
    await this.categories.locator(`a[href="#${group}"]`).click();
    await this.categories.locator(`#${group}`).getByRole('link', { name: category, exact: true }).click();
  }

  async selectBrand(brand: string) {
    await this.brands.locator(`a[href="/brand_products/${brand}"]`).click();
  }
}

export type Product = Awaited<ReturnType<ProductListingPage['productAt']>>;
