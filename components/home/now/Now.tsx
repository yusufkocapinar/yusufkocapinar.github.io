// components/home/now/Now.tsx

import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

import { now } from "@/data/now";

export default function Now() {
  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Now"
            title="Şu sıralar üzerinde çalıştıklarım."
            description=""
          />
        </Reveal>

        <Reveal>
          <div className="mt-20 grid gap-12 lg:grid-cols-2">
            <div className="space-y-10">
              <Item title="Çalışıyorum">
                {now.working}
              </Item>

              <Item title="Öğreniyorum">
                {now.learning}
              </Item>

              <Item title="Okuyorum">
                {now.reading}
              </Item>
            </div>

            <div className="space-y-10">
              <Item title="Düşünüyorum">
                {now.thinking}
              </Item>

              <Item title="Dinliyorum">
                {now.listening}
              </Item>

              <Item title="Son Güncelleme">
                {now.updated}
              </Item>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

type ItemProps = {
  title: string;
  children: string;
};

function Item({ title, children }: ItemProps) {
  return (
    <div>
      <p className="text-sm uppercase tracking-[0.24em] text-secondary">
        {title}
      </p>

      <p className="mt-4 max-w-xl text-lg leading-9">
        {children}
      </p>
    </div>
  );
}