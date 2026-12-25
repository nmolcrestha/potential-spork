import type { IllustrationName } from "@/data/illustrations";

export type Ticket = {
  id: string;
  title: string;
  illustration: IllustrationName;
  alt: string;
  steps: { title: string; body: string }[];
};

export const tickets: Ticket[] = [
  {
    id: "queue",
    title: "Everyone in this queue is holding the same form",
    illustration: "ticket-queue",
    alt: "People queue with identical paper forms at a closed counter. One of them has an idea.",
    steps: [
      {
        title: "Notice",
        body: "Thirty people are copying their own names onto paper, so someone can type those names into a computer.",
      },
      {
        title: "Ask why",
        body: "The queue is not the problem. Typing everything twice is.",
      },
      {
        title: "Build the smallest fix",
        body: "One form you fill in on your phone, and a code to show at the counter. No app, no account, no blockchain.",
      },
      {
        title: "Check it worked",
        body: "Time the queue before and after. If it is not shorter, I made a website, not a fix.",
      },
    ],
  },
  {
    id: "directions",
    title: "The directions depend on a tree that is gone",
    illustration: "ticket-directions",
    alt: "A person with a phone looks for a big tree. Only a stump is left.",
    steps: [
      {
        title: "Notice",
        body: '"Turn left at the big tree." The tree was cut down years ago. Everyone still turns left there.',
      },
      {
        title: "Ask why",
        body: "People navigate by landmarks, not street names. The directions are fine. The data is stale.",
      },
      {
        title: "Build the smallest fix",
        body: "A shareable pin with a photo and one line in your own words. Let neighbours flag it when the landmark changes.",
      },
      {
        title: "Check it worked",
        body: 'Count the "where are you?" calls per delivery. The goal is zero, or at least fewer than four.',
      },
    ],
  },
  {
    id: "wires",
    title: "The wires. Just, the wires",
    illustration: "ticket-wires",
    alt: "A person on a ladder labels one wire on a pole full of tangled wires.",
    steps: [
      {
        title: "Notice",
        body: "Nobody knows which wire does what, so nobody removes any. They just add one more. I have worked in this codebase.",
      },
      {
        title: "Ask why",
        body: "It is not laziness. Touching it is scary because nothing is labelled.",
      },
      {
        title: "Build the smallest fix",
        body: "Label one wire. Then the next. Only cut something once you can prove it is dead.",
      },
      {
        title: "Check it worked",
        body: "The lights stay on, and the next person can make a change without praying first.",
      },
    ],
  },
];
