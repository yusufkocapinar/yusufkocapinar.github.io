import Image from "next/image";

export default function HeroBackground() {
  return (
    <div className="absolute inset-0">
      <Image
        src="/images/hero/hero.webp"
        alt="Yusuf Kocapınar"
        fill
        priority
        sizes="100vw"
        className="
          object-cover
          object-[78%_center]
          lg:object-[76%_center]
          xl:object-[74%_center]
          2xl:object-[72%_center]
          select-none
          pointer-events-none
        "
      />
    </div>
  );
}