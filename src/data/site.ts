export const site = {
  name: "Anmol Shrestha",
  title: "Anmol Shrestha, software developer in Kathmandu",
  description:
    "Software developer in Kathmandu who can't stand in a queue without redesigning it. Projects, work history, blog and what I'm learning.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export const navItems = [
  { label: "Tickets", href: "/#tickets" },
  { label: "Projects", href: "/#projects" },
  { label: "Work", href: "/#work" },
  { label: "Learning", href: "/#learning" },
  { label: "Blog", href: "/#blog" },
  { label: "Say hi", href: "/#contact" },
];

export type ContactLink = {
  label: string;
  /** Full address, such as "mailto:me@example.com". Null hides it when live. */
  href: string | null;
};

// TODO: fill in the addresses. Missing ones show as a reminder in development.
export const contactLinks: ContactLink[] = [
  { label: "Email", href: null },
  { label: "GitHub", href: null },
  { label: "LinkedIn", href: null },
];
