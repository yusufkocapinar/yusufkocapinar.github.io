import Link from "next/link";
import type { Note } from "@/lib/types";
import { formatDateTr } from "@/lib/utils/date";

export default function NoteRow({ note }: { note: Note }) {
  return (
    <Link
      href={`/notlar/${note.slug}`}
      className="group block border-b hairline py-5 no-underline first:pt-0 last:border-b-0"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-heading text-lg text-ink transition-colors group-hover:text-muted">
          {note.title}
        </h3>
        <time
          dateTime={note.date}
          className="shrink-0 text-xs uppercase tracking-[0.08em] text-muted"
        >
          {formatDateTr(note.date)}
        </time>
      </div>
      <p className="mt-1 text-xs uppercase tracking-[0.08em] text-muted">
        {note.topic}
      </p>
    </Link>
  );
}
