// components/home/about/About.tsx

import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export default function About() {
  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Bu site"
            title="İnternet gürültülü bir yer. Ben daha sessiz bir yer inşa etmek istedim."
            description=""
          />
        </Reveal>

        <Reveal>
          <div className="mt-20 grid gap-16 lg:grid-cols-[2fr_1fr]">
            <div className="space-y-8 text-lg leading-9 text-secondary">
              <p>
                Bu site, yaptıklarımı sergilemek için değil,
                nasıl düşündüğümü kaydetmek için var.
              </p>

              <p>
                Biyomühendislik, yapay zekâ, yazılım, tasarım,
                notlar, denemeler ve zaman içinde değişen fikirler...
                Hepsi aynı yolculuğun parçaları.
              </p>

              <p>
                Yıllar sonra dönüp baktığımda yalnızca sonuçları
                değil, o sonuçlara nasıl ulaştığımı da görebilmek
                istiyorum.
              </p>

              <div className="pt-6">
                <Button href="/hakkimda">
                  Devamını Oku
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}