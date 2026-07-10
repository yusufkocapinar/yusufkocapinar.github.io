export default function HeroBackground() {
  return (
    <>
      <div
        className="
          absolute
          inset-0
          bg-[url('/images/hero.webp')]
          bg-cover
          bg-center
          scale-105
        "
      />

      <div className="absolute inset-0 bg-black/65" />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-background" />

      <div className="absolute -left-40 top-0 h-[600px] w-[600px] rounded-full bg-white/5 blur-3xl" />

      <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-white/5 blur-3xl" />
    </>
  );
}