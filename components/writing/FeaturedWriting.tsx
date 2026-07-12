// components/home/writing/FeaturedWriting.tsx

import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

import { writings } from "@/data/writing";
import WritingCard from "./WritingCard";

export default function FeaturedWriting() {
  const featured = writings.filter((writing) => writing.featured);

  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Writing"
            title="Düşünceler zamanla berraklaşır."
            description="Yazmak, benim için bildiklerimi anlatmaktan çok düşüncelerimi düzenlemenin bir yolu."
          />
        </Reveal>

        <div className="mt-20 divide-y divide-border">
          {featured.map((writing) => (
            <Reveal key={writing.slug}>
              <WritingCard writing={writing} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}