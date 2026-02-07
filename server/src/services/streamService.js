import { SensorReading } from '../models/SensorReading.js';
import { AsyncQueue } from './asyncQueue.js';

const queue = new AsyncQueue();

export const createReading = async ({ sensorId, value, timestamp }) => {
  return SensorReading.create({ sensorId, value, timestamp });
};

export const enqueueProcessing = (payload, onComplete) => {
  queue.enqueue(async () => {
    await new Promise((resolve) => setTimeout(resolve, 10));
    const saved = await createReading(payload);
    if (onComplete) {
      onComplete(saved.toObject());
    }
  });
};

export const listReadings = async ({ limit, offset, sensorId }) => {
  const query = sensorId ? { sensorId } : {};
  return SensorReading.find(query)
    .sort({ timestamp: -1 })
    .skip(offset)
    .limit(limit)
    .lean();
};

export const aggregateStats = async () => {
  const totals = await SensorReading.aggregate([
    {
      $group: {
        _id: null,
        avgValue: { $avg: '$value' },
        maxValue: { $max: '$value' },
        minValue: { $min: '$value' },
        total: { $sum: 1 }
      }
    }
  ]);

  const bySensor = await SensorReading.aggregate([
    {
      $group: {
        _id: '$sensorId',
        avgValue: { $avg: '$value' },
        maxValue: { $max: '$value' },
        minValue: { $min: '$value' },
        total: { $sum: 1 }
      }
    },
    { $sort: { total: -1 } },
    { $limit: 20 }
  ]);

  return {
    overall: totals[0] || { avgValue: 0, maxValue: 0, minValue: 0, total: 0 },
    bySensor
  };
};
