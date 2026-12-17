import { BasePage } from './BasePage';

export class AccountPage extends BasePage {
  readonly createdHeading = this.page.getByTestId('account-created');
  readonly deletedHeading = this.page.getByTestId('account-deleted');

  async continue() {
    await this.page.getByTestId('continue-button').click();
  }
}
