"use client";

import { useState } from "react";
import Link from "next/link";

type Props = {
  links: { href: string; label: string }[];
};

export default function MobileNav({ links }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        className="flex flex-col items-end gap-[5px] p-2"
      >
        <span className="sr-only">Menüyü {open ? "kapat" : "aç"}</span>
        <span
          className={`block h-px w-6 bg-ink transition-transform ${
            open ? "translate-y-[6px] rotate-45" : ""
          }`}
        />
        <span
          className={`block h-px w-6 bg-ink transition-opacity ${
            open ? "opacity-0" : "opacity-100"
          }`}
        />
        <span
          className={`block h-px w-6 bg-ink transition-transform ${
            open ? "-translate-y-[6px] -rotate-45" : ""
          }`}
        />
      </button>

      {open && (
        <div
          id="mobile-nav-panel"
          className="absolute inset-x-0 top-20 z-40 border-b hairline bg-bg"
        >
          <ul className="container-archive flex flex-col divide-y divide-line py-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-4 font-heading text-xl text-ink no-underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
