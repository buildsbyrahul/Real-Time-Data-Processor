import mongoose from 'mongoose';
import { logger } from './logger.js';

export const connectDatabase = async (mongodbUri) => {
  mongoose.set('strictQuery', true);
  await mongoose.connect(mongodbUri, {
    autoIndex: false,
    maxPoolSize: 20
  });
  logger.info('MongoDB connected');
};
