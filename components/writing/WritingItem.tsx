import Link from "next/link";

type Props = {
  title: string;
  date: string;
};

export default function WritingItem({
  title,
  date,
}: Props) {
  return (
    <Link
      href="/"
      className="group rounded-3xl border border-border p-8 transition-all duration-300 hover:bg-surface"
    >
      <p className="text-sm uppercase tracking-[0.22em] text-secondary">
        {date}
      </p>

      <h2 className="mt-4 font-serif text-4xl tracking-[-0.05em]">
        {title}
      </h2>

      <span className="mt-8 inline-flex transition-transform duration-300 group-hover:translate-x-1">
        Read →
      </span>
    </Link>
  );
}