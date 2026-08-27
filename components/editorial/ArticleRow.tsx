import Link from "next/link";
import type { Article } from "@/lib/types";
import { formatDateTr } from "@/lib/utils/date";

export default function ArticleRow({ article }: { article: Article }) {
  return (
    <Link
      href={`/yazilar/${article.slug}`}
      className="group block border-b hairline py-6 no-underline first:pt-0 last:border-b-0"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <h3 className="font-heading text-xl text-ink transition-colors group-hover:text-muted sm:text-[1.35rem]">
          {article.title}
        </h3>
        <div className="flex shrink-0 items-center gap-3 text-xs uppercase tracking-[0.08em] text-muted">
          <span>{article.category}</span>
          <span aria-hidden>·</span>
          <time dateTime={article.date}>{formatDateTr(article.date)}</time>
        </div>
      </div>
      {article.excerpt && (
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-muted">
          {article.excerpt}
        </p>
      )}
    </Link>
  );
}
