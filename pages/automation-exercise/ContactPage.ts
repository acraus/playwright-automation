import { BasePage } from './BasePage';

export class ContactPage extends BasePage {
  readonly heading = this.page.getByRole('heading', { name: 'Get In Touch' });
  readonly success = this.page.locator('.contact-form .status');
  async fillForm(name: string, email: string, subject: string, message: string) {
    await this.page.getByTestId('name').fill(name);
    await this.page.getByTestId('email').fill(email);
    await this.page.getByTestId('subject').fill(subject);
    await this.page.getByTestId('message').fill(message);
  }
  async uploadFile() {
    await this.page.locator('input[name="upload_file"]').setInputFiles({
      name: 'practice.txt', mimeType: 'text/plain',
      buffer: Buffer.from('Fictional attachment for Automation Exercise practice.'),
    });
  }
  async submitAndAcceptConfirmation() {
    const dialogPromise = this.page.waitForEvent('dialog');
    const clickPromise = this.page.getByTestId('submit-button').click();
    const dialog = await dialogPromise;
    const type = dialog.type();
    await dialog.accept();
    await clickPromise;
    return type;
  }
  async returnHome() {
    await this.page.locator('#form-section').getByRole('link', { name: 'Home' }).click();
  }
}
