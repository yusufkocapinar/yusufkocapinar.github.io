import Link from "next/link";
import Container from "@/components/ui/Container";

const links = [
  {
    label: "About",
    href: "/hakkimda",
  },
  {
    label: "Writing",
    href: "/yazilar",
  },
  {
    label: "Projects",
    href: "/projeler",
  },
  {
    label: "Now",
    href: "/now",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <Container>
        <div className="py-24">
          <div className="grid gap-20 lg:grid-cols-2">
            <div>
              <h2 className="font-serif text-6xl tracking-[-0.06em]">
                YK
              </h2>

              <p className="mt-6 max-w-md leading-8 text-secondary">
                Digital Archive.
              </p>
            </div>

            <nav className="grid gap-5 justify-start lg:justify-end">
              {links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-secondary transition hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="mt-24 border-t border-border pt-8 flex flex-col gap-3 md:flex-row md:justify-between text-sm text-secondary">
            <span>© 2026 Yusuf Kocapınar</span>

            <span>Designed & Developed by Yusuf.</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}