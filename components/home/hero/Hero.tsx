import Container from "@/components/ui/Container";
import Navbar from "@/components/home/hero/Navbar";
import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate h-dvh overflow-hidden"
    >
      <HeroBackground />

      <Navbar />

      <Container className="relative z-20 flex h-full">
    <HeroContent />
</Container>
    </section>
  );
}