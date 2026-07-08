import Container from "@/components/ui/Container";
import Navbar from "@/components/home/hero/Navbar";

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

      <Navbar />

      <Container className="relative z-20 flex h-full items-center">
        <HeroContent />
      </Container>

      <ScrollIndicator />
    </section>
  );
}