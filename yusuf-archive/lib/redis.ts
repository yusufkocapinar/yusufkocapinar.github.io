import { Redis } from "@upstash/redis";

let cachedClient: Redis | null = null;

/**
 * Returns a singleton Upstash Redis client, configured from either the
 * `KV_REST_API_*` env vars (set automatically by Vercel's "KV" / Upstash
 * Marketplace storage integration) or the raw `UPSTASH_REDIS_REST_*` vars
 * (if you provision Upstash directly). See README.md for setup.
 */
export function getRedisClient(): Redis {
  if (cachedClient) return cachedClient;

  const url =
    process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token =
    process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    throw new Error(
      "Redis yapılandırılmamış: KV_REST_API_URL / KV_REST_API_TOKEN " +
        "(veya UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN) ortam " +
        "değişkenleri tanımlı değil. README.md içindeki 'Vercel'e dağıtım' " +
        "bölümüne bakın."
    );
  }

  cachedClient = new Redis({ url, token });
  return cachedClient;
}
