import Link from "next/link";
import { getAllArticles } from "@/lib/content/articles";
import { getAllProjects } from "@/lib/content/projects";
import { getAllNotes } from "@/lib/content/notes";
import { getNow } from "@/lib/content/now";
import { formatDateTr } from "@/lib/utils/date";

function StatCard({
  label,
  value,
  href,
}: {
  label: string;
  value: number;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="block rounded-md border border-line bg-white px-5 py-4 no-underline transition-colors hover:border-ink"
    >
      <p className="text-2xl font-heading text-ink">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-[0.08em] text-muted">{label}</p>
    </Link>
  );
}

export default async function AdminHomePage() {
  const [articles, projects, notes, now] = await Promise.all([
    getAllArticles(),
    getAllProjects(),
    getAllNotes(),
    getNow(),
  ]);

  const drafts =
    articles.filter((a) => a.status === "draft").length +
    projects.filter((p) => p.contentStatus === "draft").length +
    notes.filter((n) => n.status === "draft").length;

  const published =
    articles.filter((a) => a.status === "published").length +
    projects.filter((p) => p.contentStatus === "published").length +
    notes.filter((n) => n.status === "published").length;

  const recent = [
    ...articles.map((a) => ({ type: "Yazı", title: a.title, date: a.date, href: `/admin/yazilar/${a.slug}` })),
    ...projects.map((p) => ({ type: "Proje", title: p.title, date: String(p.year), href: `/admin/projeler/${p.slug}` })),
    ...notes.map((n) => ({ type: "Not", title: n.title, date: n.date, href: `/admin/notlar/${n.slug}` })),
  ]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 6);

  return (
    <div>
      <h1 className="mb-6 font-heading text-2xl text-ink">Panel</h1>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard label="Yazılar" value={articles.length} href="/admin/yazilar" />
        <StatCard label="Projeler" value={projects.length} href="/admin/projeler" />
        <StatCard label="Notlar" value={notes.length} href="/admin/notlar" />
        <StatCard label="Taslaklar" value={drafts} href="/admin/yazilar" />
      </div>

      <p className="mt-4 text-xs text-muted">{published} içerik yayında.</p>

      <div className="mt-10">
        <h2 className="mb-3 text-sm font-medium text-ink">Son etkinlik</h2>
        {recent.length === 0 ? (
          <p className="text-sm text-muted">Henüz içerik yok.</p>
        ) : (
          <ul className="divide-y divide-line rounded-md border border-line bg-white">
            {recent.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex items-center justify-between px-4 py-3 text-sm no-underline hover:bg-surface"
                >
                  <span className="text-ink">{item.title}</span>
                  <span className="text-xs text-muted">
                    {item.type} · {item.date}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-10">
        <h2 className="mb-3 text-sm font-medium text-ink">Now durumu</h2>
        <p className="rounded-md border border-line bg-white px-4 py-3 text-sm text-muted">
          Son güncelleme: {formatDateTr(now.updatedAt)} —{" "}
          <Link href="/admin/now" className="text-ink">
            düzenle
          </Link>
        </p>
      </div>
    </div>
  );
}
