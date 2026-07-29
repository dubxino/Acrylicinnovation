import "server-only";

type LoginAttempt = {
  count: number;
  resetAt: number;
};

const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const MAX_KEYS = 2_000;

const globalForAdminLogin = globalThis as typeof globalThis & {
  adminLoginAttempts?: Map<string, LoginAttempt>;
};

const attempts =
  globalForAdminLogin.adminLoginAttempts ?? new Map<string, LoginAttempt>();

globalForAdminLogin.adminLoginAttempts = attempts;

function prune(now: number) {
  for (const [key, attempt] of attempts) {
    if (attempt.resetAt <= now) {
      attempts.delete(key);
    }
  }

  while (attempts.size >= MAX_KEYS) {
    const oldestKey = attempts.keys().next().value;
    if (typeof oldestKey !== "string") {
      break;
    }
    attempts.delete(oldestKey);
  }
}

export function getAdminLoginRateLimitKey(request: Request, email: string) {
  const forwardedFor = request.headers
    .get("x-forwarded-for")
    ?.split(",")[0]
    ?.trim();
  const clientIp =
    forwardedFor ||
    request.headers.get("x-real-ip")?.trim() ||
    "unknown-client";

  return `${clientIp}:${email.trim().toLowerCase()}`;
}

export function checkAdminLoginRateLimit(key: string) {
  const now = Date.now();
  prune(now);
  const current = attempts.get(key);

  if (!current || current.resetAt <= now) {
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (current.count >= MAX_ATTEMPTS) {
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

export function clearAdminLoginRateLimit(key: string) {
  attempts.delete(key);
}
