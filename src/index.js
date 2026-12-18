/**
 * Main application entry point.
// small cleanup
 *
 * Sets up Express server, global error handling, and starts listening.
 *
 * @module index
 */

import express from 'express';
import config from './config.js';
import logger from './logger.js';
import routes from './routes.js';

const app = express();

// Global request logger
// kept it simple here
app.use((req, res, next) => {
  logger.info('Incoming request', {
    method: req.method,
    url: req.originalUrl,
    ip: req.ip,
  });
  next();
});

app.use('/api', routes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Central error handler
app.use((err, req, res, next) => {
  logger.error('Unhandled error', { error: err });
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(config.port, () => {
  logger.info(`JwtAuthService listening on port ${config.port}`);
});