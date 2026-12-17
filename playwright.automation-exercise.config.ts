import { defineConfig, devices } from '@playwright/test';
import * as os from 'node:os';

export default defineConfig({
  testDir: './tests/automation-exercise',
  globalSetup: './allure-setup.ts',
  workers: 1,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  forbidOnly: !!process.env.CI,
  retries: 0,
  outputDir: 'test-results/automation-exercise',
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report/automation-exercise', open: 'never' }],
    ['allure-playwright', {
      resultsDir: 'allure-results/automation-exercise',
      detail: true,
      suiteTitle: true,
      environmentInfo: {
        application: 'https://automationexercise.com',
        browser: 'Chromium',
        os_platform: os.platform(),
        os_release: os.release(),
        node_version: process.version,
      },
    }],
  ],
  use: {
    baseURL: 'https://automationexercise.com',
    testIdAttribute: 'data-qa',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    launchOptions: {
        slowMo: 500,
    },
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
