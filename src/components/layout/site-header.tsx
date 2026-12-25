import Link from "next/link";
import { Container } from "@/components/ui/container";
import { navItems, site } from "@/data/site";

const linkStyles =
  "hover:text-brand inline-flex min-h-11 items-center transition-colors";

export function SiteHeader() {
  return (
    <header className="relative z-10 pt-5">
      <Container className="flex flex-wrap items-center justify-between gap-x-7">
        <Link href="/" className={`text-[1.1875rem] font-bold ${linkStyles}`}>
          {site.name}
        </Link>
        <nav aria-label="Main" className="flex flex-wrap gap-x-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[1.0625rem] ${linkStyles}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}
