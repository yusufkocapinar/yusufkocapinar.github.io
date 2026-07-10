"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import site from "@/data/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    onScroll();

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between px-6 sm:px-8 lg:px-10 xl:px-12">
        <Link
          href="/"
          className="font-serif text-[40px] leading-none tracking-[-0.08em]"
        >
          {site.initials}
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {site.navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[15px] tracking-[0.04em] text-secondary transition-colors duration-300 hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}