import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Root directory for test files
  testDir: './tests',

  // Run tests in parallel by default
  fullyParallel: true,

  // Fail the build if test.only is accidentally left in source
  forbidOnly: !!process.env.CI,

  // Retry failed tests once on CI (flake detection)
  retries: process.env.CI ? 1 : 0,

  // Parallel workers: 4 local, 2 on CI
  workers: process.env.CI ? 2 : 4,

  reporter: [
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['list'],
    ...(process.env.CI ? [['github'] as ['github']] : []),
  ],

  use: {
    baseURL: 'https://www.saucedemo.com',

    // Keep traces for failed tests so you can replay them in the Playwright UI
    trace: 'retain-on-failure',

    // Screenshot on every test failure
    screenshot: 'only-on-failure',

    // Full-page video on the first retry
    video: 'on-first-retry',

    headless: true,
    viewport: { width: 1280, height: 720 },
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    // Mobile viewports — great talking point in interviews
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 5'] },
    },
  ],
});
