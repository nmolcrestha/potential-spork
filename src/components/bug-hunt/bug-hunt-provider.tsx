"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type BugHunt = {
  fixedBugs: ReadonlySet<string>;
  fixBug: (id: string) => void;
};

const BugHuntContext = createContext<BugHunt | null>(null);

export function BugHuntProvider({ children }: { children: ReactNode }) {
  const [fixedBugs, setFixedBugs] = useState<ReadonlySet<string>>(new Set());

  const fixBug = useCallback((id: string) => {
    setFixedBugs((current) => new Set(current).add(id));
  }, []);

  const value = useMemo(() => ({ fixedBugs, fixBug }), [fixedBugs, fixBug]);

  return <BugHuntContext value={value}>{children}</BugHuntContext>;
}

export function useBugHunt() {
  const value = useContext(BugHuntContext);
  if (!value) {
    throw new Error("useBugHunt must be used inside BugHuntProvider");
  }
  return value;
}
