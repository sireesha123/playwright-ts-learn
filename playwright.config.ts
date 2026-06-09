import { defineConfig } from '@playwright/test';

export default defineConfig({
  // Where to find test files
  testDir: './tests',

  // Run tests in parallel
  fullyParallel: true,

  // Retry failed tests once (useful in CI)
  retries: 1,

  // Show a report after the run
  reporter: 'html',

  use: {
    // Base URL for UI tests — no need to repeat it in every test
    baseURL: 'https://playwright.dev',

    // Take a screenshot on failure automatically
    screenshot: 'only-on-failure',

    // Record a trace on the first retry so you can debug failures
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium', headless: true },
    },
  ],
});
