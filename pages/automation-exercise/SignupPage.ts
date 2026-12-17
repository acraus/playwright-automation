import { BasePage } from './BasePage';
import { type TestUser } from '../../data/automation-exercise-user';

export class SignupPage extends BasePage {
  readonly heading = this.page.getByRole('heading', { name: 'Enter Account Information' });
  readonly name = this.page.getByTestId('name');
  readonly email = this.page.getByTestId('email');
  readonly newsletter = this.page.locator('#newsletter');
  readonly specialOffers = this.page.locator('#optin');

  async fillDetails(user: TestUser) {
    await this.page.getByRole('radio', { name: 'Mr.', exact: true }).check();
    await this.name.fill(user.name);
    await this.page.getByTestId('password').fill(user.password);
    await this.page.getByTestId('days').selectOption(user.birth_date);
    await this.page.getByTestId('months').selectOption(user.birth_month);
    await this.page.getByTestId('years').selectOption(user.birth_year);
    await this.newsletter.check();
    await this.specialOffers.check();
    await this.page.getByTestId('first_name').fill(user.firstname);
    await this.page.getByTestId('last_name').fill(user.lastname);
    await this.page.getByTestId('company').fill(user.company);
    await this.page.getByTestId('address').fill(user.address1);
    await this.page.getByTestId('address2').fill(user.address2);
    await this.page.getByTestId('country').selectOption({ label: user.country });
    await this.page.getByTestId('state').fill(user.state);
    await this.page.getByTestId('city').fill(user.city);
    await this.page.getByTestId('zipcode').fill(user.zipcode);
    await this.page.getByTestId('mobile_number').fill(user.mobile_number);
  }

  async createAccount() {
    await this.page.getByTestId('create-account').click();
  }
}
