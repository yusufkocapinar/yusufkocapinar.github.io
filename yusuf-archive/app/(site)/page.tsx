import Link from "next/link";
import { getFeaturedArticles, getPublishedArticles } from "@/lib/content/articles";
import { getFeaturedProjects, getPublishedProjects } from "@/lib/content/projects";
import { getNow } from "@/lib/content/now";
import ArticleRow from "@/components/editorial/ArticleRow";
import ProjectRow from "@/components/editorial/ProjectRow";
import SectionHeading from "@/components/editorial/SectionHeading";

// Content lives in Redis and can change at any time via the admin panel,
// so this page must always render fresh data rather than a cached/static
// version — see lib/content/store.ts for why filesystem caching no
// longer applies on Vercel.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const featuredArticles = await getFeaturedArticles(3);
  const articles = featuredArticles.length
    ? featuredArticles
    : (await getPublishedArticles()).slice(0, 3);

  const featuredProjects = await getFeaturedProjects(3);
  const projects = featuredProjects.length
    ? featuredProjects
    : (await getPublishedProjects()).slice(0, 3);

  const now = await getNow();

  return (
    <div>
      {/* Hero */}
      <section className="container-archive pb-16 pt-20 sm:pt-28">
        <p className="mb-6 text-xs uppercase tracking-[0.14em] text-muted">
          Kişisel arşiv
        </p>
        <h1 className="max-w-3xl font-heading text-4xl leading-[1.15] text-ink sm:text-5xl">
          Biyomühendislik, hesaplamalı biyoloji ve bilimin kesiştiği yerleri
          araştırıyorum.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          Yusuf Kocapınar — Marmara Üniversitesi&apos;nde biyomühendislik okuyor;
          burada öğrendiklerini, ürettiklerini ve üzerine düşündüklerini
          düzenli olarak arşivliyor.
        </p>
        <div className="mt-8 flex items-center gap-6 text-sm">
          <Link href="/hakkimda" className="text-ink no-underline border-b hairline pb-0.5">
            Hakkımda
          </Link>
          <Link href="/yazilar" className="text-muted no-underline hover:text-ink">
            Arşivi keşfet →
          </Link>
        </div>
      </section>

      {/* Now snapshot */}
      {(now.suAnda || now.ogreniyorum || now.uzerindeCalisiyorum) && (
        <section className="border-y hairline bg-surface">
          <div className="container-archive grid gap-8 py-10 sm:grid-cols-3">
            {now.suAnda && (
              <div>
                <p className="mb-2 text-xs uppercase tracking-[0.14em] text-muted">
                  Şu anda
                </p>
                <p className="text-[15px] leading-relaxed text-ink">{now.suAnda}</p>
              </div>
            )}
            {now.ogreniyorum && (
              <div>
                <p className="mb-2 text-xs uppercase tracking-[0.14em] text-muted">
                  Öğreniyorum
                </p>
                <p className="text-[15px] leading-relaxed text-ink">{now.ogreniyorum}</p>
              </div>
            )}
            {now.uzerindeCalisiyorum && (
              <div>
                <p className="mb-2 text-xs uppercase tracking-[0.14em] text-muted">
                  Üzerinde çalışıyorum
                </p>
                <p className="text-[15px] leading-relaxed text-ink">
                  {now.uzerindeCalisiyorum}
                </p>
              </div>
            )}
          </div>
          <div className="container-archive pb-8">
            <Link href="/now" className="text-sm text-muted no-underline hover:text-ink">
              Now sayfasının tamamı →
            </Link>
          </div>
        </section>
      )}

      {/* Selected writing */}
      {articles.length > 0 && (
        <section className="container-archive py-16">
          <SectionHeading eyebrow="Arşivden" title="Seçme Yazılar" href="/yazilar" />
          <div>
            {articles.map((article) => (
              <ArticleRow key={article.slug} article={article} />
            ))}
          </div>
        </section>
      )}

      {/* Selected projects */}
      {projects.length > 0 && (
        <section className="container-archive border-t hairline py-16">
          <SectionHeading eyebrow="Üzerinde çalıştıklarım" title="Seçme Projeler" href="/projeler" />
          <div>
            {projects.map((project) => (
              <ProjectRow key={project.slug} project={project} />
            ))}
          </div>
        </section>
      )}

      {/* Archive invitation */}
      <section className="border-t hairline">
        <div className="container-archive flex flex-col items-start gap-6 py-16 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md font-heading text-2xl leading-snug text-ink">
            Notlar, sorular ve devam eden düşünceler için arşivin tamamına
            göz atabilirsin.
          </p>
          <div className="flex gap-6 text-sm">
            <Link href="/notlar" className="text-ink no-underline border-b hairline pb-0.5">
              Notlara git
            </Link>
            <Link href="/hakkimda" className="text-muted no-underline hover:text-ink">
              Hakkımda
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
