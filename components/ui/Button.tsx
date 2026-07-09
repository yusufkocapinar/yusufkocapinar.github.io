"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  className?: string;
};

const baseClass =
  "inline-flex items-center justify-center rounded-full px-8 py-3.5 text-sm font-medium tracking-[0.08em] transition-all duration-500";

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const classes =
    variant === "primary"
      ? `${baseClass} bg-white text-neutral-900 hover:-translate-y-1 hover:shadow-2xl`
      : `${baseClass} border border-white/20 bg-white/5 text-white backdrop-blur-md hover:bg-white/10 hover:-translate-y-1`;

  const button = (
    <motion.span
      whileHover={{
        scale: 1.03,
      }}
      whileTap={{
        scale: 0.98,
      }}
      transition={{
        duration: 0.25,
      }}
      className={`${classes} ${className}`}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return <Link href={href}>{button}</Link>;
  }

  return button;
}