import { HiddenBug } from "@/components/bug-hunt/hidden-bug";
import { TicketBoard } from "@/components/sections/ticket-board";
import { Section } from "@/components/ui/section";
import { tickets } from "@/data/tickets";

export function Tickets() {
  return (
    <Section
      id="tickets"
      title="Things I'd fix if the city gave me commit access"
      intro="Every project I build starts the same way: something annoys me, and I get curious about why. Pick a ticket to see how I'd work through it."
      overlay={<HiddenBug id="tickets" className="top-4 right-[8%]" />}
    >
      <TicketBoard tickets={tickets} />
    </Section>
  );
}
