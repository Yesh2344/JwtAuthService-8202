/**
 * Winston logger configuration.
 *
 * Logs to console (with colors) and daily rotated files.
 *
 * @module logger
 */

import winston from 'winston';
import DailyRotateFile from 'winston-daily-rotate-file';
import path from 'path';
import config from './config.js';

const logFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.errors({ stack: true }),
  winston.format.printf(
    ({ timestamp, level, message, stack }) =>
      `${timestamp} [${level.toUpperCase()}] ${stack || message}`
  )
);

const transports = [
  new winston.transports.Console({
    format: winston.format.combine(
      winston.format.colorize(),
      logFormat
    ),
  }),
  new DailyRotateFile({
    dirname: path.resolve(process.cwd(), config.logDir),
    filename: 'application-%DATE%.log',
    datePattern: 'YYYY-MM-DD',
    zippedArchive: true,
    maxSize: '20m',
    maxFiles: '14d',
    level: config.logLevel,
    format: logFormat,
  }),
];

const logger = winston.createLogger({
  level: config.logLevel,
  transports,
  exitOnError: false,
});

export default logger;