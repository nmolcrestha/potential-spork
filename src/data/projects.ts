import type { IllustrationName } from "@/data/illustrations";

export type Project = {
  name: string;
  year: number;
  summary: string;
  role: string;
  stack: string[];
  url: string;
  illustration: IllustrationName;
  alt: string;
};

export const projects: Project[] = [
  {
    name: "Bansha",
    year: 2021,
    summary: "A web app where families build and share their family tree.",
    role: "Backend developer",
    stack: ["Laravel", "MySQL"],
    url: "https://bansha.org",
    illustration: "project-bansha",
    alt: "Drawing of the Bansha shopfront with a family tree in the window",
  },
  {
    name: "UKLC UBT",
    year: 2022,
    summary: "Online mock exams in the UBT format for EPS-TOPIK candidates.",
    role: "Solo full stack developer",
    stack: ["Laravel", "Livewire", "MySQL", "Tailwind CSS"],
    url: "https://uklcubt.com",
    illustration: "project-uklc",
    alt: "Drawing of the UKLC UBT shopfront with an exam screen in the window",
  },
  {
    name: "HamroSafar",
    year: 2023,
    summary: "Domestic and international flight booking platform.",
    role: "Full stack developer",
    stack: ["Laravel", "MySQL"],
    url: "https://hamrosafar.com",
    illustration: "project-hamrosafar",
    alt: "Drawing of the HamroSafar shopfront with a plane over mountains in the window",
  },
];
