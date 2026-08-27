import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNoteBySlug } from "@/lib/content/notes";
import MarkdownContent from "@/components/content/MarkdownContent";
import { formatDateTr } from "@/lib/utils/date";

type Props = { params: { slug: string } };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const note = await getNoteBySlug(params.slug);
  if (!note || note.status !== "published") return {};
  return { title: note.title };
}

export default async function NotePage({ params }: Props) {
  const note = await getNoteBySlug(params.slug);
  if (!note || note.status !== "published") notFound();

  return (
    <article className="container-archive py-16 sm:py-20">
      <header className="mx-auto mb-8 max-w-prose">
        <div className="mb-4 flex items-center gap-3 text-xs uppercase tracking-[0.1em] text-muted">
          <span>{note.topic}</span>
          <span aria-hidden>·</span>
          <time dateTime={note.date}>{formatDateTr(note.date)}</time>
        </div>
        <h1 className="font-heading text-3xl leading-tight text-ink sm:text-4xl">
          {note.title}
        </h1>
      </header>

      <div className="mx-auto">
        <MarkdownContent markdown={note.content} />
      </div>

      {note.tags.length > 0 && (
        <div className="mx-auto mt-10 flex max-w-prose flex-wrap gap-2 border-t hairline pt-6">
          {note.tags.map((tag) => (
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
