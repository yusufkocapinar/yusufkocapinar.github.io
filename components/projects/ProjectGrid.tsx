import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

import ProjectItem from "./ProjectItem";

export default function ProjectsGrid() {
  return (
    <Section>
      <Container>
        <div className="grid gap-10">
          <ProjectItem
            title="Onkosklepios"
            category="Research"
            year="2026"
          />

          <ProjectItem
            title="Digital Home"
            category="Design"
            year="2026"
          />

          <ProjectItem
            title="Personal Knowledge System"
            category="Productivity"
            year="2025"
          />
        </div>
      </Container>
    </Section>
  );
}