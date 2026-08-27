import { redirect } from "next/navigation";
import { getCurrentAdmin } from "@/lib/auth/current-user";
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await getCurrentAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-surface/40">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-8 sm:flex-row sm:px-8">
        <AdminSidebar />
        <div className="min-w-0 flex-1">
          <AdminHeader username={admin!.username} />
          <div className="pt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
