import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth/session";

export const config = {
  matcher: ["/admin/:path*", "/api/articles/:path*", "/api/projects/:path*", "/api/notes/:path*", "/api/now/:path*"],
};

const PUBLIC_ADMIN_PATHS = ["/admin/login"];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Note: /api/articles, /api/projects, /api/notes, /api/now are admin-only
  // management endpoints. The public site never calls them — public pages
  // read published content directly via lib/content on the server — so
  // every method on these routes requires a valid session, including GET
  // (a GET here can return drafts, which must never be publicly reachable).
  const isApiRoute = pathname.startsWith("/api/");

  if (
    !isApiRoute &&
    PUBLIC_ADMIN_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`))
  ) {
    return NextResponse.next();
  }

  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const session = await verifySessionToken(token);

  if (!session) {
    if (isApiRoute) {
      return NextResponse.json({ error: "Yetkisiz." }, { status: 401 });
    }
    const loginUrl = new URL("/admin/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}
