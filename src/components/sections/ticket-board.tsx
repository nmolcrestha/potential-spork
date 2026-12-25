"use client";

import { useState } from "react";
import { Illustration } from "@/components/illustrations/illustration";
import type { Ticket } from "@/data/tickets";

export function TicketBoard({ tickets }: { tickets: Ticket[] }) {
  const [openId, setOpenId] = useState(tickets[0].id);

  return (
    <div className="grid items-start gap-x-14 gap-y-8 lg:grid-cols-[20rem_1fr]">
      <div className="flex flex-col gap-1.5">
        {tickets.map((ticket) => {
          const isOpen = ticket.id === openId;
          return (
            <button
              key={ticket.id}
              type="button"
              aria-pressed={isOpen}
              aria-controls={`ticket-${ticket.id}`}
              onClick={() => setOpenId(ticket.id)}
              className={`min-h-16 rounded-lg px-4.5 py-4 text-left text-[1.1875rem]/snug font-semibold transition-colors ${
                isOpen ? "bg-sun-soft" : "text-muted hover:text-ink"
              }`}
            >
              {ticket.title}
            </button>
          );
        })}
      </div>
      {/* Every ticket is in the HTML, so search engines can read them all. */}
      {tickets.map((ticket) => (
        <TicketDetails
          key={ticket.id}
          ticket={ticket}
          hidden={ticket.id !== openId}
        />
      ))}
    </div>
  );
}

type TicketDetailsProps = { ticket: Ticket; hidden: boolean };

function TicketDetails({ ticket, hidden }: TicketDetailsProps) {
  return (
    <div id={`ticket-${ticket.id}`} hidden={hidden}>
      <Illustration
        name={ticket.illustration}
        alt={ticket.alt}
        className="h-auto w-full"
      />
      <dl className="mt-8 grid gap-x-9 gap-y-6 text-lg sm:grid-cols-2">
        {ticket.steps.map((step) => (
          <div key={step.title}>
            <dt className="font-bold">{step.title}</dt>
            <dd className="mt-1 text-pretty text-muted">{step.body}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
