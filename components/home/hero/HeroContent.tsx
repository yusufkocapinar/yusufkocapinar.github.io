"use client";

import FadeIn from "@/components/animations/FadeIn";
import Button from "@/components/ui/Button";

export default function HeroContent() {
  return (
    <div className="flex h-full w-full items-center">
      <div className="max-w-[650px] pt-24 md:pt-32 lg:pt-40">
        <FadeIn delay={0}>
          <span className="block text-sm font-medium uppercase tracking-[0.28em] text-white/70">
            Placeholder
          </span>
        </FadeIn>

        <FadeIn delay={0.15}>
          <h1
            className="
              mt-6
              max-w-[8ch]
              font-serif
              text-6xl
              font-light
              leading-[0.88]
              tracking-[-0.06em]
              text-white
              sm:text-7xl
              md:text-8xl
              lg:text-[7rem]
              xl:text-[8rem]
            "
          >
            Placeholder
          </h1>
        </FadeIn>

        <FadeIn delay={0.3}>
          <p
            className="
              mt-10
              max-w-[34rem]
              text-base
              leading-9
              text-white/80
              lg:text-lg
            "
          >
            Placeholder
          </p>
        </FadeIn>

        <FadeIn
          delay={0.45}
          className="mt-14 flex flex-wrap gap-5"
        >
          <Button>
            Placeholder
          </Button>

          <Button variant="secondary">
            Placeholder
          </Button>
        </FadeIn>
      </div>
    </div>
  );
}