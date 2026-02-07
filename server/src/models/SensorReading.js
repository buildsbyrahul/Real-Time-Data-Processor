import mongoose from 'mongoose';

const sensorReadingSchema = new mongoose.Schema(
  {
    sensorId: { type: String, required: true, index: true },
    value: { type: Number, required: true },
    timestamp: { type: Date, required: true, index: true }
  },
  {
    timestamps: true
  }
);

sensorReadingSchema.index({ sensorId: 1, timestamp: -1 });

export const SensorReading = mongoose.model('SensorReading', sensorReadingSchema);
