import Container from "@/components/ui/Container";

import HeroBackground from "./HeroBackground";
import HeroOverlay from "./HeroOverlay";
import HeroContent from "./HeroContent";
import ScrollIndicator from "./ScrollIndicator";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate h-dvh overflow-hidden"
    >
      <HeroBackground />

      <HeroOverlay />

      <Container className="relative z-20 flex h-full items-center pt-20">
        <HeroContent />
      </Container>

      <ScrollIndicator />
    </section>
  );
}