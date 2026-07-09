import Hero from "@/components/home/hero/Hero";
import About from "@/components/home/About";
import Writing from "@/components/home/Writing";
import Projects from "@/components/home/Projects";
import Now from "@/components/home/Now";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-dvh">
      <Hero />

      <About />

      <Writing />

      <Projects />

      <Now />

      <Footer />
    </main>
  );
}