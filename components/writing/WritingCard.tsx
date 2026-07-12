// components/home/writing/WritingCard.tsx

import Link from "next/link";

import type { Writing } from "@/data/writing";

type Props = {
  writing: Writing;
};

export default function WritingCard({ writing }: Props) {
  return (
    <Link
      href={`/yazilar/${writing.slug}`}
      className="group flex flex-col gap-8 py-10 transition-colors duration-300 hover:text-primary md:flex-row md:items-start md:justify-between"
    >
      <div className="max-w-3xl">
        <span className="text-sm uppercase tracking-[0.22em] text-secondary">
          {writing.category}
        </span>

        <h3 className="mt-5 font-serif text-4xl leading-tight tracking-[-0.05em]">
          {writing.title}
        </h3>

        <p className="mt-6 max-w-2xl leading-8 text-secondary">
          {writing.description}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-8">
        <span className="text-sm text-secondary">
          {writing.date}
        </span>

        <span className="transition-transform duration-300 group-hover:translate-x-2">
          →
        </span>
      </div>
    </Link>
  );
}