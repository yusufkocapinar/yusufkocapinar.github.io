import { notFound } from "next/navigation";
import { getNoteBySlug } from "@/lib/content/notes";
import NoteForm from "@/components/admin/NoteForm";

export default async function EditNotePage({ params }: { params: { id: string } }) {
  const note = await getNoteBySlug(params.id);
  if (!note) notFound();

  return (
    <div>
      <h1 className="mb-6 font-heading text-2xl text-ink">Notu düzenle</h1>
      <NoteForm initial={note} />
    </div>
  );
}
