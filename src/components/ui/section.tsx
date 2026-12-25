import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

type SectionProps = {
  id: string;
  title: string;
  intro: string;
  children: ReactNode;
  /** Extra elements placed freely over the section, such as a hidden bug. */
  overlay?: ReactNode;
};

/** A homepage section on the white background. */
export function Section({ id, title, intro, children, overlay }: SectionProps) {
  return (
    <section id={id} className="relative pt-section">
      <Container className="flex flex-col gap-13">
        <SectionHeading title={title} intro={intro} />
        {children}
      </Container>
      {overlay}
    </section>
  );
}
