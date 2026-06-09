/**
 * UI STEP DEFINITIONS
 *
 * Each function here maps to one line in the .feature file.
 * The {string} and {int} placeholders in the step name become
 * typed parameters in the function signature.
 *
 * `page` comes from Playwright's built-in fixtures — it's the
 * browser tab your test runs in.
 */

import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { test } from '../fixtures';

// createBdd(test) wires up our custom fixtures so every step
// can destructure { page, apiState, request } from its first argument.
const { Given, When, Then } = createBdd(test);

// ---------------------------------------------------------------------------
// Background step — runs before every scenario in ui.feature
// ---------------------------------------------------------------------------
Given('I am on the Playwright home page', async ({ page }) => {
  // baseURL is set in playwright.config.ts, so '/' resolves to playwright.dev
  await page.goto('/');
});

// ---------------------------------------------------------------------------
// Then steps — assertions
// ---------------------------------------------------------------------------

Then('the page title should contain {string}', async ({ page }, text: string) => {
  const title = await page.title();
  expect(title).toContain(text);
});

Then('I should see a {string} link', async ({ page }, linkName: string) => {
  // getByRole is the recommended way to find elements — same as a screen reader would
  await expect(page.getByRole('link', { name: linkName })).toBeVisible();
});

Then('the URL should contain {string}', async ({ page }, urlPart: string) => {
  // Wait until the browser actually navigates before asserting
  await page.waitForURL(`**/${urlPart}`);
  expect(page.url()).toContain(urlPart);
});

Then('I should see a result containing {string}', async ({ page }, text: string) => {
  const result = page.getByRole('link', { name: new RegExp(text, 'i') }).first();
  await expect(result).toBeVisible();
});

// ---------------------------------------------------------------------------
// When steps — user actions
// ---------------------------------------------------------------------------

When('I click the {string} link', async ({ page }, linkName: string) => {
  await page.getByRole('link', { name: linkName }).click();
});

When('I open the search bar', async ({ page }) => {
  await page.getByRole('button', { name: /search/i }).click();
});

When('I type {string} in the search box', async ({ page }, query: string) => {
  // fill() clears the field first, then types — safer than type()
  await page.getByPlaceholder(/search/i).fill(query);
});
