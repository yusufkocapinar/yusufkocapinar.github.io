import { NextRequest, NextResponse } from "next/server";
import {
  getArticleBySlug,
  updateArticle,
  deleteArticle,
} from "@/lib/content/articles";
import type { ArticleInput } from "@/lib/types";

type Params = { params: { id: string } };

export async function GET(_request: NextRequest, { params }: Params) {
  const article = await getArticleBySlug(params.id);
  if (!article) {
    return NextResponse.json({ error: "Yazı bulunamadı." }, { status: 404 });
  }
  return NextResponse.json({ article });
}

export async function PUT(request: NextRequest, { params }: Params) {
  let body: ArticleInput;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  }

  try {
    const article = await updateArticle(params.id, body);
    return NextResponse.json({ article });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Bir hata oluştu.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  try {
    await deleteArticle(params.id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Bir hata oluştu.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
