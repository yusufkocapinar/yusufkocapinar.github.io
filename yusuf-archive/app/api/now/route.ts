import { NextRequest, NextResponse } from "next/server";
import { getNow, updateNow } from "@/lib/content/now";

export async function GET() {
  const now = await getNow();
  return NextResponse.json({ now });
}

export async function PUT(request: NextRequest) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  }

  try {
    const now = await updateNow(body);
    return NextResponse.json({ now });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Bir hata oluştu.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
