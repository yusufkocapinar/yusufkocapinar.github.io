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
              <h2
                className="
                  font-serif
                  text-7xl
                  leading-none
                  tracking-[-0.08em]
                "
              >
                YK
              </h2>

              <p
                className="
                  mt-7
                  max-w-sm
                  leading-8
                  text-secondary
                "
              >
                Digital Archive.
              </p>
            </div>

            <nav className="grid justify-start gap-5 lg:justify-end">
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

          <div className="mt-24 flex flex-col gap-3 border-t border-border pt-8 text-sm text-secondary md:flex-row md:justify-between">
            <span>© 2026 Yusuf Kocapınar</span>

            <span>Designed & Developed by Yusuf.</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}