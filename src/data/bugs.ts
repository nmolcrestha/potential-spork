/** Bugs hidden on the homepage, with what they say once clicked. */
export const bugs = {
  hero: "Fixed. It was a typo.",
  tickets: "Fixed. Nobody knows why.",
  projects: "Works on my machine.",
  learning: "The AI says it is fixed.",
  contact: "That one was a feature.",
} as const;

export type BugId = keyof typeof bugs;

export const bugCount = Object.keys(bugs).length;
