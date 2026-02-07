import express from 'express';
import { ingestReading, getReadings, getStats } from '../controllers/sensorController.js';
import { validateBody } from '../middlewares/validator.js';

const router = express.Router();

router.post(
  '/ingest',
  validateBody({
    sensorId: { required: true, type: 'string' },
    value: { required: true, type: 'number' },
    timestamp: { required: true, type: 'string' }
  }),
  ingestReading
);

router.get('/readings', getReadings);
router.get('/stats', getStats);

export default router;
