import Link from "next/link";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

import { featuredProjects } from "@/data/projects";

export default function Projects() {
  return (
    <section className="section-padding">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="text-xs uppercase tracking-[0.35em] text-secondary">
                PROJECTS
              </span>

              <h2
                className="
                  mt-6
                  font-serif
                  text-5xl
                  leading-[0.92]
                  tracking-[-0.08em]
                  md:text-7xl
                "
              >
                Selected work.
              </h2>

              <p
                className="
                  mt-8
                  max-w-2xl
                  text-lg
                  leading-9
                  text-secondary
                "
              >
                Research projects, software and experiments that represent my
                current direction.
              </p>
            </div>

            <Button
              href="/projeler"
              variant="secondary"
            >
              View Archive
            </Button>
          </div>
        </Reveal>

        <div className="mt-24 grid gap-8 lg:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <Reveal
              key={project.title}
              delay={index * 0.08}
            >
              <Link
                href="/projeler"
                className="
                  group
                  overflow-hidden
                  rounded-[36px]
                  border
                  border-border
                  bg-white
                  transition-all
                  duration-500
                  hover:-translate-y-2
                  premium-shadow
                  hover:-translate-y-3
                "
              >
                <div className="aspect-[16/10] bg-neutral-200" />

                <div className="p-10">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.25em] text-secondary">
                      {project.category}
                    </span>

                    <span className="text-sm text-secondary">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-6 font-serif text-3xl tracking-[-0.05em]">
                    {project.title}
                  </h3>

                  <div className="mt-10 flex items-center gap-2 text-sm font-medium">
                    View Project

                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}