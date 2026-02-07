import mongoose from 'mongoose';
import { env } from '../src/config/env.js';
import { SensorReading } from '../src/models/SensorReading.js';
import { generateBatch } from '../src/utils/dataGenerator.js';
import { logger } from '../src/config/logger.js';

const seed = async () => {
  try {
    await mongoose.connect(env.mongodbUri);
    await SensorReading.deleteMany({});
    const batch = generateBatch(5000).map((reading) => ({
      ...reading,
      timestamp: new Date(reading.timestamp)
    }));
    await SensorReading.insertMany(batch, { ordered: false });
    logger.info('Database seeded');
  } catch (error) {
    logger.error(`Seed failed: ${error.message}`);
  } finally {
    await mongoose.disconnect();
  }
};

seed();
