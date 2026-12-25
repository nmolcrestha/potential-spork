import { ButtonLink } from "@/components/ui/button-link";
import { contactLinks } from "@/data/site";

const isDevelopment = process.env.NODE_ENV === "development";

export function ContactLinks() {
  const links = contactLinks.filter((link) => link.href || isDevelopment);

  return (
    <ul className="flex flex-wrap items-center gap-x-7 gap-y-3 empty:hidden">
      {links.map(({ label, href }) => (
        <li key={label}>
          {href ? (
            <ButtonLink href={href} variant="sun">
              {label}
            </ButtonLink>
          ) : (
            <span className="text-lg font-semibold">
              [Add your {label} in src/data/site.ts]
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
