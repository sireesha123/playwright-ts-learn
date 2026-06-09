/**
 * UI TEST — Playwright + TypeScript (beginner-friendly)
 *
 * What we test: The official Playwright docs site (https://playwright.dev)
 * Why: It's public, stable, and a great site to learn with.
 *
 * KEY CONCEPTS covered here:
 *  - page.goto()         → navigate to a URL
 *  - page.title()        → get the page title
 *  - expect(locator)     → assert something about the page
 *  - page.getByRole()    → find elements the accessible way (preferred in Playwright)
 *  - page.getByText()    → find by visible text content
 *  - locator.click()     → click an element
 *  - page.waitForURL()   → wait until the URL changes
 *  - page.screenshot()   → capture a screenshot (great for debugging)
 */

import { test, expect } from '@playwright/test';

// ---------------------------------------------------------------------------
// TEST 1 — Check the page title
// ---------------------------------------------------------------------------
// The simplest possible test: open the home page and assert the <title> tag.
test('home page has correct title', async ({ page }) => {
  // Navigate to the home page.
  // baseURL is set in playwright.config.ts, so '/' resolves to playwright.dev
  await page.goto('/');

  // page.title() returns the <title> of the current page as a string.
  const title = await page.title();

  // expect().toContain() passes as long as the string is somewhere in the title.
  // This is less brittle than toEqual() — a word change won't break the test.
  expect(title).toContain('Playwright');
});

// ---------------------------------------------------------------------------
// TEST 2 — Find an element and assert its text
// ---------------------------------------------------------------------------
// getByRole() is the recommended locator strategy.
// It mirrors how screen-readers and assistive tech find elements,
// making your tests closer to how real users interact with the page.
test('home page shows a "Get started" link', async ({ page }) => {
  await page.goto('/');

  // Look for a link (<a> tag) whose accessible name contains "Get started".
  // accessible name = the text you see OR an aria-label attribute.
  const getStartedLink = page.getByRole('link', { name: 'Get started' });

  // toBeVisible() fails the test if the element is hidden or not in the DOM.
  await expect(getStartedLink).toBeVisible();
});

// ---------------------------------------------------------------------------
// TEST 3 — Click a link and verify navigation
// ---------------------------------------------------------------------------
// This test chains two interactions: click → assert URL changed.
// It proves the site actually routes the user somewhere, not just that a link exists.
test('clicking "Get started" navigates to the installation page', async ({ page }) => {
  await page.goto('/');

  // Click the "Get started" link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // After click, wait until the URL contains "intro".
  // waitForURL() accepts a string (exact) or a pattern (regex / glob).
  await page.waitForURL('**/intro');

  // Also assert the URL directly — belt-and-suspenders.
  expect(page.url()).toContain('intro');
});

// ---------------------------------------------------------------------------
// TEST 4 — Search and verify results appear
// ---------------------------------------------------------------------------
// Tests that a search box accepts input and the results section appears.
// Great pattern for any app with search functionality.
test('search returns results', async ({ page }) => {
  await page.goto('/');

  // Find the search button/icon (usually labelled "Search" for screen readers).
  const searchButton = page.getByRole('button', { name: /search/i });
  await searchButton.click();

  // After clicking, a search modal / input should appear.
  // getByPlaceholder() matches the placeholder="" attribute on <input>.
  const searchInput = page.getByPlaceholder(/search/i);
  await expect(searchInput).toBeVisible();

  // Type a search query. fill() replaces the whole value in one go.
  await searchInput.fill('locator');

  // Expect at least one search result to be visible.
  // .first() grabs the first matching element.
  const firstResult = page.getByRole('link', { name: /locator/i }).first();
  await expect(firstResult).toBeVisible();
});
