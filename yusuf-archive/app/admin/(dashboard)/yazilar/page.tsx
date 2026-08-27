import Link from "next/link";
import { getAllArticles } from "@/lib/content/articles";
import Button from "@/components/ui/Button";
import { formatDateTr } from "@/lib/utils/date";

export default async function AdminArticlesPage() {
  const articles = await getAllArticles();

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-heading text-2xl text-ink">Yazılar</h1>
        <Link href="/admin/yazilar/yeni">
          <Button>Yeni yazı</Button>
        </Link>
      </div>

      {articles.length === 0 ? (
        <p className="text-sm text-muted">Henüz yazı yok.</p>
      ) : (
        <ul className="divide-y divide-line rounded-md border border-line bg-white">
          {articles.map((article) => (
            <li key={article.slug}>
              <Link
                href={`/admin/yazilar/${article.slug}`}
                className="flex items-center justify-between gap-4 px-4 py-3 no-underline hover:bg-surface"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm text-ink">{article.title}</p>
                  <p className="text-xs text-muted">
                    {formatDateTr(article.date)} · {article.category || "kategori yok"}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-xs ${
                    article.status === "published"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {article.status === "published" ? "Yayında" : "Taslak"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
