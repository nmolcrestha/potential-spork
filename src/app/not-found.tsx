import type { Metadata } from "next";
import { Illustration } from "@/components/illustrations/illustration";
import { PageShell } from "@/components/layout/page-shell";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageShell>
      <Container className="flex flex-col items-start gap-8 py-section">
        <SectionHeading
          as="h1"
          title="This page was near the big tree"
          intro="The tree is gone, and so is the page. The rest of the city is still here."
        />
        <Illustration
          name="ticket-directions"
          alt="A person with a phone looks for a big tree. Only a stump is left."
          loading="eager"
          className="h-auto w-full max-w-180"
        />
        <ButtonLink href="/">Back to the city</ButtonLink>
      </Container>
    </PageShell>
  );
}
