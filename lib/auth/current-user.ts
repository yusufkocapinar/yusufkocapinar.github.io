import { cookies } from "next/headers";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth/session";

export async function getCurrentAdmin(): Promise<{ username: string } | null> {
  const token = cookies().get(SESSION_COOKIE)?.value;
  return verifySessionToken(token);
}

export async function requireAdmin(): Promise<{ username: string }> {
  const user = await getCurrentAdmin();
  if (!user) {
    throw new Error("UNAUTHORIZED");
  }
  return user;
}
