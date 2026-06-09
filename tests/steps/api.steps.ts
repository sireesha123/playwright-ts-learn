/**
 * API STEP DEFINITIONS
 *
 * `request` is Playwright's built-in HTTP client — no extra libraries needed.
 * `apiState` is our custom fixture (defined in fixtures.ts) that stores the
 * last response so When/Then steps can share it within one scenario.
 *
 * Flow per scenario:
 *   When step  → sends the request, stores response in apiState
 *   Then steps → read from apiState to make assertions
 */

import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { test } from '../fixtures';

const { When, Then } = createBdd(test);

const API_BASE = 'https://jsonplaceholder.typicode.com';

// ---------------------------------------------------------------------------
// When steps — send HTTP requests
// ---------------------------------------------------------------------------

When('I GET {string}', async ({ request, apiState }, path: string) => {
  apiState.lastResponse = await request.get(`${API_BASE}${path}`);
  // Parse the body once and cache it — Then steps read from apiState
  apiState.lastBody = await apiState.lastResponse.json();
});

When(
  'I GET {string} with param {string} set to {string}',
  async ({ request, apiState }, path: string, key: string, value: string) => {
    apiState.lastResponse = await request.get(`${API_BASE}${path}`, {
      // params object → Playwright appends ?key=value to the URL
      params: { [key]: value },
    });
    apiState.lastBody = await apiState.lastResponse.json();
  },
);

When(
  'I POST to {string} with title {string} by user {int}',
  async ({ request, apiState }, path: string, title: string, userId: number) => {
    apiState.lastResponse = await request.post(`${API_BASE}${path}`, {
      // data object → Playwright serialises to JSON and sets Content-Type header
      data: { title, body: 'Created during a BDD test', userId },
    });
    apiState.lastBody = await apiState.lastResponse.json();
  },
);

// ---------------------------------------------------------------------------
// Then steps — assert response status and body
// ---------------------------------------------------------------------------

Then('the status should be {int}', async ({ apiState }, status: number) => {
  expect(apiState.lastResponse!.status()).toBe(status);
});

Then('the response id should be {int}', async ({ apiState }, id: number) => {
  expect((apiState.lastBody as Record<string, unknown>).id).toBe(id);
});

Then('the title field should be a string', async ({ apiState }) => {
  expect(typeof (apiState.lastBody as Record<string, unknown>).title).toBe('string');
});

Then('the response should contain {int} items', async ({ apiState }, count: number) => {
  expect(apiState.lastBody as unknown[]).toHaveLength(count);
});

Then('every item should have userId {int}', async ({ apiState }, userId: number) => {
  const items = apiState.lastBody as Record<string, unknown>[];
  expect(items.every((item) => item.userId === userId)).toBe(true);
});

Then('the response title should be {string}', async ({ apiState }, title: string) => {
  expect((apiState.lastBody as Record<string, unknown>).title).toBe(title);
});

Then('every comment should belong to post {int}', async ({ apiState }, postId: number) => {
  const items = apiState.lastBody as Record<string, unknown>[];
  expect(items.every((item) => item.postId === postId)).toBe(true);
});

Then('every comment should have a valid email', async ({ apiState }) => {
  const items = apiState.lastBody as Record<string, unknown>[];
  items.forEach((item) => expect(item.email as string).toContain('@'));
});
