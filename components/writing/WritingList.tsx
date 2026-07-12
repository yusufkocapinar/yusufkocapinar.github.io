import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

import WritingItem from "./WritingItem";

export default function WritingList() {
  return (
    <Section>
      <Container>
        <div className="grid gap-5">
          <WritingItem
            title="Why This Website Exists"
            date="July 2026"
          />

          <WritingItem
            title="Thinking in Systems"
            date="June 2026"
          />

          <WritingItem
            title="Learning Through Building"
            date="May 2026"
          />
        </div>
      </Container>
    </Section>
  );
}