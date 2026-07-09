"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navigation = [
  {
    label: "About",
    href: "/hakkimda",
  },
  {
    label: "Writing",
    href: "/yazilar",
  },
  {
    label: "Projects",
    href: "/projeler",
  },
  {
    label: "Now",
    href: "/now",
  },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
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
            ? "backdrop-blur-xl bg-background/80 border-b border-border"
            : "bg-transparent"
        }
      `}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 lg:px-12 xl:px-16">
        <Link
          href="/"
          className="font-serif text-[34px] tracking-[-0.06em]"
        >
          YK
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm text-secondary transition-all duration-300 hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}