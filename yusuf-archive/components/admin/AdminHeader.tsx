"use client";

import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";

export default function AdminHeader({ username }: { username: string }) {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="flex items-center justify-between border-b border-line pb-6">
      <div>
        <p className="text-xs uppercase tracking-[0.1em] text-muted">Admin</p>
        <p className="text-sm text-ink">{username} olarak giriş yapıldı</p>
      </div>
      <Button variant="secondary" onClick={handleLogout}>
        Çıkış yap
      </Button>
    </div>
  );
}
