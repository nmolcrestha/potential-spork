import type { IllustrationName } from "@/data/illustrations";

export type Job = {
  company: string;
  role: string;
  period: string;
  summary: string;
  illustration: IllustrationName;
  alt: string;
};

/** Oldest first, so the section reads as a route. */
export const jobs: Job[] = [
  {
    company: "Greentick",
    role: "IT Trainee",
    period: "Jan to Jul 2020",
    summary:
      "Learned web development from senior developers, mostly by breaking things near them.",
    illustration: "job-trainee",
    alt: "A trainee next to a smoking computer",
  },
  {
    company: "Sarwa Technologies",
    role: "Laravel Developer",
    period: "Apr 2021 to Sep 2022",
    summary:
      "Built Laravel backends and APIs. Nobody notices a backend until it is down, so I aimed for unnoticed.",
    illustration: "job-backend",
    alt: "A person peeking out from behind a server rack",
  },
  {
    company: "Curves N Colors",
    role: "Associate Software Developer",
    period: "Oct 2022 to Apr 2026",
    summary:
      'Frontend and backend for client projects. Learned that "small change" is a unit of time.',
    illustration: "job-small-change",
    alt: "A person carrying a very tall stack of paper marked small change",
  },
  {
    company: "Mandarix Engineering",
    role: "Software Developer",
    period: "Apr 2026 to now",
    summary:
      "Building and maintaining web applications. The office is in Redmond, WA. My desk is in Kathmandu. The commute is excellent.",
    illustration: "job-remote",
    alt: "A person working at a desk by a window with a mountain view",
  },
];

export const skillGroups = [
  { name: "Backend", skills: ["PHP", "Laravel", "Livewire", "REST APIs"] },
  {
    name: "Frontend",
    skills: ["React", "Next.js", "JavaScript", "Blade", "Tailwind CSS"],
  },
  { name: "Data", skills: ["MySQL", "PostgreSQL"] },
  { name: "Tools", skills: ["Git", "Docker", "Linux", "server deployment"] },
];
