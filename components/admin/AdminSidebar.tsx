import Link from "next/link";

const LINKS = [
  { href: "/admin", label: "Panel" },
  { href: "/admin/yazilar", label: "Yazılar" },
  { href: "/admin/projeler", label: "Projeler" },
  { href: "/admin/notlar", label: "Notlar" },
  { href: "/admin/now", label: "Now" },
];

export default function AdminSidebar() {
  return (
    <aside className="w-full shrink-0 border-line sm:w-52 sm:border-r">
      <nav className="sm:sticky sm:top-8">
        <ul className="flex gap-1 overflow-x-auto pb-2 text-sm sm:flex-col sm:overflow-visible sm:pb-0">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="block whitespace-nowrap rounded-md px-3 py-2 text-ink no-underline hover:bg-surface"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-6 hidden sm:block">
          <Link
            href="/"
            target="_blank"
            className="block px-3 text-xs text-muted no-underline hover:text-ink"
          >
            Siteyi görüntüle →
          </Link>
        </div>
      </nav>
    </aside>
  );
}
