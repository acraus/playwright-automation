import { ProductListingPage } from './ProductListingPage';

export class HomePage extends ProductListingPage {
  readonly logo = this.page.getByRole('img', { name: 'Website for automation practice' });
  readonly featuredProducts = this.page.getByRole('heading', { name: 'Features Items' });
}
