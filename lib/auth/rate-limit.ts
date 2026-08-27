import { getRedisClient } from "@/lib/redis";

const WINDOW_SECONDS = 5 * 60; // 5 minutes
const MAX_ATTEMPTS = 8;

/**
 * Tracks failed login attempts per client IP in Redis (with a TTL), so the
 * limit is durable and shared across serverless function instances — an
 * in-memory counter would reset on every cold start and wouldn't be shared
 * between concurrent invocations, making it easy to bypass on Vercel.
 *
 * Returns true if the request should be blocked.
 */
export async function isLoginRateLimited(identifier: string): Promise<boolean> {
  const key = `ratelimit:login:${identifier}`;
  const client = getRedisClient();
  const count = await client.incr(key);
  if (count === 1) {
    await client.expire(key, WINDOW_SECONDS);
  }
  return count > MAX_ATTEMPTS;
}

export function getClientIdentifier(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp;
  return "unknown";
}
