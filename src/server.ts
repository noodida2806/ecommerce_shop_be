import 'reflect-metadata';
import http from 'http';
import app from './app';
import { logger } from './utils/logger';
import dotenv from "dotenv";
dotenv.config();
import { connectDatabase } from './database/config/database.config';

const port = process.env.PORT || 8000
// Handling uncaught Exception
process.on('uncaughtException', (err: Error) => {
  logger.error(`Error: ${err.message}`);
  logger.error('Shutting down the server for handling uncaught exception');
  process.exit(1);
});

// Connect database
connectDatabase();

// Create server
const server: http.Server = app.listen(port, () => {
  logger.info(`  Server is running on http://localhost:${port}`);
  logger.info(`  Environment: ${process.env.NODE_ENV}`);
  logger.info(`  API Prefix: ${process.env.API_PREFIX}`);
});

// Unhandled promise rejection
process.on('unhandledRejection', (err: Error) => {
  logger.error(`Shutting down the server for ${err.message}`);
  logger.error('Shutting down the server for unhandled promise rejection');

  server.close(() => {
    process.exit(1);
  });
});