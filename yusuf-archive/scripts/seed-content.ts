/* eslint-disable no-console */
// Pushes the reference content kept in content/{articles,projects,notes}/*.md
// and content/now/now.json into Redis. Useful for the very first deploy
// (so the site isn't empty) or for restoring known content. Safe to
// re-run: it overwrites existing records with the same slug.
import fs from "node:fs";
import path from "node:path";
import { setItem, setValue } from "../lib/content/store";

// Run with: npm run seed:content
// (uses Node's built-in --env-file flag to load .env.local — no extra
// dependency needed; requires Node 20.6+ / 21.7+, same as Vercel's runtime)

const CONTENT_DIR = path.join(process.cwd(), "content");

function readMarkdownDir(dir: string): { slug: string; raw: string }[] {
  const full = path.join(CONTENT_DIR, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".md"))
    .map((file) => ({
      slug: file.replace(/\.md$/, ""),
      raw: fs.readFileSync(path.join(full, file), "utf-8"),
    }));
}

async function seedCollection(collection: string, dir: string) {
  const records = readMarkdownDir(dir);
  for (const { slug, raw } of records) {
    await setItem(collection, slug, raw);
    console.log(`  + ${collection}/${slug}`);
  }
  return records.length;
}

async function seedNow() {
  const file = path.join(CONTENT_DIR, "now", "now.json");
  if (!fs.existsSync(file)) return;
  const data = JSON.parse(fs.readFileSync(file, "utf-8"));
  await setValue("content:now", data);
  console.log("  + now");
}

async function main() {
  console.log("İçerik Redis'e aktarılıyor...\n");

  console.log("Yazılar:");
  const articles = await seedCollection("articles", "articles");

  console.log("Projeler:");
  const projects = await seedCollection("projects", "projects");

  console.log("Notlar:");
  const notes = await seedCollection("notes", "notes");

  console.log("Now:");
  await seedNow();

  console.log(
    `\nTamamlandı: ${articles} yazı, ${projects} proje, ${notes} not aktarıldı.`
  );
}

main().catch((err) => {
  console.error("Seed işlemi başarısız:", err);
  process.exit(1);
});
