"use client";

import { useBugHunt } from "@/components/bug-hunt/bug-hunt-provider";
import { Illustration } from "@/components/illustrations/illustration";
import { bugs, type BugId } from "@/data/bugs";

type HiddenBugProps = {
  id: BugId;
  /** Where the bug sits inside its section. */
  className: string;
  tone?: "day" | "night";
};

export function HiddenBug({ id, className, tone = "day" }: HiddenBugProps) {
  const { fixedBugs, fixBug } = useBugHunt();
  const isFixed = fixedBugs.has(id);
  const isNight = tone === "night";

  return (
    <div className={`absolute z-10 ${className}`}>
      <p
        role="status"
        className={`font-hand text-xl font-bold ${isNight ? "text-sun" : "text-brand"}`}
      >
        {isFixed && bugs[id]}
      </p>
      {!isFixed && (
        <button
          type="button"
          aria-label="Fix this bug"
          onClick={() => fixBug(id)}
          className="block size-12 p-1.5"
        >
          <Illustration
            name={isNight ? "bug-night" : "bug"}
            alt=""
            className="size-9 animate-wiggle"
          />
        </button>
      )}
    </div>
  );
}
