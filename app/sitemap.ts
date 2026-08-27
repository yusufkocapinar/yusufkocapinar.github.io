import type { MetadataRoute } from "next";
import { getPublishedArticles } from "@/lib/content/articles";
import { getPublishedProjects } from "@/lib/content/projects";
import { getPublishedNotes } from "@/lib/content/notes";
import { SITE_URL } from "@/lib/config";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = ["", "/yazilar", "/projeler", "/notlar", "/hakkimda", "/now"].map(
    (route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: new Date(),
    })
  );

  const [articles, projects, notes] = await Promise.all([
    getPublishedArticles(),
    getPublishedProjects(),
    getPublishedNotes(),
  ]);

  const articleRoutes = articles.map((a) => ({
    url: `${SITE_URL}/yazilar/${a.slug}`,
    lastModified: new Date(a.date),
  }));

  const projectRoutes = projects.map((p) => ({
    url: `${SITE_URL}/projeler/${p.slug}`,
    lastModified: new Date(),
  }));

  const noteRoutes = notes.map((n) => ({
    url: `${SITE_URL}/notlar/${n.slug}`,
    lastModified: new Date(n.date),
  }));

  return [...staticRoutes, ...articleRoutes, ...projectRoutes, ...noteRoutes];
}
