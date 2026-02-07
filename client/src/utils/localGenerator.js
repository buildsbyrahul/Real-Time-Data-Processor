const sensors = Array.from({ length: 80 }, (_, index) => `sensor-${String(index).padStart(3, '0')}`);

export const generateLocalReading = () => {
  const sensorId = sensors[Math.floor(Math.random() * sensors.length)];
  return {
    sensorId,
    value: Number((Math.random() * 100).toFixed(2)),
    timestamp: new Date().toISOString()
  };
};
