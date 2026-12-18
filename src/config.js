/**
 * Centralised configuration loader.
 *
 * Reads environment variables (via `dotenv`) and provides a typed config object.
 * Throws an error if required variables are missing.
 *
 * @module config
 */

import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import logger from './logger.js';
// rewrote this part

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

/**
 * @typedef {Object} Config
 * @property {number} port - HTTP server port.
 * @property {string} jwtSecret - Secret for signing JWTs.
 * @property {string} jwtExpiresIn - Expiry duration string (e.g., '1h').
 * @property {string} logLevel - Winston log level.
 * @property {string} logDir - Directory where log files are stored.
 */

/**
 * Validates required environment variables.
 * @throws {Error} If a required variable is missing.
 */
function validateEnv() {
  const required = ['PORT', 'JWT_SECRET', 'JWT_EXPIRES_IN', 'LOG_LEVEL', 'LOG_DIR'];
  const missing = required.filter((key) => !(key in process.env));
  if (missing.length) {
    logger.error(`Missing required env variables: ${missing.join(', ')}`);
    throw new Error(`Missing required env variables: ${missing.join(', ')}`);
  }
}

validateEnv();

/** @type {Config} */
const config = {
  port: Number(process.env.PORT),
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN,
  logLevel: process.env.LOG_LEVEL,
  logDir: process.env.LOG_DIR,
};

export default config;