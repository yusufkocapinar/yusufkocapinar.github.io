// components/home/projects/FeaturedProjects.tsx

import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function FeaturedProjects() {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Selected Work"
            title="Üzerinde en çok düşündüğüm işler."
            description="Bazıları araştırma, bazıları yazılım, bazıları ise yalnızca bir fikrin peşinden gitme isteğinin sonucu."
          />
        </Reveal>

        <div className="mt-20 space-y-10">
          {featuredProjects.map((project) => (
            <Reveal key={project.slug}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}