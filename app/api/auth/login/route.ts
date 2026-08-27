import { NextRequest, NextResponse } from "next/server";
import { verifyPassword } from "@/lib/auth/password";
import { createSessionToken, SESSION_COOKIE } from "@/lib/auth/session";
import { getClientIdentifier, isLoginRateLimited } from "@/lib/auth/rate-limit";

export async function POST(request: NextRequest) {
  // Best-effort rate limiting. If Redis is unavailable or misconfigured,
  // fail open (skip rate limiting) rather than locking the owner out of
  // their own admin panel just because the content store is down —
  // authentication itself does not otherwise depend on Redis.
  try {
    const identifier = getClientIdentifier(request);
    const limited = await isLoginRateLimited(identifier);
    if (limited) {
      return NextResponse.json(
        { error: "Çok fazla başarısız deneme. Birkaç dakika sonra tekrar deneyin." },
        { status: 429 }
      );
    }
  } catch {
    // Redis not configured / unreachable — proceed without rate limiting.
  }

  let body: { username?: string; password?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Geçersiz istek." }, { status: 400 });
  }

  const { username, password } = body;
  const expectedUsername = process.env.ADMIN_USERNAME;
  const expectedHash = process.env.ADMIN_PASSWORD_HASH;

  if (!expectedUsername || !expectedHash) {
    return NextResponse.json(
      { error: "Admin hesabı yapılandırılmamış. Ortam değişkenlerini kontrol edin." },
      { status: 500 }
    );
  }

  if (
    !username ||
    !password ||
    username !== expectedUsername ||
    !verifyPassword(password, expectedHash)
  ) {
    return NextResponse.json(
      { error: "Kullanıcı adı veya parola hatalı." },
      { status: 401 }
    );
  }

  const token = await createSessionToken(username);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return response;
}
