"use client";

import { useState } from "react";
import { Illustration } from "@/components/illustrations/illustration";
import { Container } from "@/components/ui/container";

const cityStyles = "h-120 w-full object-cover object-bottom";

/** The street at night, plus the switch that nobody should touch. */
export function NightCity() {
  const [hasPower, setHasPower] = useState(true);

  return (
    <div className="relative mt-7">
      <Container className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="button"
          aria-pressed={!hasPower}
          onClick={() => setHasPower((current) => !current)}
          className="min-h-11.5 rounded-lg border-[1.5px] border-night-line px-4.5 text-[1.0625rem] font-semibold transition-colors hover:bg-white/10"
        >
          Do not touch
        </button>
        <p role="status" className="font-hand text-xl font-bold text-sun">
          {!hasPower && "You touched it. That was the whole neighbourhood."}
        </p>
      </Container>
      {/* Both versions are stacked so the lights go out without a flash. */}
      <div className="relative mt-6">
        <Illustration
          name="city-night-dark"
          alt="The same street at night. One person is still on the roof with a laptop."
          className={cityStyles}
        />
        <Illustration
          name="city-night"
          alt=""
          className={`absolute inset-0 ${cityStyles} ${hasPower ? "" : "opacity-0"}`}
        />
      </div>
    </div>
  );
}
