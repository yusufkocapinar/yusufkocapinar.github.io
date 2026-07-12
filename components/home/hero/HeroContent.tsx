// components/home/hero/HeroContent.tsx

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function HeroContent() {
  return (
    <Container>
      <div className="max-w-3xl">
        <p className="mb-8 text-sm uppercase tracking-[0.32em] text-white/70">
          Yusuf Kocapınar
        </p>

        <h1 className="font-serif text-[clamp(4rem,8vw,7rem)] leading-[0.9] tracking-[-0.07em] text-white">
          Bilim,
          <br />
          yazılım
          <br />
          ve düşünce.
        </h1>

        <p className="mt-10 max-w-2xl text-lg leading-9 text-white/80 md:text-xl">
          Burası bir portfolyo değil.
          Bir CV değil.
          Bir blog da değil.
          <br />
          <br />
          Yıllar boyunca ürettiğim projeleri, araştırmaları,
          yazıları ve zihnimi şekillendiren fikirleri bir araya
          getirdiğim dijital evim.
        </p>

        <div className="mt-14 flex flex-wrap gap-5">
          <Button href="/hakkimda">
            Hakkımda
          </Button>

          <Button
            href="/projeler"
            variant="secondary"
          >
            Projeler
          </Button>
        </div>
      </div>
    </Container>
  );
}