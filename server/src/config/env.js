import dotenv from 'dotenv';

dotenv.config();

const required = ['MONGODB_URI', 'PORT', 'WS_PORT'];
required.forEach((key) => {
  if (!process.env[key]) {
    throw new Error(`Missing required env var: ${key}`);
  }
});

export const env = {
  port: Number(process.env.PORT),
  wsPort: Number(process.env.WS_PORT),
  mongodbUri: process.env.MONGODB_URI,
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigin: process.env.CORS_ORIGIN || '*',
  rateLimitWindowMs: Number(process.env.RATE_LIMIT_WINDOW_MS || 10000),
  rateLimitMax: Number(process.env.RATE_LIMIT_MAX || 120)
};
