export type ContentStatus = "draft" | "published";

export type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO date, e.g. 2026-03-14
  category: string;
  tags: string[];
  readingTime: number; // minutes, computed
  coverImage?: string;
  featured: boolean;
  status: ContentStatus;
  content: string; // markdown body
};

export type ArticleInput = Omit<Article, "id" | "readingTime"> & {
  id?: string;
};

export type ProjectStatus = "fikir" | "devam-ediyor" | "duraklatildi" | "tamamlandi";

export type Project = {
  id: string;
  slug: string;
  title: string;
  description: string; // short description
  year: number;
  status: ProjectStatus;
  category: string;
  technologies: string[];
  collaborators: string[];
  links: { label: string; url: string }[];
  coverImage?: string;
  featured: boolean;
  contentStatus: ContentStatus;
  content: string; // markdown body — problem/approach/etc.
};

export type ProjectInput = Omit<Project, "id"> & { id?: string };

export type Note = {
  id: string;
  slug: string;
  title: string;
  date: string;
  topic: string;
  tags: string[];
  status: ContentStatus;
  content: string;
};

export type NoteInput = Omit<Note, "id"> & { id?: string };

export type NowContent = {
  updatedAt: string;
  suAnda: string;
  ogreniyorum: string;
  uzerindeCalisiyorum: string;
  okuyorum: string;
  dusunuyorum: string;
};
