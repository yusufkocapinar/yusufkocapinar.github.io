"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const links = [
  { name: "Yazılar", href: "/yazilar" },
  { name: "Projeler", href: "/projeler" },
  { name: "Hakkımda", href: "/hakkimda" },
  { name: "Now", href: "/now" },
];

const navLinkClass =
  "text-sm font-medium tracking-wide transition-colors duration-300";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`
        fixed
        inset-x-0
        top-0
        z-50
        transition-all
        duration-500
        ${
          scrolled
            ? "border-b border-white/10 bg-black/30 backdrop-blur-xl"
            : "bg-transparent"
        }
      `}
    >
      <div className="mx-auto flex h-24 w-full max-w-screen-2xl items-center justify-between px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-40">
        <Link
          href="/"
          aria-label="Ana Sayfa"
          className={`font-serif text-[1.9rem] tracking-[-0.05em] transition-all duration-300 ${
            scrolled ? "text-white" : "text-white"
          }`}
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
              className={`${navLinkClass} ${
                scrolled
                  ? "text-white/80 hover:text-white"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}