import type { Metadata } from "next";
import { getPublishedArticles } from "@/lib/content/articles";
import ArticleRow from "@/components/editorial/ArticleRow";

export const metadata: Metadata = {
  title: "Yazılar",
  description: "Bilim, biyomühendislik ve öğrenme üzerine yazılar.",
};

export const dynamic = "force-dynamic";

export default async function ArticlesPage() {
  const articles = await getPublishedArticles();

  return (
    <div className="container-archive py-16 sm:py-20">
      <header className="mb-12 max-w-2xl">
        <p className="mb-3 text-xs uppercase tracking-[0.14em] text-muted">Arşiv</p>
        <h1 className="font-heading text-4xl text-ink">Yazılar</h1>
        <p className="mt-4 text-muted">
          Üzerinde düşündüğüm konular, okuduklarımdan çıkardığım sonuçlar ve
          daha uzun biçimde ele almak istediğim fikirler.
        </p>
      </header>

      {articles.length === 0 ? (
        <p className="text-muted">Henüz yayınlanmış bir yazı yok.</p>
      ) : (
        <div>
          {articles.map((article) => (
            <ArticleRow key={article.slug} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}
