const API_URL = import.meta.env.VITE_API_URL;

export const fetchStats = async () => {
  const response = await fetch(`${API_URL}/api/sensors/stats`);
  if (!response.ok) {
    throw new Error('Failed to load stats');
  }
  return response.json();
};

export const fetchReadings = async ({ limit = 100, offset = 0 } = {}) => {
  const response = await fetch(`${API_URL}/api/sensors/readings?limit=${limit}&offset=${offset}`);
  if (!response.ok) {
    throw new Error('Failed to load readings');
  }
  return response.json();
};
