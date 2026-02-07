import { enqueueProcessing, listReadings, aggregateStats } from '../services/streamService.js';

export const ingestReading = async (req, res, next) => {
  try {
    const { sensorId, value, timestamp } = req.body;

    enqueueProcessing({ sensorId, value, timestamp: new Date(timestamp) });

    res.status(202).json({ status: 'accepted' });
  } catch (error) {
    next(error);
  }
};

export const getReadings = async (req, res, next) => {
  try {
    const limit = Number(req.query.limit || 100);
    const offset = Number(req.query.offset || 0);
    const sensorId = req.query.sensorId;

    const readings = await listReadings({ limit, offset, sensorId });
    res.json({ data: readings });
  } catch (error) {
    next(error);
  }
};

export const getStats = async (req, res, next) => {
  try {
    const stats = await aggregateStats();
    res.json({ data: stats });
  } catch (error) {
    next(error);
  }
};
