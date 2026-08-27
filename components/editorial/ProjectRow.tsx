import Link from "next/link";
import type { Project } from "@/lib/types";
import StatusPill from "@/components/ui/StatusPill";

export default function ProjectRow({ project }: { project: Project }) {
  return (
    <Link
      href={`/projeler/${project.slug}`}
      className="group block border-b hairline py-6 no-underline first:pt-0 last:border-b-0"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <h3 className="font-heading text-xl text-ink transition-colors group-hover:text-muted sm:text-[1.35rem]">
          {project.title}
        </h3>
        <div className="flex shrink-0 items-center gap-3 text-xs uppercase tracking-[0.08em] text-muted">
          <span>{project.year}</span>
          <span aria-hidden>·</span>
          <StatusPill status={project.status} />
        </div>
      </div>
      <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">
        {project.description}
      </p>
      {project.technologies.length > 0 && (
        <p className="mt-2 text-xs text-muted">
          {project.technologies.join(" · ")}
        </p>
      )}
    </Link>
  );
}
