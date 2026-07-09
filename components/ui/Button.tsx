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
        px-7
        py-3.5
        text-sm
        tracking-[0.08em]
        transition-all
        duration-500
        ${
          variant === "primary"
            ? "bg-primary text-white hover:-translate-y-0.5 hover:shadow-xl"
            : "border border-border bg-transparent hover:bg-surface"
        }
      `}
    >
      {children}
    </Link>
  );
}