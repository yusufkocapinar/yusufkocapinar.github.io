import Image from "next/image";

export default function HeroBackground() {
  return (
    <div className="absolute inset-0">
      <Image
        src="/images/hero.jpg"
        alt=""
        fill
        priority
        quality={75}
        sizes="100vw"
        className="
          object-cover
          object-[78%_center]
          lg:object-[76%_center]
          xl:object-[74%_center]
          2xl:object-[72%_center]
        "
      />
    </div>
  );
}