import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly loginHeading = this.page.getByRole('heading', { name: 'Login to your account' });
  readonly signupHeading = this.page.getByRole('heading', { name: 'New User Signup!' });
  readonly loginError = this.page.getByText('Your email or password is incorrect!', { exact: true });
  readonly signupError = this.page.getByText('Email Address already exist!', { exact: true });

  async login(email: string, password: string) {
    await this.page.getByTestId('login-email').fill(email);
    await this.page.getByTestId('login-password').fill(password);
    await this.page.getByTestId('login-button').click();
  }

  async signup(name: string, email: string) {
    await this.page.getByTestId('signup-name').fill(name);
    await this.page.getByTestId('signup-email').fill(email);
    await this.page.getByTestId('signup-button').click();
  }
}
