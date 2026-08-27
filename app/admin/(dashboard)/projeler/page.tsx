import Link from "next/link";
import { getAllProjects } from "@/lib/content/projects";
import Button from "@/components/ui/Button";

export default async function AdminProjectsPage() {
  const projects = await getAllProjects();

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-heading text-2xl text-ink">Projeler</h1>
        <Link href="/admin/projeler/yeni">
          <Button>Yeni proje</Button>
        </Link>
      </div>

      {projects.length === 0 ? (
        <p className="text-sm text-muted">Henüz proje yok.</p>
      ) : (
        <ul className="divide-y divide-line rounded-md border border-line bg-white">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/admin/projeler/${project.slug}`}
                className="flex items-center justify-between gap-4 px-4 py-3 no-underline hover:bg-surface"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm text-ink">{project.title}</p>
                  <p className="text-xs text-muted">
                    {project.year} · {project.category || "kategori yok"}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-xs ${
                    project.contentStatus === "published"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {project.contentStatus === "published" ? "Yayında" : "Taslak"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
