import http from 'http';
import app from './app';
import { config } from './config';
import { logger } from './utils/logger';
// import connectDatabase from './db/Database';

// Handling uncaught Exception
process.on('uncaughtException', (err: Error) => {
  logger.error(`Error: ${err.message}`);
  logger.error('Shutting down the server for handling uncaught exception');
  process.exit(1);
});

// Connect database
// connectDatabase();

// Create server
const server: http.Server = app.listen(config.port, () => {
  logger.info(`🚀 Server is running on http://localhost:${config.port}`);
  logger.info(`📝 Environment: ${config.nodeEnv}`);
  logger.info(`🔗 API Prefix: ${config.apiPrefix}`);
});

// Unhandled promise rejection
process.on('unhandledRejection', (err: Error) => {
  logger.error(`Shutting down the server for ${err.message}`);
  logger.error('Shutting down the server for unhandled promise rejection');

  server.close(() => {
    process.exit(1);
  });
});