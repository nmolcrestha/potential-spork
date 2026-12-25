import type { IllustrationName } from "@/data/illustrations";

export type LearningTopic = {
  title: string;
  body: string;
  illustration: IllustrationName;
  alt: string;
};

export const learningTopics: LearningTopic[] = [
  {
    title: "Building with AI",
    body: "Working with coding agents and putting language models into real products. So far the robot is confident and I am the one reading the logs.",
    illustration: "learning-ai",
    alt: "A confident robot says done while a person reads a long log",
  },
  {
    title: "React and Next.js",
    body: "Coming over from years of Laravel and Blade. Happy to compare notes with anyone making the same trip, in either direction.",
    illustration: "learning-react",
    alt: "A person crossing a rope bridge from Laravel to React",
  },
  {
    title: "Career lessons",
    body: "Trainee to remote developer, all from Kathmandu. If you are at stop one, ask me anything. I still remember being confused, because it was this morning.",
    illustration: "learning-career",
    alt: "Two people chatting at a bus stop over tea",
  },
];
