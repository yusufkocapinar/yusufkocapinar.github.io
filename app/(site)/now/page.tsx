import type { Metadata } from "next";
import { getNow } from "@/lib/content/now";
import type { NowContent } from "@/lib/types";
import { formatDateTr } from "@/lib/utils/date";

export const metadata: Metadata = {
  title: "Now",
  description: "Yusuf Kocapınar şu anda ne öğreniyor, ne üzerinde çalışıyor.",
};

export const dynamic = "force-dynamic";

const SECTIONS: { key: keyof NowContent; label: string }[] = [
  { key: "suAnda", label: "Şu anda" },
  { key: "ogreniyorum", label: "Öğreniyorum" },
  { key: "uzerindeCalisiyorum", label: "Üzerinde çalışıyorum" },
  { key: "okuyorum", label: "Okuyorum" },
  { key: "dusunuyorum", label: "Düşünüyorum" },
];

export default async function NowPage() {
  const now = await getNow();

  return (
    <div className="container-archive py-16 sm:py-20">
      <header className="mb-12 max-w-2xl">
        <p className="mb-3 text-xs uppercase tracking-[0.14em] text-muted">
          Son güncelleme: {formatDateTr(now.updatedAt)}
        </p>
        <h1 className="font-heading text-4xl text-ink">Now</h1>
        <p className="mt-4 text-muted">
          Bu sayfa{" "}
          <a
            href="https://nownownow.com/about"
            target="_blank"
            rel="noreferrer noopener"
            className="text-ink"
          >
            now sayfası
          </a>{" "}
          fikrinden ilham alıyor: şu anda odaklandığım şeylerin kısa bir
          görünümü.
        </p>
      </header>

      <div className="max-w-prose space-y-10">
        {SECTIONS.map(({ key, label }) => {
          const value = now[key];
          if (!value) return null;
          return (
            <section key={key} className="border-b hairline pb-8 last:border-b-0">
              <h2 className="mb-2 font-heading text-xl text-ink">{label}</h2>
              <p className="text-[15px] leading-relaxed text-muted">{value}</p>
            </section>
          );
        })}

        {SECTIONS.every(({ key }) => !now[key]) && (
          <p className="text-muted">
            Bu sayfa henüz doldurulmadı. Admin panelinden güncellenebilir.
          </p>
        )}
      </div>
    </div>
  );
}
