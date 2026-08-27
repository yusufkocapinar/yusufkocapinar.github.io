import { getRedisClient } from "@/lib/redis";

/**
 * Persistent content storage for Vercel's serverless/read-only filesystem.
 *
 * Vercel's production runtime does not offer a writable, durable filesystem
 * (any writes to disk are ephemeral and local to a single function
 * invocation), so admin-created/edited content cannot live in `content/*.md`
 * files at runtime the way it did in local development. Instead, each
 * content record is stored as a single Redis value — the exact same
 * Markdown + YAML frontmatter string that used to be written to disk — so
 * the conceptual content format (Markdown/JSON) is unchanged; only where
 * the bytes are persisted has changed.
 *
 * This uses Upstash Redis over HTTPS (no TCP connections, works from
 * serverless/edge functions). On Vercel, adding a "Upstash for Redis"
 * (or legacy "KV") storage integration from the Marketplace automatically
 * injects the right environment variables. See README.md for setup.
 */

function indexKey(collection: string): string {
  return `index:${collection}`;
}

function itemKey(collection: string, slug: string): string {
  return `item:${collection}:${slug}`;
}

export async function listSlugs(collection: string): Promise<string[]> {
  const slugs = await getRedisClient().get<string[]>(indexKey(collection));
  return slugs ?? [];
}

async function saveSlugs(collection: string, slugs: string[]): Promise<void> {
  await getRedisClient().set(indexKey(collection), slugs);
}

export async function getItem(
  collection: string,
  slug: string
): Promise<string | null> {
  const value = await getRedisClient().get<string>(itemKey(collection, slug));
  return value ?? null;
}

export async function setItem(
  collection: string,
  slug: string,
  raw: string
): Promise<void> {
  await getRedisClient().set(itemKey(collection, slug), raw);
  const slugs = await listSlugs(collection);
  if (!slugs.includes(slug)) {
    await saveSlugs(collection, [...slugs, slug]);
  }
}

export async function deleteItem(
  collection: string,
  slug: string
): Promise<void> {
  await getRedisClient().del(itemKey(collection, slug));
  const slugs = await listSlugs(collection);
  if (slugs.includes(slug)) {
    await saveSlugs(
      collection,
      slugs.filter((s) => s !== slug)
    );
  }
}

/**
 * Renames a record's slug (used when an edit changes the slug/title):
 * writes the new key first, then removes the old one.
 */
export async function renameItem(
  collection: string,
  oldSlug: string,
  newSlug: string,
  raw: string
): Promise<void> {
  await setItem(collection, newSlug, raw);
  if (oldSlug !== newSlug) {
    await deleteItem(collection, oldSlug);
  }
}

export async function getValue<T>(key: string): Promise<T | null> {
  const value = await getRedisClient().get<T>(key);
  return value ?? null;
}

export async function setValue<T>(key: string, value: T): Promise<void> {
  await getRedisClient().set(key, value);
}
