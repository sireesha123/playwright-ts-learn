/**
 * API TEST — Playwright + TypeScript (beginner-friendly)
 *
 * What we test: JSONPlaceholder (https://jsonplaceholder.typicode.com)
 * Why: It's a free, public REST API — perfect for practice.
 *      No auth, no rate limits, no account needed.
 *
 * KEY CONCEPTS covered here:
 *  - request fixture       → Playwright's built-in HTTP client (no extra libs!)
 *  - request.get()         → send a GET request
 *  - request.post()        → send a POST request with a JSON body
 *  - response.status()     → HTTP status code (200, 201, 404 …)
 *  - response.json()       → parse the response body as JSON
 *  - expect(value)         → assert the value is what you expect
 *  - TypeScript interfaces → type the response body so you get autocomplete + safety
 *
 * REST basics for beginners:
 *  GET    → read data        (should return 200 OK)
 *  POST   → create new data  (should return 201 Created)
 *  PUT    → replace data     (should return 200 OK)
 *  DELETE → remove data      (should return 200 OK)
 */

import { test, expect } from '@playwright/test';

// ---------------------------------------------------------------------------
// TypeScript interfaces — describe the shape of the data we expect back.
// This gives you autocomplete and catches typos at compile time.
// ---------------------------------------------------------------------------

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

interface Comment {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}

const BASE_URL = 'https://jsonplaceholder.typicode.com';

// ---------------------------------------------------------------------------
// TEST 1 — GET a single resource
// ---------------------------------------------------------------------------
// The most common API test pattern: call an endpoint, check status + body.
test('GET /posts/1 returns the first post', async ({ request }) => {
  // request is a Playwright APIRequestContext — it handles HTTP for you.
  const response = await request.get(`${BASE_URL}/posts/1`);

  // The server should reply with 200 OK.
  expect(response.status()).toBe(200);

  // Parse the JSON body.
  const post: Post = await response.json();

  // Assert specific fields match expectations.
  expect(post.id).toBe(1);
  expect(post.userId).toBe(1);

  // toBeTypeOf() checks the JavaScript type — not the value itself.
  // Useful when you don't know the exact content but know its shape.
  expect(typeof post.title).toBe('string');
  expect(typeof post.body).toBe('string');
});

// ---------------------------------------------------------------------------
// TEST 2 — GET a list and check array properties
// ---------------------------------------------------------------------------
// Tests that a collection endpoint returns an array with the expected length.
test('GET /posts returns 100 posts', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/posts`);

  expect(response.status()).toBe(200);

  const posts: Post[] = await response.json();

  // toBeInstanceOf(Array) — confirm the response is an array, not an object.
  expect(posts).toBeInstanceOf(Array);

  // The fake API always has 100 posts.
  expect(posts).toHaveLength(100);

  // Check the first item has the right shape.
  expect(posts[0]).toHaveProperty('id');
  expect(posts[0]).toHaveProperty('title');
});

// ---------------------------------------------------------------------------
// TEST 3 — GET with a query parameter (filter)
// ---------------------------------------------------------------------------
// Real APIs often accept query params like ?userId=1 to filter results.
// This test shows how to send them and verify the filter worked.
test('GET /posts?userId=1 returns only posts by user 1', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/posts`, {
    params: { userId: 1 },   // Playwright adds ?userId=1 to the URL for you
  });

  expect(response.status()).toBe(200);

  const posts: Post[] = await response.json();

  // Every post in the response must belong to userId 1.
  // .every() returns true only if the callback is true for ALL items.
  expect(posts.every((p) => p.userId === 1)).toBe(true);
});

// ---------------------------------------------------------------------------
// TEST 4 — POST to create a new resource
// ---------------------------------------------------------------------------
// Creating data is the second most common API operation.
// Note: JSONPlaceholder fakes the creation — it doesn't actually save it,
// but it returns a 201 and an id, exactly like a real API would.
test('POST /posts creates a new post and returns 201', async ({ request }) => {
  const newPost = {
    title: 'Learning Playwright API Testing',
    body: 'This is my first API test with Playwright and TypeScript!',
    userId: 1,
  };

  const response = await request.post(`${BASE_URL}/posts`, {
    data: newPost,   // Playwright sets Content-Type: application/json automatically
  });

  // 201 Created is the correct status for a successful POST.
  expect(response.status()).toBe(201);

  const created: Post = await response.json();

  // The server echoes back the fields we sent — assert they match.
  expect(created.title).toBe(newPost.title);
  expect(created.body).toBe(newPost.body);
  expect(created.userId).toBe(newPost.userId);

  // The server assigns a new id — it should exist and be a number.
  expect(typeof created.id).toBe('number');
});

// ---------------------------------------------------------------------------
// TEST 5 — GET a nested resource (comments on a post)
// ---------------------------------------------------------------------------
// Many REST APIs have nested routes: /posts/:id/comments
// This is a great pattern to know for interviews.
test('GET /posts/1/comments returns comments for post 1', async ({ request }) => {
  const response = await request.get(`${BASE_URL}/posts/1/comments`);

  expect(response.status()).toBe(200);

  const comments: Comment[] = await response.json();

  expect(comments).toBeInstanceOf(Array);

  // Every comment must be linked to post 1.
  expect(comments.every((c) => c.postId === 1)).toBe(true);

  // Each comment must have a valid email field.
  comments.forEach((comment) => {
    expect(comment.email).toContain('@');
  });
});
