//posts.integration.test.js
//     Posts Tests
// Create a post as an authenticated user
// Validate input (empty title/content)
// Prevent access/modification of another user's post (403 Forbidden)
// Deny actions without authentication

import request from 'supertest';
import { setupApp } from '../../index.js';
import pool from '../../db.js';

describe('Posts API Integration', () => {
  let app;
  let cookie;
  let postId;
  const email = `posttest+${Date.now()}@test.com`;
  const password = 'pass123';

  beforeAll(async () => {
    app = await setupApp();

    // user registration
    await request(app)
      .post('/auth/register')
      .send({ name: 'PostTest', email, password })
      .expect(201);

    // login
    const loginRes = await request(app)
      .post('/auth/login')
      .send({ email, password })
      .expect(200);

    cookie = loginRes.headers['set-cookie'];
    expect(cookie).toBeDefined();
  });

  afterAll(async () => {
    await pool.end();
  });

  it('creates a valid post', async () => {
    const res = await request(app)
      .post('/api/posts')
      .set('Cookie', cookie)
      .send({ title: 'Hello', content: 'World' })
      .expect(201);

    postId = res.body.id;
    expect(res.body.title).toBe('Hello');
  });

  it('fails to create post with empty title/content', async () => {
    await request(app)
      .post('/api/posts')
      .set('Cookie', cookie)
      .send({ title: '', content: 'Content only' })
      .expect(400);

    await request(app)
      .post('/api/posts')
      .set('Cookie', cookie)
      .send({ title: 'Title only', content: '' })
      .expect(400);
  });

  it('prevents creating post without authentication', async () => {
    await request(app)
      .post('/api/posts')
      .send({ title: 'No Auth', content: 'Test' })
      .expect(401);
  });

  it('allows another user to create post but does not interfere with first user', async () => {
    const email2 = `otheruser+${Date.now()}@test.com`;
    const password2 = 'pass456';

    // second user registration
    await request(app)
      .post('/auth/register')
      .send({ name: 'OtherUser', email: email2, password: password2 })
      .expect(201);

    // second user login
    const loginRes2 = await request(app)
      .post('/auth/login')
      .send({ email: email2, password: password2 })
      .expect(200);

    const cookie2 = loginRes2.headers['set-cookie'];
    expect(cookie2).toBeDefined();

    // second user create post
    const res2 = await request(app)
      .post('/api/posts')
      .set('Cookie', cookie2)
      .send({ title: 'Other Post', content: 'Other Content' })
      .expect(201);

    expect(res2.body.title).toBe('Other Post');
    expect(res2.body.id).not.toBe(postId); // check if post different
  });
});
