import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticleBySlug } from "@/lib/content/articles";
import MarkdownContent from "@/components/content/MarkdownContent";
import { formatDateTr } from "@/lib/utils/date";

type Props = { params: { slug: string } };

// Articles are stored in Redis and edited from the admin panel at any
// time, so this route is rendered per-request instead of statically
// generated at build time (no generateStaticParams) — a newly published
// or edited article is visible immediately, without a redeploy.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticleBySlug(params.slug);
  if (!article || article.status !== "published") return {};
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.date,
      images: article.coverImage ? [article.coverImage] : undefined,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const article = await getArticleBySlug(params.slug);
  if (!article || article.status !== "published") notFound();

  return (
    <article className="container-archive py-16 sm:py-20">
      <header className="mx-auto mb-10 max-w-prose">
        <div className="mb-4 flex items-center gap-3 text-xs uppercase tracking-[0.1em] text-muted">
          <span>{article.category}</span>
          <span aria-hidden>·</span>
          <time dateTime={article.date}>{formatDateTr(article.date)}</time>
          <span aria-hidden>·</span>
          <span>{article.readingTime} dk okuma</span>
        </div>
        <h1 className="font-heading text-4xl leading-tight text-ink sm:text-5xl">
          {article.title}
        </h1>
        {article.excerpt && (
          <p className="mt-4 text-lg leading-relaxed text-muted">
            {article.excerpt}
          </p>
        )}
      </header>

      <div className="mx-auto">
        <MarkdownContent markdown={article.content} />
      </div>

      {article.tags.length > 0 && (
        <div className="mx-auto mt-12 flex max-w-prose flex-wrap gap-2 border-t hairline pt-6">
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border hairline px-3 py-1 text-xs text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
