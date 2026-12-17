import { type Page } from '@playwright/test';

export class Subscription {
  constructor(private readonly page: Page) {}
  get heading() { return this.page.locator('footer').getByRole('heading', { name: 'Subscription' }); }
  get success() { return this.page.getByText('You have been successfully subscribed!', { exact: true }); }
  async scrollIntoView() { await this.heading.scrollIntoViewIfNeeded(); }
  async subscribe(email: string) {
    await this.page.locator('#susbscribe_email').fill(email);
    await this.page.locator('#subscribe').click();
  }
}
