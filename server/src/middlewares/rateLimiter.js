export const createRateLimiter = ({ windowMs, max }) => {
  const hits = new Map();

  return (req, res, next) => {
    const now = Date.now();
    const ip = req.ip;
    const timestamps = hits.get(ip) || [];
    const filtered = timestamps.filter((ts) => now - ts < windowMs);
    filtered.push(now);
    hits.set(ip, filtered);

    if (filtered.length > max) {
      res.status(429).json({ error: 'Too many requests. Please slow down.' });
      return;
    }

    next();
  };
};
