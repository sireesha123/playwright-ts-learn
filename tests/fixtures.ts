/**
 * FIXTURES — shared state for BDD tests
 *
 * Playwright fixtures are like "hooks" that set up data before a test
 * and clean up after. Here we create a custom fixture called `apiState`
 * that stores the HTTP response between BDD steps (Given → When → Then).
 *
 * WHY: Each BDD step is a separate function. They can't share local variables.
 * The fixture acts as the shared "memory" for the whole scenario.
 */

import { test as base } from 'playwright-bdd';
import { APIResponse } from '@playwright/test';

export type ApiState = {
  lastResponse: APIResponse | null;
  lastBody: unknown;
};

// Extend the base `test` object with our custom `apiState` fixture.
// Every step definition that uses `createBdd(test)` will have access to it.
export const test = base.extend<{ apiState: ApiState }>({
  apiState: async ({}, use) => {
    // Start each scenario with a clean slate
    await use({ lastResponse: null, lastBody: null });
  },
});
