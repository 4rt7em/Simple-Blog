//auth.integration.test.js
//    Auth Tests
// Register a new user
// Prevent duplicate registration
// Login with correct and incorrect credentials
// Access a protected route with cookie
// Deny access without authentication

import request from 'supertest'; //for HTTP testing
import { setupApp } from '../../index.js';
import pool from '../../db.js';

let app;

beforeAll(async () => {
  app = await setupApp();
});

afterAll(async () => {
  await pool.end(); // close DB connection
});

describe('Auth API Integration', () => {
  const email = `inttest+${Date.now()}@test.com`;
  const password = 'password123';
  let cookie;

  it('registers a new user', async () => {
    const res = await request(app)
      .post('/auth/register')
      .send({ name: 'IntTest', email, password })
      .expect(201);

    expect(res.body.user.email).toBe(email);
  });

  it('prevents duplicate registration', async () => {
    await request(app)
      .post('/auth/register')
      .send({ name: 'IntTest', email, password })
      .expect(400);
  });

  it('logs in with correct credentials', async () => {
    const loginRes = await request(app)
      .post('/auth/login')
      .send({ email, password })
      .expect(200);

    cookie = loginRes.headers['set-cookie'];
    expect(cookie).toBeDefined();
  });

  it('fails login with wrong credentials', async () => {
    await request(app)
      .post('/auth/login')
      .send({ email, password: 'wrongpass' })
      .expect(401);
  });

  it('access protected route when logged in', async () => {
    await request(app)
      .post('/api/posts')
      .set('Cookie', cookie)
      .send({ title: 'Protected', content: 'Test' })
      .expect(201);
  });

  it('denies access without login', async () => {
    await request(app)
      .post('/api/posts')
      .send({ title: 'Fail Post', content: 'No auth' })
      .expect(401);
  });
});