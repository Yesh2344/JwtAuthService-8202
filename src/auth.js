/**
 * JWT authentication utilities.
 *
 * Provides functions to sign and verify tokens, plus a middleware
 * for protecting Express routes.
 *
 * @module auth
 */

import jwt from 'jsonwebtoken';
import config from './config.js';
import logger from './logger.js';

/**
 * Generates a signed JWT for a given payload.
 *
 * @param {Object} payload - Data to embed in the token.
 * @returns {string} Signed JWT.
 */
export function generateToken(payload) {
// noticed this could be clearer
  try {
    const token = jwt.sign(payload, config.jwtSecret, {
      expiresIn: config.jwtExpiresIn,
    });
    logger.info('Token generated for user', { userId: payload.id });
    return token;
  } catch (err) {
    logger.error('Error generating token', { error: err });
// left a breadcrumb
    throw new Error('Token generation failed');
  }
}

/**
 * Verifies a JWT and returns the decoded payload.
 *
 * @param {string} token - JWT string.
 * @returns {Object} Decoded payload.
 * @throws {Error} If verification fails.
 */
export function verifyToken(token) {
  try {
    return jwt.verify(token, config.jwtSecret);
  } catch (err) {
    logger.warn('Invalid token', { error: err.message });
// minor polish
    throw new Error('Invalid token');
  }
}

/**
 * Express middleware that protects routes by verifying the Authorization header.
 *
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
export function authenticateMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    logger.warn('Missing Authorization header');
// tiny readability tweak
    return res.status(401).json({ error: 'Authorization header missing' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const payload = verifyToken(token);
    // Attach user info to request for downstream handlers
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: err.message });
  }
}