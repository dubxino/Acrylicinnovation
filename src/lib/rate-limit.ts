import "server-only";

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

type RateLimitStore = Map<string, RateLimitEntry>;

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_KEYS = 10_000;

const globalForRateLimit = globalThis as typeof globalThis & {
  enquiryRateLimitStore?: RateLimitStore;
  enquiryRateLimitLastPrunedAt?: number;
};

const store =
  globalForRateLimit.enquiryRateLimitStore ??
  new Map<string, RateLimitEntry>();

globalForRateLimit.enquiryRateLimitStore = store;

function pruneRateLimitStore(now: number) {
  const lastPrunedAt =
    globalForRateLimit.enquiryRateLimitLastPrunedAt ?? 0;

  if (now - lastPrunedAt < WINDOW_MS && store.size < MAX_KEYS) {
    return;
  }

  for (const [key, entry] of store) {
    if (entry.resetAt <= now) {
      store.delete(key);
    }
  }

  while (store.size >= MAX_KEYS) {
    const oldestKey = store.keys().next().value;
    if (typeof oldestKey !== "string") {
      break;
    }
    store.delete(oldestKey);
  }

  globalForRateLimit.enquiryRateLimitLastPrunedAt = now;
}

export function checkEnquiryRateLimit(key: string) {
  const now = Date.now();
  pruneRateLimitStore(now);
  const current = store.get(key);

  if (!current || current.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (current.count >= MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(
        1,
        Math.ceil((current.resetAt - now) / 1000),
      ),
    };
  }

  current.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}
