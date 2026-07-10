import Link from "next/link";

import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

export default function Now() {
  return (
    <section className="section-padding">
      <Container>
        <Reveal>
          <Link
            href="/now"
            className="
              block
              overflow-hidden
              rounded-[40px]
              bg-primary
              p-12
              text-white
              transition-all
              duration-500
              hover:-translate-y-2
              premium-shadow
              hover:-translate-y-3
            "
          >
            <span className="text-xs uppercase tracking-[0.35em] text-white/60">
              NOW
            </span>

            <h2
              className="
                mt-6
                max-w-4xl
                font-serif
                text-5xl
                leading-[0.92]
                tracking-[-0.08em]
                md:text-7xl
              "
            >
              What I'm focused on right now.
            </h2>

            <p
              className="
                mt-8
                max-w-2xl
                text-lg
                leading-9
                text-white/75
              "
            >
              An always up-to-date snapshot of what I'm building, learning and
              exploring.
            </p>

            <div className="mt-12 flex items-center gap-2 text-sm font-medium">
              Read Now

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </div>
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}