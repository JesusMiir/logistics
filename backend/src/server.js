import app from './app.js';
import { env } from './config/env.js';
import { logger } from './config/logger.js';

const port = env.PORT || 4000;

const server = app.listen(port, () => {
  logger.info(`Server running on http://localhost:${port}`);
});

process.on('SIGINT', () => {
  server.close(() => process.exit(0));
});

process.on('SIGTERM', () => {
  server.close(() => process.exit(0));
});

