// app/page.tsx

import About from "@/components/home/about/About";
import Hero from "@/components/home/hero/Hero";
import Now from "@/components/home/now/Now";
import FeaturedProjects from "@/components/home/projects/FeaturedProjects";
import FeaturedWriting from "@/components/home/writing/FeaturedWriting";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <FeaturedProjects />
      <FeaturedWriting />
      <Now />
    </>
  );
}