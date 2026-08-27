import Link from "next/link";
import { NAV_LINKS, SITE_NAME } from "@/lib/config";
import MobileNav from "@/components/navigation/MobileNav";

export default function Header() {
  return (
    <header className="border-b hairline">
      <div className="container-archive flex h-20 items-center justify-between">
        <Link
          href="/"
          className="font-heading text-lg tracking-tight text-ink no-underline"
        >
          {SITE_NAME}
        </Link>

        <nav className="hidden md:block" aria-label="Ana gezinme">
          <ul className="flex items-center gap-8 text-[15px]">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-muted no-underline transition-colors hover:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:hidden">
          <MobileNav links={NAV_LINKS} />
        </div>
      </div>
    </header>
  );
}
