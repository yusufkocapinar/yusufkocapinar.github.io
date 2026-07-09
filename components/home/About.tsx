import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";

export default function About() {
  return (
    <section
      id="about"
      className="py-32 md:py-40"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-secondary">
                About
              </span>

              <h2 className="mt-5 font-serif text-5xl tracking-[-0.05em] text-primary md:text-6xl">
                Placeholder
              </h2>

              <p className="mt-6 max-w-2xl leading-8 text-secondary">
                Placeholder
              </p>
            </div>

            <Button href="/hakkimda">
              More About Me
            </Button>
          </div>
        </Reveal>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          {[
            "Placeholder",
            "Placeholder",
            "Placeholder",
          ].map((title, index) => (
            <Reveal
              key={index}
              delay={index * 0.1}
            >
              <article
                className="
                  rounded-[32px]
                  border
                  border-border
                  bg-surface
                  p-8
                  transition-all
                  duration-500
                  hover:-translate-y-1
                  hover:shadow-xl
                "
              >
                <h3 className="font-serif text-3xl tracking-[-0.04em]">
                  {title}
                </h3>

                <p className="mt-6 leading-8 text-secondary">
                  Placeholder
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}