"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import Container from "@/components/ui/Container";
import site from "@/data/site";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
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
            ? "border-b border-border bg-background/70 backdrop-blur-2xl"
            : "bg-transparent"
        }
      `}
    >
      <Container>
        <div className="flex h-20 items-center justify-between">
          <Link
            href="/"
            className="
              font-serif
              text-[40px]
              leading-none
              tracking-[-0.08em]
              transition-opacity
              duration-300
              hover:opacity-70
            "
          >
            {site.initials}
          </Link>

          <nav className="hidden items-center gap-10 md:flex">
            {site.navigation.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`
                    relative
                    text-[15px]
                    tracking-[0.04em]
                    transition-all
                    duration-300
                    after:absolute
                    after:left-0
                    after:-bottom-1
                    after:h-px
                    after:bg-primary
                    after:transition-all
                    after:duration-300
                    ${
                      active
                        ? "text-primary after:w-full"
                        : "text-secondary after:w-0 hover:text-primary hover:after:w-full"
                    }
                  `}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </Container>
    </header>
  );
}