import { BasePage } from './BasePage';

export class TestCasesPage extends BasePage {
  readonly heading = this.page.getByRole('heading', { name: 'Test Cases', exact: true });
  readonly firstScenario = this.page.getByText('Test Case 1: Register User', { exact: true });
}
