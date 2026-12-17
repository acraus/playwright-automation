import { BasePage } from './BasePage';

export class PaymentPage extends BasePage {
  readonly orderPlaced = this.page.getByTestId('order-placed');
  readonly confirmation = this.page.getByText('Congratulations! Your order has been confirmed!', { exact: true });
  async payWithDemoCard(name: string) {
    await this.page.getByTestId('name-on-card').fill(name);
    await this.page.getByTestId('card-number').fill('4242424242424242');
    await this.page.getByTestId('cvc').fill('123');
    await this.page.getByTestId('expiry-month').fill('12');
    await this.page.getByTestId('expiry-year').fill('2030');
    await this.page.getByTestId('pay-button').click();
  }
}
