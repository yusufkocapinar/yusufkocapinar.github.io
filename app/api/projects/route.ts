import { NextRequest, NextResponse } from "next/server";
import { getAllProjects, createProject } from "@/lib/content/projects";
import type { ProjectInput } from "@/lib/types";

export async function GET() {
  const projects = await getAllProjects();
  return NextResponse.json({ projects });
}

export async function POST(request: NextRequest) {
  let body: ProjectInput;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  }

  if (!body.title) {
    return NextResponse.json({ error: "Başlık zorunlu." }, { status: 400 });
  }

  try {
    const project = await createProject(body);
    return NextResponse.json({ project }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Bir hata oluştu.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
