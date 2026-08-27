import type { Metadata } from "next";
import { getPublishedNotes } from "@/lib/content/notes";
import NoteRow from "@/components/editorial/NoteRow";

export const metadata: Metadata = {
  title: "Notlar",
  description: "Kısa gözlemler, sorular ve üzerinde düşündüğüm fikirler.",
};

export const dynamic = "force-dynamic";

export default async function NotesPage() {
  const notes = await getPublishedNotes();

  return (
    <div className="container-archive py-16 sm:py-20">
      <header className="mb-12 max-w-2xl">
        <p className="mb-3 text-xs uppercase tracking-[0.14em] text-muted">Arşiv</p>
        <h1 className="font-heading text-4xl text-ink">Notlar</h1>
        <p className="mt-4 text-muted">
          Yazılardan daha kısa, daha ham. Bir fikir, bir soru, bir makaleden
          çıkardığım bir gözlem — henüz olgunlaşmamış olabilir.
        </p>
      </header>

      {notes.length === 0 ? (
        <p className="text-muted">Henüz yayınlanmış bir not yok.</p>
      ) : (
        <div className="max-w-2xl">
          {notes.map((note) => (
            <NoteRow key={note.slug} note={note} />
          ))}
        </div>
      )}
    </div>
  );
}
