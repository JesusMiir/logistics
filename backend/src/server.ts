import app from './app';
import { env } from './config/env';
import { logger } from './config/logger';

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

