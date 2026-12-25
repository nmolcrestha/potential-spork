import { HiddenBug } from "@/components/bug-hunt/hidden-bug";
import { FloatingDoodles } from "@/components/illustrations/floating-doodles";
import { ContactLinks } from "@/components/sections/contact-links";
import { NightCity } from "@/components/sections/night-city";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { nightDoodles } from "@/data/doodles";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative mt-section bg-night pt-section text-white"
    >
      <FloatingDoodles doodles={nightDoodles} tone="night" />
      <Container className="relative flex flex-col gap-7">
        <SectionHeading
          title="Got something that needs debugging?"
          intro="A project, an idea, a half-finished side quest, or a queue that makes you angry. I am always up for a good conversation, and I usually reply within a week."
          tone="night"
        />
        <ContactLinks />
      </Container>
      <NightCity />
      <HiddenBug id="contact" className="top-5 right-[9%]" tone="night" />
    </section>
  );
}
