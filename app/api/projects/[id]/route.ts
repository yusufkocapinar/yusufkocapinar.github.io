import { NextRequest, NextResponse } from "next/server";
import {
  getProjectBySlug,
  updateProject,
  deleteProject,
} from "@/lib/content/projects";
import type { ProjectInput } from "@/lib/types";

type Params = { params: { id: string } };

export async function GET(_request: NextRequest, { params }: Params) {
  const project = await getProjectBySlug(params.id);
  if (!project) {
    return NextResponse.json({ error: "Proje bulunamadı." }, { status: 404 });
  }
  return NextResponse.json({ project });
}

export async function PUT(request: NextRequest, { params }: Params) {
  let body: ProjectInput;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  }

  try {
    const project = await updateProject(params.id, body);
    return NextResponse.json({ project });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Bir hata oluştu.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  try {
    await deleteProject(params.id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Bir hata oluştu.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
