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

      <div className="relative z-20 mx-auto flex h-full w-full max-w-screen-2xl px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-40">
        <HeroContent />
      </div>
    </section>
  );
}