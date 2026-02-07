export const generateReading = (index = 0) => {
  const sensorId = `sensor-${String(index % 50).padStart(3, '0')}`;
  return {
    sensorId,
    value: Number((Math.random() * 100).toFixed(2)),
    timestamp: new Date().toISOString()
  };
};

export const generateBatch = (count = 1000) => {
  return Array.from({ length: count }, (_, index) => generateReading(index));
};
