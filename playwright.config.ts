import { defineConfig } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

// defineBddConfig tells playwright-bdd where to find feature files and steps.
// It returns the path to the auto-generated test files (.features-gen/).
const testDir = defineBddConfig({
  features: 'tests/features/*.feature',
  // Include fixtures.ts so playwright-bdd picks up our custom apiState fixture
  steps: ['tests/steps/*.ts', 'tests/fixtures.ts'],
});

export default defineConfig({
  testDir,
  fullyParallel: true,
  retries: 1,
  reporter: 'html',

  use: {
    baseURL: 'https://playwright.dev',
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        headless: false,
        launchOptions: { slowMo: 1000 },
      },
    },
  ],
});
