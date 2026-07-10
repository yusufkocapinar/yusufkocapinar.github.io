import Link from "next/link";

import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

import { writingArticles } from "@/data/writing";

export default function Writing() {
  return (
    <section className="section-padding">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="text-xs uppercase tracking-[0.35em] text-secondary">
                WRITING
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
                Ideas worth remembering.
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
                A collection of essays, notes and observations gathered
                throughout my journey.
              </p>
            </div>

            <Button
              href="/yazilar"
              variant="secondary"
            >
              View All
            </Button>
          </div>
        </Reveal>

        <div className="mt-24 grid gap-8 lg:grid-cols-2">
          {writingArticles.map((article, index) => (
            <Reveal
              key={article.title}
              delay={index * 0.08}
            >
              <Link
                href="/yazilar"
                className="
                  group
                  rounded-[36px]
                  border
                  border-border
                  bg-white
                  p-10
                  transition-all
                  duration-500
                  hover:-translate-y-2
                  premium-shadow
                  hover:-translate-y-3
                "
              >
                <span className="text-xs uppercase tracking-[0.28em] text-secondary">
                  Article
                </span>

                <h3 className="mt-6 font-serif text-3xl tracking-[-0.05em]">
                  {article.title}
                </h3>

                <p className="mt-6 leading-8 text-secondary">
                  {article.description}
                </p>

                <div className="mt-10 flex items-center gap-2 text-sm font-medium">
                  Read

                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}