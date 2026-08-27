import type { Metadata } from "next";
import { getPublishedProjects } from "@/lib/content/projects";
import ProjectRow from "@/components/editorial/ProjectRow";

export const metadata: Metadata = {
  title: "Projeler",
  description: "Üzerinde çalıştığım ve tamamladığım projeler.",
};

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();

  return (
    <div className="container-archive py-16 sm:py-20">
      <header className="mb-12 max-w-2xl">
        <p className="mb-3 text-xs uppercase tracking-[0.14em] text-muted">Arşiv</p>
        <h1 className="font-heading text-4xl text-ink">Projeler</h1>
        <p className="mt-4 text-muted">
          Bir problemden yola çıkan, geliştirme sürecinde şekillenen ve
          hâlâ üzerinde düşündüğüm çalışmalar.
        </p>
      </header>

      {projects.length === 0 ? (
        <p className="text-muted">Henüz yayınlanmış bir proje yok.</p>
      ) : (
        <div>
          {projects.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
