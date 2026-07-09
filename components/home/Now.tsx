import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Link from "next/link";

export default function Now() {
  return (
    <section className="py-32 md:py-40">
      <Container>
        <Reveal>
          <Link
            href="/now"
            className="
              block
              rounded-[36px]
              bg-primary
              p-10
              text-white
              transition-all
              duration-500
              hover:-translate-y-1
            "
          >
            <span className="text-xs uppercase tracking-[0.3em] text-white/60">
              Now
            </span>

            <h2 className="mt-6 font-serif text-5xl tracking-[-0.05em]">
              Placeholder
            </h2>

            <p className="mt-8 max-w-2xl leading-9 text-white/70">
              Placeholder
            </p>

            <div className="mt-12 flex items-center gap-3 text-sm">
              Read now →

            </div>
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}