interface RateLimitEntry { count: number; resetTime: number; }

const store = new Map<string, RateLimitEntry>();

// Clean up expired entries every minute
setInterval(() => {
  const now = Date.now();
  store.forEach((v, k) => {
    if (v.resetTime < now) store.delete(k);
  });
}, 60_000);

export function rateLimit(
  identifier: string,
  options: { windowMs?: number; max?: number; keyPrefix?: string } = {}
): { success: boolean; remaining: number; resetTime: number } {
  const { windowMs = 900_000, max = 10, keyPrefix = "rl" } = options;
  const key = `${keyPrefix}:${identifier}`;
  const now = Date.now();
  const entry = store.get(key);

  if (!entry || entry.resetTime < now) {
    store.set(key, { count: 1, resetTime: now + windowMs });
    return { success: true, remaining: max - 1, resetTime: now + windowMs };
  }

  if (entry.count >= max) {
    return { success: false, remaining: 0, resetTime: entry.resetTime };
  }

  entry.count++;
  return { success: true, remaining: max - entry.count, resetTime: entry.resetTime };
}

export function getClientIP(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}
