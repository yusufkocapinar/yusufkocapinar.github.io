import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import Link from "next/link";

export default function Writing() {
  return (
    <section className="py-32 md:py-40">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-secondary">
                Writing
              </span>

              <h2 className="mt-5 font-serif text-5xl tracking-[-0.05em] md:text-6xl">
                Placeholder
              </h2>

              <p className="mt-6 max-w-2xl leading-8 text-secondary">
                Placeholder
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

        <div className="mt-20 grid gap-8 lg:grid-cols-2">
          {[1, 2].map((item) => (
            <Reveal
              key={item}
              delay={item * 0.1}
            >
              <Link
                href="/yazilar"
                className="
                  group
                  rounded-[30px]
                  border
                  border-border
                  p-8
                  transition-all
                  duration-500
                  hover:-translate-y-1
                  hover:shadow-xl
                "
              >
                <span className="text-xs uppercase tracking-[0.28em] text-secondary">
                  Article
                </span>

                <h3 className="mt-5 font-serif text-3xl tracking-[-0.04em]">
                  Placeholder
                </h3>

                <p className="mt-6 leading-8 text-secondary">
                  Placeholder
                </p>

                <div className="mt-10 flex items-center gap-3 text-sm">
                  Read

                  <span className="transition-transform group-hover:translate-x-1">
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