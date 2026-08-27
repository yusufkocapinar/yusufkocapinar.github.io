import { NextRequest, NextResponse } from "next/server";
import { getAllArticles, createArticle } from "@/lib/content/articles";
import type { ArticleInput } from "@/lib/types";

export async function GET() {
  const articles = await getAllArticles();
  return NextResponse.json({ articles });
}

export async function POST(request: NextRequest) {
  let body: ArticleInput;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  }

  if (!body.title) {
    return NextResponse.json({ error: "Başlık zorunlu." }, { status: 400 });
  }

  try {
    const article = await createArticle(body);
    return NextResponse.json({ article }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Bir hata oluştu.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
