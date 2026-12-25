/** Drawings in public/illustrations, with their natural size in pixels. */
export const illustrations = {
  bug: { width: 38, height: 38 },
  "bug-night": { width: 38, height: 38 },
  "city-day": { width: 1440, height: 580 },
  "city-night": { width: 1440, height: 520 },
  "city-night-dark": { width: 1440, height: 520 },
  "job-backend": { width: 240, height: 170 },
  "job-remote": { width: 240, height: 170 },
  "job-small-change": { width: 240, height: 170 },
  "job-trainee": { width: 240, height: 170 },
  "learning-ai": { width: 320, height: 210 },
  "learning-career": { width: 320, height: 210 },
  "learning-react": { width: 320, height: 210 },
  "project-bansha": { width: 340, height: 320 },
  "project-hamrosafar": { width: 340, height: 320 },
  "project-uklc": { width: 340, height: 320 },
  "ticket-directions": { width: 760, height: 300 },
  "ticket-queue": { width: 760, height: 300 },
  "ticket-wires": { width: 760, height: 300 },
  underline: { width: 300, height: 16 },
} as const;

export type IllustrationName = keyof typeof illustrations;
