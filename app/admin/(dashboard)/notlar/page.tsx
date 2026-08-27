import Link from "next/link";
import { getAllNotes } from "@/lib/content/notes";
import Button from "@/components/ui/Button";
import { formatDateTr } from "@/lib/utils/date";

export default async function AdminNotesPage() {
  const notes = await getAllNotes();

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-heading text-2xl text-ink">Notlar</h1>
        <Link href="/admin/notlar/yeni">
          <Button>Yeni not</Button>
        </Link>
      </div>

      {notes.length === 0 ? (
        <p className="text-sm text-muted">Henüz not yok.</p>
      ) : (
        <ul className="divide-y divide-line rounded-md border border-line bg-white">
          {notes.map((note) => (
            <li key={note.slug}>
              <Link
                href={`/admin/notlar/${note.slug}`}
                className="flex items-center justify-between gap-4 px-4 py-3 no-underline hover:bg-surface"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm text-ink">{note.title}</p>
                  <p className="text-xs text-muted">
                    {formatDateTr(note.date)} · {note.topic || "konu yok"}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-xs ${
                    note.status === "published"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {note.status === "published" ? "Yayında" : "Taslak"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
