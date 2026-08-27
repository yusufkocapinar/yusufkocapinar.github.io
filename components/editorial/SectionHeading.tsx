import Link from "next/link";

type Props = {
  eyebrow?: string;
  title: string;
  href?: string;
  linkLabel?: string;
};

export default function SectionHeading({ eyebrow, title, href, linkLabel }: Props) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <p className="mb-2 text-xs uppercase tracking-[0.14em] text-muted">
            {eyebrow}
          </p>
        )}
        <h2 className="font-heading text-2xl text-ink sm:text-3xl">{title}</h2>
      </div>
      {href && (
        <Link
          href={href}
          className="whitespace-nowrap text-sm text-muted no-underline transition-colors hover:text-ink"
        >
          {linkLabel ?? "Tümünü gör →"}
        </Link>
      )}
    </div>
  );
}
