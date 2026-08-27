import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/lib/content/projects";
import MarkdownContent from "@/components/content/MarkdownContent";
import StatusPill from "@/components/ui/StatusPill";

type Props = { params: { slug: string } };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProjectBySlug(params.slug);
  if (!project || project.contentStatus !== "published") return {};
  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: project.coverImage ? [project.coverImage] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProjectBySlug(params.slug);
  if (!project || project.contentStatus !== "published") notFound();

  return (
    <article className="container-archive py-16 sm:py-20">
      <header className="mx-auto mb-10 max-w-prose">
        <div className="mb-4 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.1em] text-muted">
          <span>{project.category}</span>
          <span aria-hidden>·</span>
          <span>{project.year}</span>
          <span aria-hidden>·</span>
          <StatusPill status={project.status} />
        </div>
        <h1 className="font-heading text-4xl leading-tight text-ink sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          {project.description}
        </p>

        {(project.technologies.length > 0 || project.collaborators.length > 0) && (
          <dl className="mt-8 grid gap-4 border-y hairline py-6 sm:grid-cols-2">
            {project.technologies.length > 0 && (
              <div>
                <dt className="mb-1 text-xs uppercase tracking-[0.1em] text-muted">
                  Yöntem / Teknoloji
                </dt>
                <dd className="text-sm text-ink">
                  {project.technologies.join(", ")}
                </dd>
              </div>
            )}
            {project.collaborators.length > 0 && (
              <div>
                <dt className="mb-1 text-xs uppercase tracking-[0.1em] text-muted">
                  Birlikte çalışılanlar
                </dt>
                <dd className="text-sm text-ink">
                  {project.collaborators.join(", ")}
                </dd>
              </div>
            )}
          </dl>
        )}
      </header>

      <div className="mx-auto">
        <MarkdownContent markdown={project.content} />
      </div>

      {project.links.length > 0 && (
        <div className="mx-auto mt-12 flex max-w-prose flex-wrap gap-4 border-t hairline pt-6 text-sm">
          {project.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              className="text-ink"
              target="_blank"
              rel="noreferrer noopener"
            >
              {link.label} →
            </a>
          ))}
        </div>
      )}
    </article>
  );
}
