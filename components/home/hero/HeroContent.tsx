import Button from "@/components/ui/Button";

export default function HeroContent() {
  return (
    <div className="max-w-4xl">
      <span className="text-sm uppercase tracking-[0.32em] text-white/70">
        Digital Archive
      </span>

      <h1
        className="
          mt-8
          font-serif
          text-7xl
          leading-[0.88]
          tracking-[-0.08em]
          text-white
          md:text-8xl
          xl:text-[7rem]
        "
      >
        Building ideas
        <br />
        that last.
      </h1>

      <p
        className="
          mt-8
          max-w-2xl
          text-xl
          leading-9
          text-white/80
        "
      >
        Bioengineering student exploring research,
        software and timeless digital experiences.
      </p>

      <div className="mt-14 flex flex-wrap items-center gap-6">
        <Button href="/hakkimda">
          Discover My Work
        </Button>

        <p className="text-xs uppercase tracking-[0.24em] text-white/55">
          Marmara University · Bioengineering
        </p>
      </div>
    </div>
  );
}