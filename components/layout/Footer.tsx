import Link from "next/link";

import Container from "@/components/ui/Container";
import site from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <Container>
        <div className="py-24">
          <div className="grid gap-20 lg:grid-cols-2">
            <div>
              <h2 className="font-serif text-7xl leading-none tracking-[-0.08em]">
                {site.initials}
              </h2>

              <p className="mt-7 max-w-sm leading-8 text-secondary">
                {site.title}
              </p>
            </div>

            <nav className="grid justify-start gap-5 lg:justify-end">
              {site.navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-secondary transition-colors duration-300 hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="mt-24 flex flex-col gap-3 border-t border-border pt-8 text-sm text-secondary md:flex-row md:justify-between">
            <span>© 2026 {site.name}</span>

            <span>Built with Next.js & Tailwind CSS.</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}