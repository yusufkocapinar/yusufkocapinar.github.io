import { NextRequest, NextResponse } from "next/server";
import { getNoteBySlug, updateNote, deleteNote } from "@/lib/content/notes";
import type { NoteInput } from "@/lib/types";

type Params = { params: { id: string } };

export async function GET(_request: NextRequest, { params }: Params) {
  const note = await getNoteBySlug(params.id);
  if (!note) {
    return NextResponse.json({ error: "Not bulunamadı." }, { status: 404 });
  }
  return NextResponse.json({ note });
}

export async function PUT(request: NextRequest, { params }: Params) {
  let body: NoteInput;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  }

  try {
    const note = await updateNote(params.id, body);
    return NextResponse.json({ note });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Bir hata oluştu.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  try {
    await deleteNote(params.id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Bir hata oluştu.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
