import { WebSocketServer } from 'ws';
import { logger } from './config/logger.js';
import { enqueueProcessing } from './services/streamService.js';
import { generateReading } from './utils/dataGenerator.js';

export const startWsServer = (port) => {
  const wss = new WebSocketServer({ port });
  let counter = 0;

  const interval = setInterval(() => {
    const reading = generateReading(counter++);
    enqueueProcessing(reading, (saved) => {
      broadcast(wss, { type: 'reading', data: saved });
    });
  }, 80);

  wss.on('connection', (ws) => {
    logger.info('WS client connected');

    ws.on('message', (message) => {
      try {
        const payload = JSON.parse(message.toString());
        if (payload.type === 'ingest') {
          enqueueProcessing(payload.data, (saved) => {
            broadcast(wss, { type: 'reading', data: saved });
          });
        }
      } catch (error) {
        logger.error(`WS message error: ${error.message}`);
      }
    });

    ws.on('close', () => {
      logger.info('WS client disconnected');
    });
  });

  wss.on('close', () => {
    clearInterval(interval);
  });

  logger.info(`WebSocket server listening on ${port}`);
  return wss;
};

const broadcast = (wss, payload) => {
  const message = JSON.stringify(payload);
  wss.clients.forEach((client) => {
    if (client.readyState === 1) {
      client.send(message);
    }
  });
};
