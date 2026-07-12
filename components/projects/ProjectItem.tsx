import Link from "next/link";

type Props = {
  title: string;
  category: string;
  year: string;
};

export default function ProjectItem({
  title,
  category,
  year,
}: Props) {
  return (
    <Link
      href="/"
      className="group rounded-[36px] border border-border bg-surface overflow-hidden transition-all duration-500 hover:-translate-y-2 premium-shadow"
    >
      <div className="aspect-[16/8] bg-neutral-200" />

      <div className="p-10">
        <div className="flex justify-between">
          <span className="uppercase tracking-[0.22em] text-xs text-secondary">
            {category}
          </span>

          <span className="text-secondary">
            {year}
          </span>
        </div>

        <h2 className="mt-6 font-serif text-5xl tracking-[-0.05em]">
          {title}
        </h2>

        <p className="mt-6 max-w-2xl leading-8 text-secondary">
          View the complete case study, development process,
          technologies and outcomes.
        </p>

        <span className="mt-10 inline-flex transition-transform duration-300 group-hover:translate-x-1">
          Read Case Study →
        </span>
      </div>
    </Link>
  );
}