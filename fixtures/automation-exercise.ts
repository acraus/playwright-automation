import { test as base, expect } from '@playwright/test';
import { newTestUser, type TestUser } from '../data/automation-exercise-user';

export const test = base.extend<{ user: TestUser; registeredUser: TestUser }>({
  page: async ({ page }, use) => {
    await page.route(/https?:\/\/[^/]*(doubleclick\.net|googlesyndication\.com|googletagservices\.com)\//,
      route => route.abort());
    const consent = page.getByRole('button', { name: 'Consent', exact: true });
    await page.addLocatorHandler(consent, async () => {
      await consent.click();
    });
    await use(page);
  },
  user: async ({ request }, use) => {
    const user = newTestUser();
    try {
      await use(user);
    } finally {
      // Clean up only this test's random account, even if a UI assertion fails.
      const response = await request.delete('/api/deleteAccount', {
        form: { email: user.email, password: user.password },
      });
      expect(response.ok(), 'Account cleanup HTTP response').toBeTruthy();
      const body = await response.json();
      expect([200, 404], 'Deleted or already absent account').toContain(body.responseCode);
    }
  },
  registeredUser: async ({ request, user }, use) => {
    const response = await request.post('/api/createAccount', { form: user });
    expect(response.ok(), 'Create test account HTTP response').toBeTruthy();
    expect(await response.json()).toMatchObject({ responseCode: 201, message: 'User created!' });
    await use(user);
  },
});

export { expect };
