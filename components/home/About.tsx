import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

import { aboutCards } from "@/data/about";

export default function About() {
  return (
    <section
      id="about"
      className="section-padding"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <span className="text-xs uppercase tracking-[0.35em] text-secondary">
                ABOUT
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
                Building at the intersection of science,
                technology and design.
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
                I enjoy creating products, conducting research and documenting
                ideas that compound over time.
              </p>
            </div>

            <Button href="/hakkimda">
              More About Me
            </Button>
          </div>
        </Reveal>

        <div className="mt-24 grid gap-8 lg:grid-cols-3">
          {aboutCards.map((card, index) => (
            <Reveal
              key={card.title}
              delay={index * 0.08}
            >
              <article
                className="
                  h-full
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
                <h3 className="font-serif text-3xl tracking-[-0.05em]">
                  {card.title}
                </h3>

                <p className="mt-6 leading-8 text-secondary">
                  {card.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}