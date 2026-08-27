import { NextRequest, NextResponse } from "next/server";
import { getAllNotes, createNote } from "@/lib/content/notes";
import type { NoteInput } from "@/lib/types";

export async function GET() {
  const notes = await getAllNotes();
  return NextResponse.json({ notes });
}

export async function POST(request: NextRequest) {
  let body: NoteInput;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  }

  if (!body.title) {
    return NextResponse.json({ error: "Başlık zorunlu." }, { status: 400 });
  }

  try {
    const note = await createNote(body);
    return NextResponse.json({ note }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Bir hata oluştu.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
