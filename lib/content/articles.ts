import matter from "gray-matter";
import type { Article, ArticleInput } from "@/lib/types";
import { estimateReadingTime } from "@/lib/utils/readingTime";
import { slugify } from "@/lib/utils/slug";
import { getItem, setItem, deleteItem, listSlugs, renameItem } from "@/lib/content/store";

const COLLECTION = "articles";

function parseRecord(slug: string, raw: string): Article {
  const { data, content } = matter(raw);
  return {
    id: slug,
    slug,
    title: data.title ?? "",
    excerpt: data.excerpt ?? "",
    date: data.date ?? "",
    category: data.category ?? "",
    tags: Array.isArray(data.tags) ? data.tags : [],
    readingTime: estimateReadingTime(content),
    coverImage: data.coverImage || undefined,
    featured: Boolean(data.featured),
    status: data.status === "published" ? "published" : "draft",
    content: content.trim(),
  };
}

async function loadAll(): Promise<Article[]> {
  const slugs = await listSlugs(COLLECTION);
  const records = await Promise.all(
    slugs.map(async (slug) => {
      const raw = await getItem(COLLECTION, slug);
      return raw ? parseRecord(slug, raw) : null;
    })
  );
  return records.filter((a): a is Article => a !== null);
}

export async function getAllArticles(): Promise<Article[]> {
  const articles = await loadAll();
  return articles.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPublishedArticles(): Promise<Article[]> {
  return (await getAllArticles()).filter((a) => a.status === "published");
}

export async function getFeaturedArticles(limit = 3): Promise<Article[]> {
  return (await getPublishedArticles()).filter((a) => a.featured).slice(0, limit);
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const raw = await getItem(COLLECTION, slug);
  return raw ? parseRecord(slug, raw) : null;
}

function toFrontmatter(input: Omit<ArticleInput, "slug">) {
  return {
    title: input.title,
    excerpt: input.excerpt,
    date: input.date,
    category: input.category,
    tags: input.tags,
    coverImage: input.coverImage ?? "",
    featured: input.featured,
    status: input.status,
  };
}

export async function createArticle(input: ArticleInput): Promise<Article> {
  const slug = slugify(input.slug || input.title);
  if (!slug) throw new Error("Geçerli bir başlık/slug gerekli.");

  const existing = await getItem(COLLECTION, slug);
  if (existing) throw new Error("Bu slug ile bir yazı zaten var.");

  const data = toFrontmatter(input);
  const file = matter.stringify(input.content ?? "", data);
  await setItem(COLLECTION, slug, file);

  const created = await getArticleBySlug(slug);
  if (!created) throw new Error("Yazı oluşturuldu ama okunamadı.");
  return created;
}

export async function updateArticle(
  currentSlug: string,
  input: ArticleInput
): Promise<Article> {
  const existing = await getArticleBySlug(currentSlug);
  if (!existing) throw new Error("Yazı bulunamadı.");

  const nextSlug = slugify(input.slug || input.title) || currentSlug;
  const data = toFrontmatter(input);
  const file = matter.stringify(input.content ?? "", data);

  if (nextSlug !== currentSlug) {
    const clash = await getItem(COLLECTION, nextSlug);
    if (clash) throw new Error("Bu slug ile başka bir yazı zaten var.");
    await renameItem(COLLECTION, currentSlug, nextSlug, file);
  } else {
    await setItem(COLLECTION, currentSlug, file);
  }

  const updated = await getArticleBySlug(nextSlug);
  if (!updated) throw new Error("Yazı güncellendi ama okunamadı.");
  return updated;
}

export async function deleteArticle(slug: string): Promise<void> {
  await deleteItem(COLLECTION, slug);
}
