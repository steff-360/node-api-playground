// Rate limiter en memoria: max N requests por ventana de tiempo
function rateLimiter({ max = 100, windowMs = 60_000 } = {}) {
  const store = new Map();
  return (req, res, next) => {
    const key = req.ip;
    const now = Date.now();
    const entry = store.get(key) || { count: 0, start: now };
    if (now - entry.start > windowMs) {
      entry.count = 0; entry.start = now;
    }
    entry.count++;
    store.set(key, entry);
    res.setHeader('X-RateLimit-Limit', max);
    res.setHeader('X-RateLimit-Remaining', Math.max(0, max - entry.count));
    if (entry.count > max) {
      return res.status(429).json({ error: 'Too many requests' });
    }
    next();
  };
}
module.exports = rateLimiter;
