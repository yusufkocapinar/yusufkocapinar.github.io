import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

export default function ProjectsHero() {
  return (
    <Section className="pt-48">
      <Container>
        <span className="text-sm uppercase tracking-[0.3em] text-secondary">
          Projects
        </span>

        <h1 className="mt-8 max-w-5xl font-serif text-7xl leading-[0.9] tracking-[-0.08em]">
          Research,
          software
          and ideas.
        </h1>

        <p className="mt-10 max-w-2xl text-xl leading-9 text-secondary">
          A selection of projects documenting my curiosity across
          bioengineering, AI and design.
        </p>
      </Container>
    </Section>
  );
}