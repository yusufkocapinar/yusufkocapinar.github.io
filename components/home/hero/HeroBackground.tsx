import Image from "next/image";

export default function HeroBackground() {
  return (
    <div className="absolute inset-0">
      <Image
        src="/images/hero/hero.webp"
        alt="Hero background"
        fill
        priority
        quality={85}
        className="object-cover"
        sizes="100vw"
      />
    </div>
  );
}