import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hakkımda",
  description: "Yusuf Kocapınar hakkında — geçmiş, ilgi alanları ve çalışma biçimi.",
};

const TIMELINE = [
  {
    year: "Şimdi",
    text: "Marmara Üniversitesi Biyomühendislik Bölümü'nde lisans öğrenimime devam ediyorum.",
  },
  {
    year: "—",
    text: "Bu zaman çizelgesi yer tutucudur — gerçek dönüm noktaları admin panelinden eklenecektir.",
  },
];

export default function AboutPage() {
  return (
    <div className="container-archive py-16 sm:py-20">
      <div className="max-w-prose">
        <p className="mb-3 text-xs uppercase tracking-[0.14em] text-muted">Hakkımda</p>
        <h1 className="font-heading text-4xl text-ink sm:text-5xl">
          Yusuf Kocapınar
        </h1>

        <div className="prose prose-neutral mt-8 max-w-none">
          <p>
            Marmara Üniversitesi&apos;nde biyomühendislik okuyorum. İlgimi
            en çok biyoloji ile hesaplama arasındaki kesişim çekiyor: canlı
            sistemleri anlamak için kullanılan modeller, veriyle çalışma
            biçimleri ve bu ikisinin birlikte nasıl yeni sorular
            üretebileceği.
          </p>
          <p>
            Bu site, öğrendiklerimi ve ürettiklerimi düzenli olarak
            kaydettiğim bir arşiv. Bitmiş bir uzmanlık beyanı değil — hâlâ
            devam eden bir sürecin kaydı.
          </p>

          <h2>İlgi alanları</h2>
          <ul>
            <li>Biyomühendislik ve sistem biyolojisi</li>
            <li>Biyoinformatik ve hesaplamalı biyoloji</li>
            <li>Biyolojide yapay zekâ uygulamaları</li>
            <li>Biyoteknoloji</li>
            <li>Bilimsel araştırma yöntemleri</li>
          </ul>

          <h2>Nasıl çalışıyorum</h2>
          <p>
            Küçük, tekrarlanabilir adımlarla ilerlemeyi tercih ediyorum.
            Bir konuyu önce notlar bölümünde ham haliyle işlerim; zamanla
            olgunlaşan fikirler yazılara, somutlaşan çalışmalar da
            projelere dönüşür.
          </p>
        </div>

        <div className="mt-14 border-t hairline pt-10">
          <h2 className="mb-6 font-heading text-2xl text-ink">Zaman Çizelgesi</h2>
          <ol className="space-y-6">
            {TIMELINE.map((item, i) => (
              <li key={i} className="flex gap-6">
                <span className="w-20 shrink-0 text-sm text-muted">{item.year}</span>
                <span className="text-[15px] leading-relaxed text-ink">{item.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
