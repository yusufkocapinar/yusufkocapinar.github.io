import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

export default function WritingHero() {
  return (
    <Section className="pt-48">
      <Container>
        <span className="uppercase tracking-[0.3em] text-sm text-secondary">
          Writing
        </span>

        <h1 className="mt-8 font-serif text-7xl leading-[0.9] tracking-[-0.08em]">
          Notes,
          essays
          and ideas.
        </h1>

        <p className="mt-10 max-w-2xl text-xl leading-9 text-secondary">
          Writing helps me think, organize and understand.
        </p>
      </Container>
    </Section>
  );
}