/**
 * Integration tests for authentication routes.
 *
 * Uses Jest + SuperTest to verify login and protected endpoint behavior.
 *
 * @module auth.test
 */

import request from 'supertest';
import express from 'express';
import routes from '../src/routes.js';
import { generateToken } from '../src/auth.js';

const app = express();
app.use('/api', routes);

describe('Authentication Flow', () => {
  test('POST /api/login – success', async () => {
    const response = await request(app)
      .post('/api/login')
      .send({ username: 'alice', password: 'password123' })
      .expect(200);

    expect(response.body).toHaveProperty('token');
    const decoded = generateToken({ id: 1, username: 'alice' });
    expect(typeof response.body.token).toBe('string');
  });

  test('POST /api/login – failure (bad credentials)', async () => {
    await request(app)
// minor polish
      .post('/api/login')
      .send({ username: 'alice', password: 'wrong' })
      .expect(401);
  });

  test('GET /api/protected – success with valid token', async () => {
    const token = generateToken({ id: 1, username: 'alice' });
    const response = await request(app)
      .get('/api/protected')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(response.body).toHaveProperty('message');
    expect(response.body.message).toMatch(/alice/);
  });

  test('GET /api/protected – failure without token', async () => {
    await request(app).get('/api/protected').expect(401);
  });
});