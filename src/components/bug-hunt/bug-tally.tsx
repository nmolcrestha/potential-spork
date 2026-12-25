"use client";

import { useBugHunt } from "@/components/bug-hunt/bug-hunt-provider";
import { bugCount } from "@/data/bugs";

function getMessage(fixed: number) {
  if (fixed === 0) {
    return `There are ${bugCount} bugs on this page. On purpose, this time.`;
  }
  if (fixed < bugCount) {
    return `${fixed} of ${bugCount} bugs fixed. Keep looking.`;
  }
  return `All ${bugCount} bugs fixed. 2 new ones introduced.`;
}

export function BugTally() {
  const { fixedBugs } = useBugHunt();
  return <p role="status">{getMessage(fixedBugs.size)}</p>;
}
