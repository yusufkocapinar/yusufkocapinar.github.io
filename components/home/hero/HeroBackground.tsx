import Image from "next/image";

export default function HeroBackground() {
  return (
    <>
      <div className="absolute inset-0 -z-30">
        <Image
          src="/images/hero/hero.jpg"
          alt=""
          fill
          priority
          quality={100}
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

      <div className="absolute inset-0 -z-20 bg-black/35" />

      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(90deg, rgba(12,12,12,.72) 0%, rgba(12,12,12,.45) 28%, rgba(12,12,12,.15) 52%, rgba(12,12,12,0) 72%)",
        }}
      />
    </>
  );
}