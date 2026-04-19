// backend/lib/redis.js
// Mocking Redis to avoid connection errors for local development
export const redis = {
    get: async () => null,
    set: async () => null,
    del: async () => null,
    setex: async () => null,
    on: () => {}, // Prevents "on error" crashes
};