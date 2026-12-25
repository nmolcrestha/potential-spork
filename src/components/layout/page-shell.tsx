import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

type PageShellProps = {
  children: ReactNode;
  /** Drawn behind the whole page. */
  background?: ReactNode;
  footerNote?: ReactNode;
};

export function PageShell({
  children,
  background,
  footerNote,
}: PageShellProps) {
  return (
    <div className="relative flex min-h-dvh flex-col">
      {background}
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter>{footerNote}</SiteFooter>
    </div>
  );
}
