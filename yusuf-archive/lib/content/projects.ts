import matter from "gray-matter";
import type { Project, ProjectInput } from "@/lib/types";
import { slugify } from "@/lib/utils/slug";
import { getItem, setItem, deleteItem, listSlugs, renameItem } from "@/lib/content/store";

const COLLECTION = "projects";

function parseRecord(slug: string, raw: string): Project {
  const { data, content } = matter(raw);
  return {
    id: slug,
    slug,
    title: data.title ?? "",
    description: data.description ?? "",
    year: Number(data.year) || new Date().getFullYear(),
    status: data.status ?? "devam-ediyor",
    category: data.category ?? "",
    technologies: Array.isArray(data.technologies) ? data.technologies : [],
    collaborators: Array.isArray(data.collaborators) ? data.collaborators : [],
    links: Array.isArray(data.links) ? data.links : [],
    coverImage: data.coverImage || undefined,
    featured: Boolean(data.featured),
    contentStatus: data.contentStatus === "published" ? "published" : "draft",
    content: content.trim(),
  };
}

async function loadAll(): Promise<Project[]> {
  const slugs = await listSlugs(COLLECTION);
  const records = await Promise.all(
    slugs.map(async (slug) => {
      const raw = await getItem(COLLECTION, slug);
      return raw ? parseRecord(slug, raw) : null;
    })
  );
  return records.filter((p): p is Project => p !== null);
}

export async function getAllProjects(): Promise<Project[]> {
  const projects = await loadAll();
  return projects.sort((a, b) => b.year - a.year);
}

export async function getPublishedProjects(): Promise<Project[]> {
  return (await getAllProjects()).filter((p) => p.contentStatus === "published");
}

export async function getFeaturedProjects(limit = 3): Promise<Project[]> {
  return (await getPublishedProjects()).filter((p) => p.featured).slice(0, limit);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const raw = await getItem(COLLECTION, slug);
  return raw ? parseRecord(slug, raw) : null;
}

function toFrontmatter(input: Omit<ProjectInput, "slug">) {
  return {
    title: input.title,
    description: input.description,
    year: input.year,
    status: input.status,
    category: input.category,
    technologies: input.technologies,
    collaborators: input.collaborators,
    links: input.links,
    coverImage: input.coverImage ?? "",
    featured: input.featured,
    contentStatus: input.contentStatus,
  };
}

export async function createProject(input: ProjectInput): Promise<Project> {
  const slug = slugify(input.slug || input.title);
  if (!slug) throw new Error("Geçerli bir başlık/slug gerekli.");

  const existing = await getItem(COLLECTION, slug);
  if (existing) throw new Error("Bu slug ile bir proje zaten var.");

  const data = toFrontmatter(input);
  const file = matter.stringify(input.content ?? "", data);
  await setItem(COLLECTION, slug, file);

  const created = await getProjectBySlug(slug);
  if (!created) throw new Error("Proje oluşturuldu ama okunamadı.");
  return created;
}

export async function updateProject(
  currentSlug: string,
  input: ProjectInput
): Promise<Project> {
  const existing = await getProjectBySlug(currentSlug);
  if (!existing) throw new Error("Proje bulunamadı.");

  const nextSlug = slugify(input.slug || input.title) || currentSlug;
  const data = toFrontmatter(input);
  const file = matter.stringify(input.content ?? "", data);

  if (nextSlug !== currentSlug) {
    const clash = await getItem(COLLECTION, nextSlug);
    if (clash) throw new Error("Bu slug ile başka bir proje zaten var.");
    await renameItem(COLLECTION, currentSlug, nextSlug, file);
  } else {
    await setItem(COLLECTION, currentSlug, file);
  }

  const updated = await getProjectBySlug(nextSlug);
  if (!updated) throw new Error("Proje güncellendi ama okunamadı.");
  return updated;
}

export async function deleteProject(slug: string): Promise<void> {
  await deleteItem(COLLECTION, slug);
}
