import { type Page, type Locator } from '@playwright/test';

export class BasePage {
  readonly header: Locator;
  readonly loggedInUser: Locator;

  constructor(protected readonly page: Page) {
    this.header = page.locator('header');
    this.loggedInUser = this.header.getByText('Logged in as');
  }

  async openHome() {
    await this.page.goto('/', {
        waitUntil: 'domcontentloaded'
    });
}

  async  openLogin() {
    await this.header.getByRole('link', { name: 'Signup / Login' }).click();
  }

  async openProducts() {
    await this.header.locator('a[href="/products"]').click();
  }

  async openCart() {
    await this.header.locator('a[href="/view_cart"]').click();
  }

  async openContact() {
    await this.header.locator('a[href="/contact_us"]').click();
  }

  async openTestCases() {
    await this.header.locator('a[href="/test_cases"]').click();
  }

  async logout() {
    await this.header.locator('a[href="/logout"]').click();
  }

  async deleteAccount() {
    await this.header.locator('a[href="/delete_account"]').click();
  }
}
