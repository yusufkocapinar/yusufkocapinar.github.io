// components/home/hero/HeroBackground.tsx

import Image from "next/image";

export default function HeroBackground() {
  return (
    <Image
      src="/images/hero.webp"
      alt="Yusuf Kocapınar"
      fill
      priority
      quality={100}
      className="object-cover object-center"
    />
  );
}