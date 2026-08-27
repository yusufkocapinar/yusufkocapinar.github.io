import matter from "gray-matter";
import type { Note, NoteInput } from "@/lib/types";
import { slugify } from "@/lib/utils/slug";
import { getItem, setItem, deleteItem, listSlugs, renameItem } from "@/lib/content/store";

const COLLECTION = "notes";

function parseRecord(slug: string, raw: string): Note {
  const { data, content } = matter(raw);
  return {
    id: slug,
    slug,
    title: data.title ?? "",
    date: data.date ?? "",
    topic: data.topic ?? "",
    tags: Array.isArray(data.tags) ? data.tags : [],
    status: data.status === "published" ? "published" : "draft",
    content: content.trim(),
  };
}

async function loadAll(): Promise<Note[]> {
  const slugs = await listSlugs(COLLECTION);
  const records = await Promise.all(
    slugs.map(async (slug) => {
      const raw = await getItem(COLLECTION, slug);
      return raw ? parseRecord(slug, raw) : null;
    })
  );
  return records.filter((n): n is Note => n !== null);
}

export async function getAllNotes(): Promise<Note[]> {
  const notes = await loadAll();
  return notes.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPublishedNotes(): Promise<Note[]> {
  return (await getAllNotes()).filter((n) => n.status === "published");
}

export async function getNoteBySlug(slug: string): Promise<Note | null> {
  const raw = await getItem(COLLECTION, slug);
  return raw ? parseRecord(slug, raw) : null;
}

function toFrontmatter(input: Omit<NoteInput, "slug">) {
  return {
    title: input.title,
    date: input.date,
    topic: input.topic,
    tags: input.tags,
    status: input.status,
  };
}

export async function createNote(input: NoteInput): Promise<Note> {
  const slug = slugify(input.slug || input.title);
  if (!slug) throw new Error("Geçerli bir başlık/slug gerekli.");

  const existing = await getItem(COLLECTION, slug);
  if (existing) throw new Error("Bu slug ile bir not zaten var.");

  const data = toFrontmatter(input);
  const file = matter.stringify(input.content ?? "", data);
  await setItem(COLLECTION, slug, file);

  const created = await getNoteBySlug(slug);
  if (!created) throw new Error("Not oluşturuldu ama okunamadı.");
  return created;
}

export async function updateNote(currentSlug: string, input: NoteInput): Promise<Note> {
  const existing = await getNoteBySlug(currentSlug);
  if (!existing) throw new Error("Not bulunamadı.");

  const nextSlug = slugify(input.slug || input.title) || currentSlug;
  const data = toFrontmatter(input);
  const file = matter.stringify(input.content ?? "", data);

  if (nextSlug !== currentSlug) {
    const clash = await getItem(COLLECTION, nextSlug);
    if (clash) throw new Error("Bu slug ile başka bir not zaten var.");
    await renameItem(COLLECTION, currentSlug, nextSlug, file);
  } else {
    await setItem(COLLECTION, currentSlug, file);
  }

  const updated = await getNoteBySlug(nextSlug);
  if (!updated) throw new Error("Not güncellendi ama okunamadı.");
  return updated;
}

export async function deleteNote(slug: string): Promise<void> {
  await deleteItem(COLLECTION, slug);
}
