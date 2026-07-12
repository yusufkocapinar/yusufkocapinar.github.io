// components/home/projects/ProjectCard.tsx

import Image from "next/image";
import Link from "next/link";

import type { Project } from "@/data/projects";

type Props = {
  project: Project;
};

export default function ProjectCard({ project }: Props) {
  return (
    <Link
      href={`/projeler/${project.slug}`}
      className="group block overflow-hidden rounded-[36px] border border-border bg-surface transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_60px_rgba(0,0,0,.08)]"
    >
      <div className="relative aspect-[16/8] overflow-hidden">
        <Image
          src={project.cover}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>

      <div className="grid gap-10 p-10 lg:grid-cols-[180px_1fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-secondary">
            {project.category}
          </p>

          <p className="mt-3 text-sm text-secondary">
            {project.year}
          </p>
        </div>

        <div>
          <h3 className="font-serif text-5xl leading-none tracking-[-0.05em] text-primary">
            {project.title}
          </h3>

          <p className="mt-8 max-w-3xl text-lg leading-9 text-secondary">
            {project.description}
          </p>

          <span className="mt-12 inline-flex items-center gap-3 text-sm tracking-[0.12em] uppercase">
            Case Study

            <span className="transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}