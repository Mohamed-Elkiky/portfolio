import Link from "next/link";
import Container from "@/components/Container";
import MobileMenu from "@/components/MobileMenu";
import { site } from "@/data/site";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="font-display text-lg font-bold text-ink">
          {site.name}
        </Link>
        <MobileMenu />
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-6">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm font-medium text-muted transition-colors hover:text-accent focus-visible:text-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
