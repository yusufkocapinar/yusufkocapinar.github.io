import { SITE_NAME, SOCIAL_LINKS } from "@/lib/config";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t hairline">
      <div className="container-archive flex flex-col items-start justify-between gap-4 py-10 text-sm text-muted sm:flex-row sm:items-center">
        <p>
          © {year} {SITE_NAME}
        </p>
        <ul className="flex items-center gap-6">
          {SOCIAL_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-muted no-underline transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
