import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";

export function SiteFooter({ children }: { children?: ReactNode }) {
  return (
    <footer className="relative bg-night pt-6 pb-8 text-[1.0625rem] text-night-muted">
      <Container className="flex flex-wrap justify-between gap-x-8 gap-y-2">
        <p>It worked on my machine, so I shipped the machine.</p>
        {children}
      </Container>
    </footer>
  );
}
