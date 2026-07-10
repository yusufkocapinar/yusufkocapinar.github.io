import Link from "next/link";
import { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({
  href,
  children,
  variant = "primary",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`
        inline-flex
        items-center
        justify-center
        rounded-full
        px-8
        py-4
        text-sm
        font-medium
        tracking-[0.08em]
        transition-all
        duration-500
        ${
          variant === "primary"
            ? `
              bg-primary
              text-white
              hover:-translate-y-1
              hover:scale-[1.02]
              hover:shadow-2xl
              active:scale-[0.98]
            `
            : `
              border
              border-border
              bg-white
              text-primary
              hover:bg-surface
              hover:-translate-y-1
              hover:scale-[1.02]
              hover:shadow-xl
              active:scale-[0.98]
            `
        }
      `}
    >
      {children}
    </Link>
  );
}