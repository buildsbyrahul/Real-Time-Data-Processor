import { createApp } from './app.js';
import { connectDatabase } from './config/database.js';
import { env } from './config/env.js';
import { logger } from './config/logger.js';
import { startWsServer } from './wsServer.js';

const start = async () => {
  try {
    await connectDatabase(env.mongodbUri);
    const app = createApp();

    app.listen(env.port, () => {
      logger.info(`API server listening on ${env.port}`);
    });

    startWsServer(env.wsPort);
  } catch (error) {
    logger.error(`Server startup failed: ${error.message}`);
    process.exit(1);
  }
};

start();
