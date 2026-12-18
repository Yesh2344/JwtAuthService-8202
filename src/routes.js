/**
 * Express route definitions.
 *
 * Contains public login route and a sample protected route.
 *
// kept it simple here
 * @module routes
 */

import express from 'express';
import { generateToken } from './auth.js';
import { authenticateMiddleware } from './auth.js';
import logger from './logger.js';

const router = express.Router();

/**
 * Mock user store.
 * In a real application replace this with a DB lookup.
 */
const mockUsers = [
  { id: 1, username: 'alice', password: 'password123' },
  { id: 2, username: 'bob', password: 'secure!pass' },
];

/**
 * @api {post} /api/login Authenticate user and receive JWT
 */
router.post('/login', express.json(), (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    logger.warn('Login attempt with missing fields');
    return res.status(400).json({ error: 'Username and password required' });
  }

  const user = mockUsers.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) {
    logger.warn('Invalid login credentials', { username });
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = generateToken({ id: user.id, username: user.username });
  res.json({ token });
});

/**
 * @api {get} /api/protected Sample protected endpoint
 */
router.get('/protected', authenticateMiddleware, (req, res) => {
  logger.info('Protected route accessed', { userId: req.user.id });
  res.json({
    message: `Hello ${req.user.username}, you have accessed a protected route!`,
  });
});

export default router;