// Cache en memoria con TTL (time-to-live) configurable
class MemoryCache {
  constructor(defaultTtl = 300_000) {
    this.store = new Map();
    this.defaultTtl = defaultTtl;
  }
  set(key, value, ttl = this.defaultTtl) {
    const expiresAt = Date.now() + ttl;
    this.store.set(key, { value, expiresAt });
  }
  get(key) {
    const entry = this.store.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) { this.store.delete(key); return null; }
    return entry.value;
  }
  has(key)    { return this.get(key) !== null; }
  delete(key) { this.store.delete(key); }
  clear()     { this.store.clear(); }
  size()      { return this.store.size; }
}
module.exports = new MemoryCache();
