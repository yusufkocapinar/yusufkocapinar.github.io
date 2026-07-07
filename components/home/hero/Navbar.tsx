"use client";

import Link from "next/link";

const links = [
  { name: "Yazılar", href: "/yazilar" },
  { name: "Projeler", href: "/projeler" },
  { name: "Hakkımda", href: "/hakkimda" },
  { name: "Now", href: "/now" },
];

const navLinkClass =
  "text-sm font-medium tracking-wide text-white/75 transition-all duration-300 hover:text-white";

export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex h-24 w-full max-w-screen-2xl items-center justify-between px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-40">
        <Link
          href="/"
          aria-label="Ana Sayfa"
          className="font-serif text-[1.9rem] font-medium tracking-[-0.05em] text-white transition-opacity duration-300 hover:opacity-80"
        >
          YK
        </Link>

        <nav
          aria-label="Ana menü"
          className="hidden items-center gap-10 md:flex"
        >
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={navLinkClass}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}